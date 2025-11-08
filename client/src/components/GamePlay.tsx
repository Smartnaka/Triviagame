import { useTriviaGame } from "@/lib/stores/useTriviaGame";
import { useAudio } from "@/lib/stores/useAudio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Flame, Trophy, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function GamePlay() {
  const {
    currentQuestion,
    questionNumber,
    totalQuestions,
    selectedAnswer,
    answerRevealed,
    correctAnswer,
    isCorrect,
    myScore,
    myStreak,
    players,
    submitAnswer
  } = useTriviaGame();

  const { playSuccess, playHit } = useAudio();

  if (!currentQuestion) return null;

  const handleAnswerClick = (index: number) => {
    if (selectedAnswer === null && !answerRevealed) {
      submitAnswer(index);
    }
  };

  const getAnswerClassName = (index: number) => {
    const baseClasses = "p-4 text-left rounded-lg border-2 transition-all cursor-pointer font-medium";
    
    if (!answerRevealed) {
      if (selectedAnswer === index) {
        return `${baseClasses} bg-blue-100 border-blue-500 scale-105`;
      }
      return `${baseClasses} bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50`;
    }

    if (index === correctAnswer) {
      if (selectedAnswer === index) {
        setTimeout(() => playSuccess(), 100);
      }
      return `${baseClasses} bg-green-100 border-green-500 text-green-800`;
    }
    
    if (selectedAnswer === index && index !== correctAnswer) {
      setTimeout(() => playHit(), 100);
      return `${baseClasses} bg-red-100 border-red-500 text-red-800`;
    }

    return `${baseClasses} bg-gray-50 border-gray-300 opacity-60`;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      science: "from-green-500 to-emerald-500",
      history: "from-amber-500 to-orange-500",
      popculture: "from-pink-500 to-rose-500",
      sports: "from-blue-500 to-cyan-500"
    };
    return colors[category] || "from-purple-500 to-blue-500";
  };

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      science: "Science",
      history: "History",
      popculture: "Pop Culture",
      sports: "Sports"
    };
    return names[category] || category;
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex flex-col p-4">
      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Question {questionNumber} / {totalQuestions}
            </Badge>
            <Badge
              className={`text-lg px-4 py-2 bg-gradient-to-r ${getCategoryColor(currentQuestion.category)} text-white`}
            >
              {getCategoryName(currentQuestion.category)}
            </Badge>
            <Badge variant="outline" className="text-lg px-4 py-2 bg-white">
              {currentQuestion.points} pts
            </Badge>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-lg">
              <Trophy className="w-5 h-5 text-yellow-600" />
              <span className="font-bold text-gray-800">{myScore}</span>
            </div>
            
            {myStreak > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg"
              >
                <Flame className="w-5 h-5" />
                <span className="font-bold">{myStreak}x Streak</span>
              </motion.div>
            )}
          </div>
        </div>

        <Card className="flex-1 bg-white/95 backdrop-blur p-8 flex flex-col">
          <div className="mb-6">
            <Progress value={(questionNumber / totalQuestions) * 100} className="h-2" />
          </div>

          <div className="flex-1 flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="flex-1 flex flex-col"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                  {currentQuestion.question}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {currentQuestion.answers.map((answer, index) => (
                    <motion.button
                      key={index}
                      onClick={() => handleAnswerClick(index)}
                      className={getAnswerClassName(index)}
                      whileHover={!answerRevealed && selectedAnswer === null ? { scale: 1.02 } : {}}
                      whileTap={!answerRevealed && selectedAnswer === null ? { scale: 0.98 } : {}}
                      disabled={answerRevealed || selectedAnswer !== null}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-700">
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="text-lg">{answer}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <AnimatePresence>
                  {answerRevealed && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      {isCorrect ? (
                        <div className="text-2xl font-bold text-green-600">
                          Correct! +{currentQuestion.points * Math.min(1 + (myStreak - 1) * 0.2, 2) | 0} points
                        </div>
                      ) : (
                        <div className="text-2xl font-bold text-red-600">
                          Incorrect! Streak reset.
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>

        <Card className="bg-white/90 backdrop-blur p-4">
          <div className="flex items-center gap-2 mb-3">
            <User className="w-4 h-4 text-gray-600" />
            <h3 className="font-semibold text-gray-700">Live Scoreboard</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {players
              .sort((a, b) => b.score - a.score)
              .map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center gap-2 p-2 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{player.name}</div>
                    <div className="text-xs text-gray-600">
                      {player.score} pts
                      {player.streak > 0 && (
                        <span className="ml-1 text-orange-600">🔥{player.streak}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
