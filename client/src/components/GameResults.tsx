import { useTriviaGame } from "@/lib/stores/useTriviaGame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award, Flame } from "lucide-react";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import { useEffect, useState } from "react";

export function GameResults() {
  const { finalScores, returnToMenu, playerName } = useTriviaGame();
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  const myPosition = finalScores.findIndex(p => p.name === playerName);
  const isWinner = myPosition === 0;

  useEffect(() => {
    if (isWinner) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isWinner]);

  const getMedalIcon = (position: number) => {
    if (position === 0) return <Trophy className="w-8 h-8 text-yellow-500" />;
    if (position === 1) return <Medal className="w-8 h-8 text-gray-400" />;
    if (position === 2) return <Award className="w-8 h-8 text-amber-600" />;
    return null;
  };

  const getPositionColor = (position: number) => {
    if (position === 0) return "from-yellow-400 to-amber-500";
    if (position === 1) return "from-gray-300 to-gray-400";
    if (position === 2) return "from-amber-500 to-orange-600";
    return "from-purple-400 to-blue-400";
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center p-4">
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur">
        <CardHeader className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", duration: 0.5 }}
          >
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
              {isWinner ? "🎉 You Won! 🎉" : "Game Over"}
            </CardTitle>
          </motion.div>
          <p className="text-gray-600">Final Standings</p>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-3">
            {finalScores.map((player, index) => (
              <motion.div
                key={player.id}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative overflow-hidden rounded-lg border-2 ${
                  player.name === playerName
                    ? "border-purple-500 bg-gradient-to-r from-purple-50 to-blue-50"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center gap-4 p-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${getPositionColor(index)} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}>
                    {index + 1}
                  </div>

                  {getMedalIcon(index) && (
                    <div className="flex-shrink-0">
                      {getMedalIcon(index)}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg text-gray-800 truncate">
                        {player.name}
                      </h3>
                      {player.name === playerName && (
                        <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded">You</span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span className="font-semibold">{player.score} points</span>
                      {player.streak > 0 && (
                        <span className="flex items-center gap-1 text-orange-600">
                          <Flame className="w-4 h-4" />
                          {player.streak} streak
                        </span>
                      )}
                    </div>
                  </div>

                  {index === 0 && (
                    <div className="text-4xl flex-shrink-0">👑</div>
                  )}
                </div>

                {player.name === playerName && (
                  <div className="absolute top-0 right-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 to-blue-500" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              onClick={returnToMenu}
              className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              size="lg"
            >
              Back to Menu
            </Button>
          </div>

          {isWinner && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center text-sm text-gray-600 border-t pt-4"
            >
              <p className="font-medium">Congratulations on your victory!</p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
