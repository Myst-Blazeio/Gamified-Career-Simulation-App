import { Briefcase, Play } from 'lucide-react';

interface MainMenuProps {
  onStart: () => void;
}

export function MainMenu({ onStart }: MainMenuProps) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Briefcase className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl text-white">
            Office
          </h1>
          <p className="text-xl text-slate-400">
            A Gamified Career Simulation
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-8 space-y-6">
          <p className="text-slate-300 leading-relaxed">
            Step into the shoes of an office employee and navigate the challenges of a modern workplace. 
            Complete quests, manage your mood and stress, develop technical and soft skills, and climb the corporate ladder.
          </p>

          <div className="grid md:grid-cols-3 gap-4 text-left">
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-2xl mb-2">💼</div>
              <div className="text-sm text-white mb-1">4 Unique Zones</div>
              <div className="text-xs text-slate-400">Workspace, Game Lounge, Meeting Room & Cafeteria</div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-2xl mb-2">📊</div>
              <div className="text-sm text-white mb-1">Track Progress</div>
              <div className="text-xs text-slate-400">Monitor skills, reputation, and career advancement</div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-2xl mb-2">🎯</div>
              <div className="text-sm text-white mb-1">Dynamic Quests</div>
              <div className="text-xs text-slate-400">Dailies, weeklies, and monthly challenges</div>
            </div>
          </div>

          <button
            onClick={onStart}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2 mx-auto text-lg group"
          >
            <Play className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            Start Your Career
          </button>
        </div>

        <p className="text-sm text-slate-500">
          Educational RPG • Web Experience • Progress Saved Locally
        </p>
      </div>
    </div>
  );
}
