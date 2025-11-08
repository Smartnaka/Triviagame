import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { getRandomQuestions } from "@shared/triviaQuestions";

interface Player {
  id: string;
  name: string;
  score: number;
  streak: number;
  answered: boolean;
}

interface GameRoom {
  id: string;
  players: Map<string, Player>;
  category: string;
  difficulty: string;
  questions: any[];
  currentQuestionIndex: number;
  gameState: 'lobby' | 'playing' | 'finished';
  questionStartTime: number;
}

const gameRooms = new Map<string, GameRoom>();

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/leaderboard", (req, res) => {
    const { playerName, score } = req.body;
    storage.addLeaderboardEntry(playerName, score);
    res.json({ success: true });
  });

  app.get("/api/leaderboard", (req, res) => {
    const leaderboard = storage.getLeaderboard();
    res.json(leaderboard);
  });

  const httpServer = createServer(app);
  const wss = new WebSocketServer({ server: httpServer, path: "/ws" });

  wss.on("connection", (ws: WebSocket) => {
    console.log("New WebSocket connection");
    let currentRoomId: string | null = null;
    let currentPlayerId: string | null = null;

    ws.on("message", (data: Buffer) => {
      try {
        const message = JSON.parse(data.toString());
        console.log("Received message:", message);

        switch (message.type) {
          case "create_room":
            const roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
            const playerId = Math.random().toString(36).substring(2, 15);
            
            currentRoomId = roomId;
            currentPlayerId = playerId;

            const room: GameRoom = {
              id: roomId,
              players: new Map(),
              category: message.category || 'all',
              difficulty: message.difficulty || 'all',
              questions: [],
              currentQuestionIndex: 0,
              gameState: 'lobby',
              questionStartTime: 0
            };

            room.players.set(playerId, {
              id: playerId,
              name: message.playerName,
              score: 0,
              streak: 0,
              answered: false
            });

            gameRooms.set(roomId, room);

            ws.send(JSON.stringify({
              type: "room_created",
              roomId,
              playerId,
              player: room.players.get(playerId)
            }));
            break;

          case "join_room":
            const joinRoomId = message.roomId.toUpperCase();
            const joinRoom = gameRooms.get(joinRoomId);

            if (!joinRoom) {
              ws.send(JSON.stringify({ type: "error", message: "Room not found" }));
              break;
            }

            if (joinRoom.gameState !== 'lobby') {
              ws.send(JSON.stringify({ type: "error", message: "Game already started" }));
              break;
            }

            if (joinRoom.players.size >= 4) {
              ws.send(JSON.stringify({ type: "error", message: "Room is full" }));
              break;
            }

            const joinPlayerId = Math.random().toString(36).substring(2, 15);
            currentRoomId = joinRoomId;
            currentPlayerId = joinPlayerId;

            joinRoom.players.set(joinPlayerId, {
              id: joinPlayerId,
              name: message.playerName,
              score: 0,
              streak: 0,
              answered: false
            });

            broadcastToRoom(joinRoomId, {
              type: "player_joined",
              playerId: joinPlayerId,
              players: Array.from(joinRoom.players.values())
            });

            ws.send(JSON.stringify({
              type: "room_joined",
              roomId: joinRoomId,
              playerId: joinPlayerId,
              players: Array.from(joinRoom.players.values())
            }));
            break;

          case "start_game":
            const startRoom = gameRooms.get(message.roomId);
            if (!startRoom) break;

            const questions = getRandomQuestions(10, startRoom.category, startRoom.difficulty);
            startRoom.questions = questions;
            startRoom.currentQuestionIndex = 0;
            startRoom.gameState = 'playing';
            startRoom.questionStartTime = Date.now();

            startRoom.players.forEach(player => {
              player.answered = false;
            });

            broadcastToRoom(message.roomId, {
              type: "game_started",
              question: {
                ...questions[0],
                correctAnswer: undefined
              },
              questionNumber: 1,
              totalQuestions: questions.length
            });
            break;

          case "submit_answer":
            const answerRoom = gameRooms.get(message.roomId);
            if (!answerRoom) break;

            const player = answerRoom.players.get(message.playerId);
            if (!player || player.answered) break;

            player.answered = true;

            const currentQuestion = answerRoom.questions[answerRoom.currentQuestionIndex];
            const isCorrect = message.answerIndex === currentQuestion.correctAnswer;

            if (isCorrect) {
              player.streak++;
              const streakMultiplier = Math.min(1 + (player.streak - 1) * 0.2, 2);
              const pointsEarned = Math.floor(currentQuestion.points * streakMultiplier);
              player.score += pointsEarned;
            } else {
              player.streak = 0;
            }

            ws.send(JSON.stringify({
              type: "answer_result",
              correct: isCorrect,
              correctAnswer: currentQuestion.correctAnswer,
              streak: player.streak,
              score: player.score
            }));

            const allAnswered = Array.from(answerRoom.players.values()).every(p => p.answered);

            if (allAnswered) {
              setTimeout(() => {
                nextQuestion(message.roomId);
              }, 3000);
            }
            break;
        }
      } catch (error) {
        console.error("Error handling message:", error);
      }
    });

    ws.on("close", () => {
      console.log("WebSocket connection closed");
      if (currentRoomId && currentPlayerId) {
        const room = gameRooms.get(currentRoomId);
        if (room) {
          room.players.delete(currentPlayerId);
          if (room.players.size === 0) {
            gameRooms.delete(currentRoomId);
          } else {
            broadcastToRoom(currentRoomId, {
              type: "player_left",
              playerId: currentPlayerId,
              players: Array.from(room.players.values())
            });
          }
        }
      }
    });
  });

  function nextQuestion(roomId: string) {
    const room = gameRooms.get(roomId);
    if (!room) return;

    room.currentQuestionIndex++;

    room.players.forEach(player => {
      player.answered = false;
    });

    if (room.currentQuestionIndex >= room.questions.length) {
      room.gameState = 'finished';
      const finalScores = Array.from(room.players.values())
        .sort((a, b) => b.score - a.score);

      broadcastToRoom(roomId, {
        type: "game_finished",
        finalScores
      });
    } else {
      room.questionStartTime = Date.now();
      broadcastToRoom(roomId, {
        type: "next_question",
        question: {
          ...room.questions[room.currentQuestionIndex],
          correctAnswer: undefined
        },
        questionNumber: room.currentQuestionIndex + 1,
        totalQuestions: room.questions.length,
        players: Array.from(room.players.values())
      });
    }
  }

  function broadcastToRoom(roomId: string, message: any) {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }

  return httpServer;
}
