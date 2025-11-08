import { create } from "zustand";

export type GamePhase = "menu" | "lobby" | "playing" | "results";

interface Player {
  id: string;
  name: string;
  score: number;
  streak: number;
  answered: boolean;
}

interface Question {
  id: string;
  category: string;
  difficulty: string;
  question: string;
  answers: string[];
  correctAnswer?: number;
  points: number;
}

interface TriviaGameState {
  phase: GamePhase;
  playerName: string;
  playerId: string | null;
  roomId: string | null;
  category: string;
  difficulty: string;
  players: Player[];
  currentQuestion: Question | null;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number | null;
  answerRevealed: boolean;
  correctAnswer: number | null;
  isCorrect: boolean | null;
  myScore: number;
  myStreak: number;
  finalScores: Player[];
  ws: WebSocket | null;
  errorMessage: string | null;

  setPlayerName: (name: string) => void;
  setCategory: (category: string) => void;
  setDifficulty: (difficulty: string) => void;
  createRoom: () => void;
  joinRoom: (roomId: string) => void;
  startGame: () => void;
  submitAnswer: (answerIndex: number) => void;
  returnToMenu: () => void;
  connectWebSocket: () => void;
  disconnectWebSocket: () => void;
}

export const useTriviaGame = create<TriviaGameState>((set, get) => ({
  phase: "menu",
  playerName: "",
  playerId: null,
  roomId: null,
  category: "all",
  difficulty: "all",
  players: [],
  currentQuestion: null,
  questionNumber: 0,
  totalQuestions: 0,
  selectedAnswer: null,
  answerRevealed: false,
  correctAnswer: null,
  isCorrect: null,
  myScore: 0,
  myStreak: 0,
  finalScores: [],
  ws: null,
  errorMessage: null,

  setPlayerName: (name) => set({ playerName: name }),
  setCategory: (category) => set({ category }),
  setDifficulty: (difficulty) => set({ difficulty }),

  connectWebSocket: () => {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/ws`);
    
    ws.onopen = () => {
      console.log("WebSocket connected");
      const state = get();
      
      if (state.phase === "menu" && state.playerName) {
        const pendingAction = (ws as any)._pendingAction;
        if (pendingAction) {
          if (pendingAction.type === "create") {
            ws.send(JSON.stringify({
              type: "create_room",
              playerName: state.playerName,
              category: state.category,
              difficulty: state.difficulty
            }));
          } else if (pendingAction.type === "join" && pendingAction.roomId) {
            ws.send(JSON.stringify({
              type: "join_room",
              roomId: pendingAction.roomId,
              playerName: state.playerName
            }));
          }
          delete (ws as any)._pendingAction;
        }
      }
    };

    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      console.log("Received WebSocket message:", message);

      switch (message.type) {
        case "room_created":
          set({
            phase: "lobby",
            roomId: message.roomId,
            playerId: message.playerId,
            players: [message.player]
          });
          break;

        case "room_joined":
          set({
            phase: "lobby",
            roomId: message.roomId,
            playerId: message.playerId,
            players: message.players
          });
          break;

        case "player_joined":
          set({ players: message.players });
          break;

        case "player_left":
          set({ players: message.players });
          break;

        case "game_started":
          set({
            phase: "playing",
            currentQuestion: message.question,
            questionNumber: message.questionNumber,
            totalQuestions: message.totalQuestions,
            selectedAnswer: null,
            answerRevealed: false,
            correctAnswer: null,
            isCorrect: null
          });
          break;

        case "answer_result":
          set({
            answerRevealed: true,
            correctAnswer: message.correctAnswer,
            isCorrect: message.correct,
            myScore: message.score,
            myStreak: message.streak
          });
          break;

        case "next_question":
          set({
            currentQuestion: message.question,
            questionNumber: message.questionNumber,
            totalQuestions: message.totalQuestions,
            players: message.players,
            selectedAnswer: null,
            answerRevealed: false,
            correctAnswer: null,
            isCorrect: null
          });
          break;

        case "game_finished":
          set({
            phase: "results",
            finalScores: message.finalScores
          });
          break;

        case "error":
          set({ errorMessage: message.message });
          setTimeout(() => set({ errorMessage: null }), 3000);
          break;
      }
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    set({ ws });
  },

  disconnectWebSocket: () => {
    const { ws } = get();
    if (ws) {
      ws.close();
      set({ ws: null });
    }
  },

  createRoom: () => {
    const { ws, playerName, category, difficulty } = get();
    if (ws) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: "create_room",
          playerName,
          category,
          difficulty
        }));
      } else {
        (ws as any)._pendingAction = { type: "create" };
      }
    }
  },

  joinRoom: (roomId: string) => {
    const { ws, playerName } = get();
    if (ws) {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
          type: "join_room",
          roomId,
          playerName
        }));
      } else {
        (ws as any)._pendingAction = { type: "join", roomId };
      }
    }
  },

  startGame: () => {
    const { ws, roomId } = get();
    if (ws && ws.readyState === WebSocket.OPEN && roomId) {
      ws.send(JSON.stringify({
        type: "start_game",
        roomId
      }));
    }
  },

  submitAnswer: (answerIndex: number) => {
    const { ws, roomId, playerId, selectedAnswer } = get();
    if (selectedAnswer !== null) return;
    
    set({ selectedAnswer: answerIndex });

    if (ws && ws.readyState === WebSocket.OPEN && roomId && playerId) {
      ws.send(JSON.stringify({
        type: "submit_answer",
        roomId,
        playerId,
        answerIndex
      }));
    }
  },

  returnToMenu: () => {
    const { disconnectWebSocket } = get();
    disconnectWebSocket();
    set({
      phase: "menu",
      playerId: null,
      roomId: null,
      players: [],
      currentQuestion: null,
      questionNumber: 0,
      totalQuestions: 0,
      selectedAnswer: null,
      answerRevealed: false,
      correctAnswer: null,
      isCorrect: null,
      myScore: 0,
      myStreak: 0,
      finalScores: []
    });
  }
}));
