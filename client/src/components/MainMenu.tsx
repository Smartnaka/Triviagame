import { useState } from "react";
import { useTriviaGame } from "@/lib/stores/useTriviaGame";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Trophy, Users } from "lucide-react";

export function MainMenu() {
  const {
    playerName,
    category,
    difficulty,
    setPlayerName,
    setCategory,
    setDifficulty,
    createRoom,
    joinRoom,
    connectWebSocket
  } = useTriviaGame();

  const [showJoinRoom, setShowJoinRoom] = useState(false);
  const [roomCodeInput, setRoomCodeInput] = useState("");

  const handleCreateRoom = () => {
    if (playerName.trim()) {
      connectWebSocket();
      setTimeout(() => createRoom(), 100);
    }
  };

  const handleJoinRoom = () => {
    if (playerName.trim() && roomCodeInput.trim()) {
      connectWebSocket();
      setTimeout(() => joinRoom(roomCodeInput.toUpperCase()), 100);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white/95 backdrop-blur">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <CardTitle className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Trivia Master
            </CardTitle>
          </div>
          <p className="text-gray-600">Test your knowledge across multiple categories!</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Your Name</label>
            <Input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="w-full"
              maxLength={20}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="history">History</SelectItem>
                <SelectItem value="popculture">Pop Culture</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Difficulty</label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulties</SelectItem>
                <SelectItem value="easy">Easy (100 pts)</SelectItem>
                <SelectItem value="medium">Medium (200 pts)</SelectItem>
                <SelectItem value="hard">Hard (300 pts)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {!showJoinRoom ? (
            <div className="space-y-2 pt-2">
              <Button
                onClick={handleCreateRoom}
                disabled={!playerName.trim()}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                size="lg"
              >
                <Users className="w-4 h-4 mr-2" />
                Create Room
              </Button>
              <Button
                onClick={() => setShowJoinRoom(true)}
                disabled={!playerName.trim()}
                variant="outline"
                className="w-full"
                size="lg"
              >
                Join Room
              </Button>
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <Input
                type="text"
                placeholder="Enter room code"
                value={roomCodeInput}
                onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase())}
                className="w-full text-center text-lg font-mono"
                maxLength={6}
              />
              <Button
                onClick={handleJoinRoom}
                disabled={!playerName.trim() || !roomCodeInput.trim()}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                size="lg"
              >
                Join Game
              </Button>
              <Button
                onClick={() => setShowJoinRoom(false)}
                variant="outline"
                className="w-full"
              >
                Back
              </Button>
            </div>
          )}

          <div className="pt-4 border-t text-center text-sm text-gray-600">
            <p>2-4 Players • Real-time Scoring • Streak Bonuses</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
