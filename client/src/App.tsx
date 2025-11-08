import { useEffect } from "react";
import { useTriviaGame } from "./lib/stores/useTriviaGame";
import { useAudio } from "./lib/stores/useAudio";
import { MainMenu } from "./components/MainMenu";
import { GameLobby } from "./components/GameLobby";
import { GamePlay } from "./components/GamePlay";
import { GameResults } from "./components/GameResults";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import "@fontsource/inter";

function SoundManager() {
  const { setHitSound, setSuccessSound, isMuted } = useAudio();

  useEffect(() => {
    const hitAudio = new Audio("/sounds/hit.mp3");
    const successAudio = new Audio("/sounds/success.mp3");
    
    hitAudio.volume = 0.3;
    successAudio.volume = 0.5;

    setHitSound(hitAudio);
    setSuccessSound(successAudio);
  }, [setHitSound, setSuccessSound]);

  return null;
}

function ErrorDisplay() {
  const errorMessage = useTriviaGame((state) => state.errorMessage);

  useEffect(() => {
    if (errorMessage) {
      toast.error(errorMessage);
    }
  }, [errorMessage]);

  return null;
}

function App() {
  const phase = useTriviaGame((state) => state.phase);

  return (
    <>
      {phase === "menu" && <MainMenu />}
      {phase === "lobby" && <GameLobby />}
      {phase === "playing" && <GamePlay />}
      {phase === "results" && <GameResults />}
      
      <SoundManager />
      <ErrorDisplay />
      <Toaster />
    </>
  );
}

export default App;
