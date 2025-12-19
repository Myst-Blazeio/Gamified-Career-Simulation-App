import { useGame, Zone } from './GameContext';
import { LayoutDashboard, Code, Gamepad2, Users, Coffee } from 'lucide-react';

export function ZoneNav() {
  const { currentZone, setCurrentZone, player } = useGame();

  const zones: { id: Zone; name: string; icon: any; disabled?: boolean }[] = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'workspace', name: 'Workspace', icon: Code, disabled: player.mood <= 0 },
    { id: 'lounge', name: 'Game Lounge', icon: Gamepad2 },
    { id: 'meeting', name: 'Meeting Room', icon: Users },
    { id: 'cafeteria', name: 'Cafeteria', icon: Coffee },
  ];

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 p-2">
      <div className="flex flex-wrap gap-2">
        {zones.map((zone) => {
          const Icon = zone.icon;
          const isActive = currentZone === zone.id;
          const isDisabled = zone.disabled;

          return (
            <button
              key={zone.id}
              onClick={() => !isDisabled && setCurrentZone(zone.id)}
              disabled={isDisabled}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-lg transition-all
                ${isActive 
                  ? 'bg-blue-600 text-white' 
                  : isDisabled
                  ? 'bg-slate-700/50 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span>{zone.name}</span>
              {isDisabled && (
                <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded">
                  Locked
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}