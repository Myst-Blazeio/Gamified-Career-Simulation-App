import { useState, useEffect } from "react";
import { GameProvider } from "./components/GameContext";
import { MainMenu } from "./components/MainMenu";
import { GameInterface } from "./components/GameInterface";

export default function App() {
  const [isSignedIn, setIsSignedIn] = useState(() => {
    const saved = localStorage.getItem("officeGameSignedIn");
    return saved === "true";
  });

  useEffect(() => {
    localStorage.setItem(
      "officeGameSignedIn",
      isSignedIn.toString(),
    );
  }, [isSignedIn]);

  const handleSignIn = () => {
    setIsSignedIn(true);
  };

  const handleSignOut = () => {
    setIsSignedIn(false);
  };

  return (
    <GameProvider onSignOut={handleSignOut}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {!isSignedIn ? (
          <MainMenu onStart={handleSignIn} />
        ) : (
          <GameInterface />
        )}
      </div>
    </GameProvider>
  );
}