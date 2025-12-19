import { useGame } from './GameContext';
import { Settings, X, Sun, Moon, Palette } from 'lucide-react';

interface SettingsPanelProps {
  onClose: () => void;
}

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const { settings, updateSettings, signOut } = useGame();

  const themes = [
    { value: 'light' as const, label: 'Light', icon: Sun },
    { value: 'dark' as const, label: 'Dark', icon: Moon },
  ];

  const colors = [
    { value: 'blue' as const, label: 'Blue', color: 'bg-blue-500' },
    { value: 'green' as const, label: 'Green', color: 'bg-green-500' },
    { value: 'orange' as const, label: 'Orange', color: 'bg-orange-500' },
  ];

  const handleSignOut = () => {
    if (confirm('Are you sure you want to sign out? Your progress is saved.')) {
      signOut();
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg border border-slate-700 w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-purple-400" />
            <h3 className="text-xl text-white">Settings</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Theme Selection */}
          <div>
            <label className="text-white mb-3 block">Visual Theme</label>
            <div className="grid grid-cols-2 gap-3">
              {themes.map((theme) => {
                const Icon = theme.icon;
                return (
                  <button
                    key={theme.value}
                    onClick={() => updateSettings({ theme: theme.value })}
                    className={`
                      p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2
                      ${settings.theme === theme.value
                        ? 'border-blue-500 bg-blue-900/20'
                        : 'border-slate-600 hover:border-slate-500'
                      }
                    `}
                  >
                    <Icon className={`w-6 h-6 ${settings.theme === theme.value ? 'text-blue-400' : 'text-slate-400'}`} />
                    <span className={settings.theme === theme.value ? 'text-white' : 'text-slate-400'}>
                      {theme.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Palette */}
          <div>
            <label className="text-white mb-3 block flex items-center gap-2">
              <Palette className="w-4 h-4" />
              Accent Color
            </label>
            <div className="grid grid-cols-3 gap-3">
              {colors.map((color) => (
                <button
                  key={color.value}
                  onClick={() => updateSettings({ accentColor: color.value })}
                  className={`
                    p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2
                    ${settings.accentColor === color.value
                      ? 'border-blue-500 bg-blue-900/20'
                      : 'border-slate-600 hover:border-slate-500'
                    }
                  `}
                >
                  <div className={`w-8 h-8 rounded-full ${color.color}`} />
                  <span className={settings.accentColor === color.value ? 'text-white' : 'text-slate-400'}>
                    {color.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Account Management */}
          <div className="pt-4 border-t border-slate-700">
            <h4 className="text-white mb-3">Account Management</h4>
            <button
              onClick={handleSignOut}
              className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>

        <div className="p-6 bg-slate-900/50 border-t border-slate-700">
          <p className="text-sm text-slate-400 text-center">
            Settings: Adjust themes, colors, and manage your account.
          </p>
        </div>
      </div>
    </div>
  );
}