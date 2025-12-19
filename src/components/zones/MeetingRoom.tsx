import { useState, useEffect } from 'react';
import { useGame, dialogueOptions } from '../GameContext';
import { Users, Play, CheckCircle, Clock, MessageSquare, Lock } from 'lucide-react';

export function MeetingRoom() {
  const { quests, completeQuest, player } = useGame();
  const [activeChallenge, setActiveChallenge] = useState<string | null>(null);
  const [showDialogue, setShowDialogue] = useState<string | null>(null);

  const meetingQuests = quests.filter(q => q.zone === 'meeting' && !q.completed);

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl text-white">Meeting Room - Professional Skills</h2>
        </div>
        <p className="text-slate-400 mb-6">
          Develop your soft skills through timed challenges and dialogue interactions. 
          Your choices affect NPC reputation and stress levels.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          {meetingQuests.map((quest, index) => (
            <div
              key={quest.id}
              className="bg-slate-900/50 border border-slate-600 rounded-lg p-4 hover:border-purple-500 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <h3 className="text-white">{quest.title}</h3>
                {index % 2 === 0 && (
                  <MessageSquare className="w-4 h-4 text-blue-400" title="Includes dialogue choices" />
                )}
              </div>
              <p className="text-sm text-slate-400 mb-3">{quest.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2 flex-wrap">
                  <span className="text-xs px-2 py-1 rounded bg-blue-500/20 text-blue-300">
                    +{quest.expReward} EXP
                  </span>
                  <span className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-300">
                    {index % 2 === 0 ? 'Dialogue' : 'Timed Task'}
                  </span>
                  <span className="text-xs px-2 py-1 rounded bg-yellow-500/20 text-yellow-300">
                    {quest.deadline} days
                  </span>
                </div>
                <button
                  onClick={() => index % 2 === 0 ? setShowDialogue(quest.id) : setActiveChallenge(quest.id)}
                  className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm rounded transition-colors flex items-center gap-1"
                >
                  <Play className="w-3 h-3" />
                  Start
                </button>
              </div>
            </div>
          ))}
        </div>

        {meetingQuests.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>All meeting room quests completed! New tasks will be assigned soon.</p>
          </div>
        )}
      </div>

      {/* NPC Reputation Display */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-purple-400" />
            <h3 className="text-white">NPC Reputation</h3>
          </div>
          <div className="text-slate-300">{player.npcReputation}%</div>
        </div>
        
        <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              player.npcReputation >= 70 ? 'bg-green-500' :
              player.npcReputation >= 40 ? 'bg-yellow-500' :
              'bg-red-500'
            }`}
            style={{ width: `${player.npcReputation}%` }}
          />
        </div>
        
        <p className="text-sm text-slate-400 mt-2">
          Your dialogue choices affect how NPCs perceive you, influencing your monthly evaluation.
        </p>
      </div>

      {activeChallenge && (
        <TypingChallenge
          questId={activeChallenge}
          onClose={() => setActiveChallenge(null)}
          onComplete={(performance) => {
            completeQuest(activeChallenge, performance);
            setActiveChallenge(null);
          }}
        />
      )}

      {showDialogue && (
        <DialogueChallenge
          questId={showDialogue}
          onClose={() => setShowDialogue(null)}
          onComplete={(performance, dialogueChoiceId) => {
            completeQuest(showDialogue, performance, dialogueChoiceId);
            setShowDialogue(null);
          }}
        />
      )}
    </div>
  );
}

interface TypingChallengeProps {
  questId: string;
  onClose: () => void;
  onComplete: (performance: number) => void;
}

function TypingChallenge({ onClose, onComplete }: TypingChallengeProps) {
  const [timeLeft, setTimeLeft] = useState(60);
  const [started, setStarted] = useState(false);
  const [input, setInput] = useState('');
  
  const targetText = "The quick brown fox jumps over the lazy dog. Professional communication requires accuracy and speed. Complete this typing challenge to improve your soft skills rating.";

  useEffect(() => {
    if (!started || timeLeft <= 0) return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const handleComplete = () => {
    const accuracy = calculateAccuracy(input, targetText);
    const speedBonus = timeLeft > 30 ? 20 : timeLeft > 10 ? 10 : 0;
    const performance = Math.min(100, accuracy + speedBonus);
    onComplete(performance);
  };

  const calculateAccuracy = (typed: string, target: string) => {
    if (!typed) return 0;
    let correct = 0;
    for (let i = 0; i < Math.min(typed.length, target.length); i++) {
      if (typed[i] === target[i]) correct++;
    }
    return (correct / target.length) * 80;
  };

  const currentAccuracy = calculateAccuracy(input, targetText);

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 max-w-3xl w-full">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl text-white">Typing Speed Challenge</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between bg-slate-900/50 p-4 rounded-lg">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-purple-400" />
              <span className="text-white">Time Remaining: {timeLeft}s</span>
            </div>
            <div className="text-slate-300">
              Accuracy: <span className={currentAccuracy > 70 ? 'text-green-400' : 'text-yellow-400'}>
                {Math.floor(currentAccuracy)}%
              </span>
            </div>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-lg">
            <div className="text-slate-300 mb-4 leading-relaxed">
              {targetText}
            </div>
            
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => !started && setStarted(true)}
              className="w-full h-32 bg-slate-800 text-white p-4 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
              placeholder="Start typing here..."
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setStarted(true)}
              disabled={started}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-colors"
            >
              {started ? 'In Progress...' : 'Start Timer'}
            </button>
            <button
              onClick={handleComplete}
              disabled={!started}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-colors"
            >
              Submit Early
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface DialogueChallengeProps {
  questId: string;
  onClose: () => void;
  onComplete: (performance: number, dialogueChoiceId?: string) => void;
}

function DialogueChallenge({ onClose, onComplete }: DialogueChallengeProps) {
  const { player } = useGame();
  
  const scenario = {
    title: "Manager Meeting",
    situation: "Your manager notices the project is behind schedule and asks you why the code delivery is late. How do you respond?",
    npcImage: "👔",
  };

  const handleChoice = (choiceId: string) => {
    const choice = dialogueOptions.find(opt => opt.id === choiceId);
    if (!choice) return;

    const canUse = !choice.requiredSoftSkill || player.softSkillScore >= choice.requiredSoftSkill;
    
    if (!canUse) {
      return;
    }

    const basePerformance = 60;
    const reputationBonus = choice.reputationChange > 0 ? 30 : -20;
    const performance = Math.max(20, Math.min(100, basePerformance + reputationBonus));
    
    onComplete(performance, choiceId);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 max-w-2xl w-full">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            <h3 className="text-xl text-white">Dialogue Interaction</h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* NPC and Scenario */}
          <div className="bg-slate-900/50 p-6 rounded-lg">
            <div className="flex items-start gap-4">
              <div className="text-6xl">{scenario.npcImage}</div>
              <div className="flex-1">
                <h4 className="text-white mb-2">{scenario.title}</h4>
                <p className="text-slate-300 leading-relaxed">
                  {scenario.situation}
                </p>
              </div>
            </div>
          </div>

          {/* Dialogue Options */}
          <div className="space-y-3">
            <div className="text-sm text-slate-400 mb-2">Choose your response:</div>
            
            {dialogueOptions.map((option) => {
              const canUse = !option.requiredSoftSkill || player.softSkillScore >= option.requiredSoftSkill;
              const isLocked = !canUse;

              return (
                <button
                  key={option.id}
                  onClick={() => handleChoice(option.id)}
                  disabled={isLocked}
                  className={`
                    w-full text-left p-4 rounded-lg border transition-all
                    ${isLocked 
                      ? 'bg-slate-900/30 border-slate-700 cursor-not-allowed opacity-50' 
                      : 'bg-slate-900/50 border-slate-600 hover:border-purple-500 hover:bg-slate-900/70'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-white mb-2">{option.text}</p>
                      <div className="flex gap-2 flex-wrap">
                        {option.reputationChange > 0 && (
                          <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-300">
                            +{option.reputationChange} Reputation
                          </span>
                        )}
                        {option.reputationChange < 0 && (
                          <span className="text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-300">
                            {option.reputationChange} Reputation
                          </span>
                        )}
                        {option.stressChange !== 0 && (
                          <span className={`text-xs px-2 py-0.5 rounded ${
                            option.stressChange < 0 
                              ? 'bg-blue-500/20 text-blue-300' 
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}>
                            {option.stressChange > 0 ? '+' : ''}{option.stressChange} Stress
                          </span>
                        )}
                      </div>
                    </div>
                    {isLocked && (
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Lock className="w-3 h-3" />
                        <span>Requires {option.requiredSoftSkill}% Soft Skills</span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-4">
            <div className="text-sm text-blue-300">
              💡 Your soft skill level ({player.softSkillScore}%) determines which dialogue options are available. 
              Better choices unlock at higher skill levels!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
