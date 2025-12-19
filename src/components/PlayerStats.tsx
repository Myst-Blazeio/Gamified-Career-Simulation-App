import { useState } from 'react';
import { useGame } from './GameContext';
import { User, TrendingUp, Coins, Heart, Zap, Calendar, AlertTriangle, Bell, Settings, ChevronRight } from 'lucide-react';
import { NotificationPanel } from './NotificationPanel';
import { SettingsPanel } from './SettingsPanel';

export function PlayerStats() {
  const { player, notifications, setCurrentZone } = useGame();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const moodPercentage = (player.mood / player.maxMood) * 100;
  const stressPercentage = (player.stress / player.maxStress) * 100;
  const expPercentage = (player.exp / player.expToNext) * 100;
  const unreadCount = notifications.filter(n => !n.read).length;

  const getMoodColor = () => {
    if (moodPercentage > 60) return 'bg-green-500';
    if (moodPercentage > 30) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStressColor = () => {
    if (stressPercentage > 70) return 'bg-red-500';
    if (stressPercentage > 40) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <>
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 space-y-4">
        {/* Top Row: Player Info and Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Player Profile Button */}
          <button
            onClick={() => setCurrentZone('profile')}
            className="flex items-center gap-3 hover:bg-slate-700/50 px-3 py-2 rounded-lg transition-all group"
            title="View Profile: See your stats, skills, reputation, and career progression"
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h2 className="text-white flex items-center gap-2">
                {player.name} <span className="text-slate-400 text-sm">#{player.employeeId}</span>
              </h2>
              <p className="text-sm text-slate-400">{player.companyName}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
          </button>

          {/* Stats and Actions */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-lg" title="Current Level">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <div>
                <div className="text-xs text-slate-400">Level</div>
                <div className="text-white">{player.level}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-lg" title="In-game Currency">
              <Coins className="w-4 h-4 text-yellow-400" />
              <div>
                <div className="text-xs text-slate-400">Currency</div>
                <div className="text-white">${player.currency}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-lg" title="Current Day / Month">
              <Calendar className="w-4 h-4 text-purple-400" />
              <div>
                <div className="text-xs text-slate-400">Day / Month</div>
                <div className="text-white">{player.currentDay} / {player.currentMonth}</div>
              </div>
            </div>

            {/* Notification Button */}
            <button
              onClick={() => setShowNotifications(true)}
              className="relative p-3 bg-slate-900/50 hover:bg-slate-700 rounded-lg transition-colors"
              title="View notifications"
            >
              <Bell className="w-5 h-5 text-slate-300" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Settings Button */}
            <button
              onClick={() => setShowSettings(true)}
              className="p-3 bg-slate-900/50 hover:bg-slate-700 rounded-lg transition-colors"
              title="Settings: Adjust themes, colors, and manage your account"
            >
              <Settings className="w-5 h-5 text-slate-300" />
            </button>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="grid md:grid-cols-3 gap-4">
          {/* Mood Bar */}
          <div title={`Mood: ${player.mood}/${player.maxMood} - Affects productivity and access to zones`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-green-400" />
                <span className="text-sm text-slate-300">Mood</span>
              </div>
              <span className="text-sm text-slate-400">{player.mood}/{player.maxMood}</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${getMoodColor()} transition-all duration-300`}
                style={{ width: `${moodPercentage}%` }}
              />
            </div>
          </div>

          {/* Stress Bar */}
          <div title={`Stress: ${player.stress}/${player.maxStress} - High stress can lead to burnout`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-red-400" />
                <span className="text-sm text-slate-300">Stress</span>
              </div>
              <span className="text-sm text-slate-400">{player.stress}/{player.maxStress}</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${getStressColor()} transition-all duration-300`}
                style={{ width: `${stressPercentage}%` }}
              />
            </div>
          </div>

          {/* EXP Bar */}
          <div title={`Experience: ${player.exp}/${player.expToNext} - Complete quests to level up`}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                <span className="text-sm text-slate-300">EXP</span>
              </div>
              <span className="text-sm text-slate-400">{player.exp}/{player.expToNext}</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${expPercentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Warnings */}
        {player.warnings > 0 && (
          <div className="flex items-center gap-2 bg-red-900/20 border border-red-700 px-4 py-2 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-sm text-red-300">
              Warnings: {player.warnings}/3 - Improve performance or face termination!
            </span>
          </div>
        )}

        {/* Monthly Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-slate-700">
          <div className="text-center" title="Monthly salary based on performance">
            <div className="text-xs text-slate-400">Salary</div>
            <div className="text-white">${player.salary}</div>
          </div>
          <div className="text-center" title="Code quality score affects monthly evaluation">
            <div className="text-xs text-slate-400">Code Quality</div>
            <div className="text-white">{player.codeQuality}%</div>
          </div>
          <div className="text-center" title="Soft skills score from meeting room performance">
            <div className="text-xs text-slate-400">Soft Skills</div>
            <div className="text-white">{player.softSkillScore}%</div>
          </div>
          <div className="text-center" title={`Reputation: ${player.reputation >= 0 ? 'Good Standing' : player.reputation >= -10 ? 'At Risk' : 'Very High Risk'}`}>
            <div className="text-xs text-slate-400">Reputation</div>
            <div className={`${
              player.reputation >= 0 ? 'text-green-400' :
              player.reputation >= -10 ? 'text-orange-400' :
              'text-red-400'
            }`}>{player.reputation >= 0 ? '+' : ''}{player.reputation}%</div>
          </div>
        </div>
      </div>

      {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </>
  );
}