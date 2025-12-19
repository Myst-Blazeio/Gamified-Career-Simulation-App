import { useGame } from './GameContext';
import { BookOpen, X, CheckCircle, Lightbulb } from 'lucide-react';

export function LearningSummary() {
  const { lastLearningSummary, clearLearningSummary } = useGame();

  if (!lastLearningSummary) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 max-w-2xl w-full max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h3 className="text-xl text-white">Quest Completed!</h3>
              <p className="text-sm text-slate-400">{lastLearningSummary.questTitle}</p>
            </div>
          </div>
          <button
            onClick={clearLearningSummary}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Concept Mastered */}
          <div className="bg-blue-900/20 border border-blue-700 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <h4 className="text-blue-300">Concept Mastered</h4>
            </div>
            <div className="text-white text-lg mb-2">{lastLearningSummary.conceptMastered}</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              {lastLearningSummary.definition}
            </p>
          </div>

          {/* Skill Progress */}
          <div className="bg-purple-900/20 border border-purple-700 rounded-lg p-5">
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-5 h-5 text-purple-400" />
              <h4 className="text-purple-300">Skill Improved</h4>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-white">
                Your <span className="text-purple-400">{lastLearningSummary.skillImproved}</span> skill has increased!
              </div>
            </div>
            <p className="text-slate-400 text-sm mt-2">
              Check your Profile to see your updated skill meters and progress.
            </p>
          </div>

          {/* Key Takeaways */}
          <div className="bg-slate-900/50 rounded-lg p-5">
            <h4 className="text-white mb-3">💡 Why This Matters</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                <span>This skill is directly applicable to real-world development scenarios</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                <span>Mastering this concept will improve your code quality and efficiency</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-400 mt-0.5">✓</span>
                <span>Continue practicing to unlock advanced challenges</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={clearLearningSummary}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
