import { AlertTriangle } from 'lucide-react';

export function BurnoutOverlay() {
  return (
    <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm z-10 rounded-lg flex items-center justify-center">
      <div className="text-center space-y-4 p-8">
        <AlertTriangle className="w-16 h-16 text-red-500 mx-auto" />
        <h2 className="text-3xl text-white">BURNT OUT</h2>
        <p className="text-slate-300 max-w-md">
          Your mood has reached zero! You cannot access the Workspace until you recover.
        </p>
        <p className="text-sm text-slate-400">
          Visit the Game Lounge or Cafeteria to restore your mood and reduce stress.
        </p>
      </div>
    </div>
  );
}
