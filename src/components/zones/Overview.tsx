import { useGame } from '../GameContext';
import { CheckCircle, Clock, AlertCircle, Link2 } from 'lucide-react';

export function Overview() {
  const { quests, player } = useGame();

  const activeQuests = quests.filter(q => !q.completed);
  const completedQuests = quests.filter(q => q.completed);
  const urgentQuests = activeQuests.filter(q => q.deadline <= 2);

  const getZoneBadge = (zone: string) => {
    const colors: Record<string, string> = {
      workspace: 'bg-blue-500',
      lounge: 'bg-green-500',
      meeting: 'bg-purple-500',
    };
    return colors[zone] || 'bg-slate-500';
  };

  const getTypeBadge = (type: string) => {
    const colors: Record<string, string> = {
      daily: 'bg-yellow-500',
      weekly: 'bg-orange-500',
      monthly: 'bg-red-500',
    };
    return colors[type] || 'bg-slate-500';
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h2 className="text-2xl text-white mb-4">Career Dashboard</h2>
        
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Active Quests</div>
            <div className="text-3xl text-white">{activeQuests.length}</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Completed This Month</div>
            <div className="text-3xl text-white">{completedQuests.length}</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Urgent (≤2 days)</div>
            <div className="text-3xl text-red-400">{urgentQuests.length}</div>
          </div>
        </div>

        {urgentQuests.length > 0 && (
          <div className="bg-red-900/20 border border-red-700 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <h3 className="text-red-300">Urgent Deadlines</h3>
            </div>
            <div className="space-y-2">
              {urgentQuests.map(quest => (
                <div key={quest.id} className="text-sm text-red-200">
                  • {quest.title} - {quest.deadline} day{quest.deadline !== 1 ? 's' : ''} remaining
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-xl text-white mb-4">All Quests</h3>
        
        <div className="space-y-3">
          {quests.map(quest => (
            <div
              key={quest.id}
              className={`
                p-4 rounded-lg border transition-all
                ${quest.completed 
                  ? 'bg-slate-900/30 border-slate-700 opacity-60' 
                  : 'bg-slate-900/50 border-slate-600 hover:border-slate-500'
                }
              `}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {quest.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <Clock className="w-5 h-5 text-yellow-400" />
                    )}
                    <h4 className="text-white">{quest.title}</h4>
                    {quest.interconnected && quest.interconnected.length > 0 && (
                      <Link2 className="w-4 h-4 text-blue-400" title="Interconnected Quest" />
                    )}
                  </div>
                  <p className="text-sm text-slate-400 mb-3">{quest.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className={`text-xs px-2 py-1 rounded ${getZoneBadge(quest.zone)} text-white`}>
                      {quest.zone}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded ${getTypeBadge(quest.type)} text-white`}>
                      {quest.type}
                    </span>
                    <span className="text-xs px-2 py-1 rounded bg-slate-700 text-slate-300">
                      +{quest.expReward} EXP
                    </span>
                  </div>
                </div>
                
                <div className="text-right">
                  {!quest.completed && (
                    <div className={`text-sm ${quest.deadline <= 2 ? 'text-red-400' : 'text-slate-400'}`}>
                      {quest.deadline} day{quest.deadline !== 1 ? 's' : ''}
                    </div>
                  )}
                  {quest.completed && (
                    <div className="text-sm text-green-400">Completed</div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
