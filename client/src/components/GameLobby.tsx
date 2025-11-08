import { useTriviaGame } from "@/lib/stores/useTriviaGame";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Copy, Check, Crown } from "lucide-react";
import { useState } from "react";

export function GameLobby() {
  const { roomId, players, startGame, returnToMenu, category, difficulty } = useTriviaGame();
  const [copied, setCopied] = useState(false);

  const handleCopyRoomCode = () => {
    if (roomId) {
      navigator.clipboard.writeText(roomId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getCategoryDisplay = (cat: string) => {
    const categories: Record<string, string> = {
      all: "All Categories",
      science: "Science",
      history: "History",
      popculture: "Pop Culture",
      sports: "Sports"
    };
    return categories[cat] || cat;
  };

  const getDifficultyDisplay = (diff: string) => {
    const difficulties: Record<string, string> = {
      all: "All Difficulties",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard"
    };
    return difficulties[diff] || diff;
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white/95 backdrop-blur">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Game Lobby
          </CardTitle>
          
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="px-6 py-3 bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Room Code</p>
              <div className="flex items-center gap-2">
                <p className="text-3xl font-bold font-mono text-purple-700">{roomId}</p>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopyRoomCode}
                  className="h-8 w-8 p-0"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </div>

          <div className="flex gap-2 justify-center flex-wrap">
            <Badge variant="secondary" className="text-sm">
              {getCategoryDisplay(category)}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              {getDifficultyDisplay(difficulty)}
            </Badge>
            <Badge variant="secondary" className="text-sm">
              10 Questions
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-700 mb-3">
              <Users className="w-5 h-5" />
              <h3 className="font-semibold">
                Players ({players.length}/4)
              </h3>
            </div>

            <div className="grid gap-2">
              {players.map((player, index) => (
                <div
                  key={player.id}
                  className="flex items-center gap-3 p-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200"
                >
                  {index === 0 && (
                    <Crown className="w-5 h-5 text-yellow-500" />
                  )}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white font-bold">
                    {player.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium text-gray-800">{player.name}</span>
                  {index === 0 && (
                    <Badge variant="outline" className="ml-auto text-xs">
                      Host
                    </Badge>
                  )}
                </div>
              ))}

              {[...Array(Math.max(0, 4 - players.length))].map((_, i) => (
                <div
                  key={`empty-${i}`}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 border-dashed"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <Users className="w-5 h-5 text-gray-400" />
                  </div>
                  <span className="text-gray-400">Waiting for player...</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            {players.length >= 1 && (
              <Button
                onClick={startGame}
                className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                size="lg"
              >
                Start Game
              </Button>
            )}
            <Button
              onClick={returnToMenu}
              variant="outline"
              size="lg"
            >
              Leave
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600 border-t pt-4">
            Share the room code with friends to join!
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
