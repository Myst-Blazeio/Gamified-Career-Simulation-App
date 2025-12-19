import { useGame } from '../GameContext';
import { User, TrendingUp, Award, Star, Target, Briefcase, Calendar, AlertTriangle } from 'lucide-react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

export function Profile() {
  const { player, skills } = useGame();

  // Calculate radar chart metrics
  const codingSkill = player.codeQuality;
  const problemSolving = Math.min(100, skills.filter(s => s.category === 'technical').reduce((acc, s) => acc + s.level, 0) * 5);
  const softSkills = player.softSkillScore;
  const reliability = Math.min(100, (player.tasksCompleted / Math.max(1, player.currentDay)) * 50);
  const stressResist = Math.min(100, (100 - player.stress + player.mood) / 2);

  const radarData = [
    { attribute: 'Coding', value: codingSkill, fullMark: 100 },
    { attribute: 'Problem Solving', value: problemSolving, fullMark: 100 },
    { attribute: 'Soft Skills', value: softSkills, fullMark: 100 },
    { attribute: 'Reliability', value: reliability, fullMark: 100 },
    { attribute: 'Stress Resist', value: stressResist, fullMark: 100 },
  ];

  // Group skills by mastery level
  const advancedSkills = skills.filter(s => s.level >= 5);
  const intermediateSkills = skills.filter(s => s.level >= 3 && s.level < 5);
  const fundamentalSkills = skills.filter(s => s.level < 3);

  // Reputation status
  const getReputationStatus = () => {
    if (player.reputation >= 0) return { status: 'Good Standing', color: 'text-green-400', bg: 'bg-green-900/20', border: 'border-green-700' };
    if (player.reputation >= -10) return { status: 'At Risk', color: 'text-orange-400', bg: 'bg-orange-900/20', border: 'border-orange-700' };
    return { status: 'Very High Risk', color: 'text-red-400', bg: 'bg-red-900/20', border: 'border-red-700' };
  };

  const reputationStatus = getReputationStatus();

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl text-white mb-1">{player.name}</h2>
            <div className="flex items-center gap-2 text-slate-400">
              <span>Employee ID: {player.employeeId}</span>
              <span>•</span>
              <span>{player.companyName}</span>
            </div>
          </div>
        </div>

        {/* Essential Details Grid */}
        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-lg text-center">
            <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Level</div>
            <div className="text-xl text-white">{player.level}</div>
            <div className="text-xs text-slate-500">{player.exp}/{player.expToNext} EXP</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg text-center">
            <Briefcase className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Currency</div>
            <div className="text-xl text-white">${player.currency}</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg text-center">
            <Calendar className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Paid Leaves</div>
            <div className="text-xl text-white">{player.paidLeaves} days</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg text-center">
            <Star className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <div className="text-sm text-slate-400 mb-1">Mood / Stress</div>
            <div className="text-xl text-white">{player.mood} / {player.stress}</div>
          </div>
        </div>
      </div>

      {/* Reputation Section */}
      <div className={`rounded-lg border p-6 ${reputationStatus.bg} ${reputationStatus.border}`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Target className={`w-6 h-6 ${reputationStatus.color}`} />
            <h3 className="text-xl text-white">Reputation</h3>
          </div>
          <div className={`text-2xl ${reputationStatus.color}`}>
            {player.reputation >= 0 ? '+' : ''}{player.reputation}%
          </div>
        </div>

        <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden mb-3">
          <div className="absolute inset-0 flex">
            {/* Red zone: -20 to -11 */}
            <div className="w-[45%] bg-red-500/30" />
            {/* Orange zone: -10 to 0 */}
            <div className="w-[50%] bg-orange-500/30" />
            {/* Green zone: 0 to +5 */}
            <div className="w-[5%] bg-green-500/30" />
          </div>
          <div
            className={`absolute h-full ${
              player.reputation >= 0 ? 'bg-green-500' :
              player.reputation >= -10 ? 'bg-orange-500' :
              'bg-red-500'
            } transition-all duration-500`}
            style={{ 
              left: `${Math.max(0, ((player.reputation + 20) / 25) * 100)}%`,
              width: '2px'
            }}
          />
        </div>

        <div className="flex items-start gap-2">
          <div className={`${reputationStatus.color}`}>
            {player.reputation <= -15 && <AlertTriangle className="w-4 h-4 mt-0.5" />}
          </div>
          <div>
            <div className={`text-sm ${reputationStatus.color} mb-1`}>
              Status: {reputationStatus.status}
            </div>
            <p className="text-xs text-slate-400">
              {player.reputation <= -15 && 'Warning: Termination imminent at -20%! '}
              {player.reputation > -15 && player.reputation < 0 && 'Your performance is being monitored. '}
              Reputation affects monthly salary and job security.
            </p>
          </div>
        </div>
      </div>

      {/* Performance Radar Chart */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-xl text-white mb-6">Professional Attributes</h3>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Radar Chart Visualization */}
          <div className="bg-slate-900/50 rounded-lg p-4">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#475569" />
                <PolarAngleAxis dataKey="attribute" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#64748b' }} />
                <Radar name="Skills" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Performance Details */}
          <div className="space-y-3">
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-sm text-slate-400 mb-1">1. Coding Skill</div>
              <div className="flex items-center justify-between">
                <div className="text-white">{Math.floor(codingSkill)}/100</div>
                <div className="text-xs text-slate-500">Workspace proficiency</div>
              </div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-sm text-slate-400 mb-1">2. Problem Solving</div>
              <div className="flex items-center justify-between">
                <div className="text-white">{Math.floor(problemSolving)}/100</div>
                <div className="text-xs text-slate-500">Game Lounge effectiveness</div>
              </div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-sm text-slate-400 mb-1">3. Soft Skills</div>
              <div className="flex items-center justify-between">
                <div className="text-white">{Math.floor(softSkills)}/100</div>
                <div className="text-xs text-slate-500">Meeting Room success</div>
              </div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-sm text-slate-400 mb-1">4. Reliability</div>
              <div className="flex items-center justify-between">
                <div className="text-white">{Math.floor(reliability)}/100</div>
                <div className="text-xs text-slate-500">Deadline consistency</div>
              </div>
            </div>
            <div className="bg-slate-900/50 p-4 rounded-lg">
              <div className="text-sm text-slate-400 mb-1">5. Stress Resistance</div>
              <div className="flex items-center justify-between">
                <div className="text-white">{Math.floor(stressResist)}/100</div>
                <div className="text-xs text-slate-500">Performance under pressure</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skills Breakdown - Itemized List */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <div className="flex items-center gap-3 mb-6">
          <Award className="w-6 h-6 text-yellow-400" />
          <h3 className="text-xl text-white">Skill Breakdown</h3>
        </div>

        {/* Advanced Skills */}
        {advancedSkills.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              <h4 className="text-sm text-red-300">Advanced Mastery</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {advancedSkills.map((skill) => (
                <div key={skill.name} className="bg-slate-900/50 px-4 py-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{skill.icon}</span>
                    <div>
                      <div className="text-white text-sm">{skill.name}</div>
                      <div className="text-xs text-slate-400">Level {skill.level}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-red-400">×{skill.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Intermediate Skills */}
        {intermediateSkills.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-yellow-500" />
              <h4 className="text-sm text-yellow-300">Intermediate Proficiency</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {intermediateSkills.map((skill) => (
                <div key={skill.name} className="bg-slate-900/50 px-4 py-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{skill.icon}</span>
                    <div>
                      <div className="text-white text-sm">{skill.name}</div>
                      <div className="text-xs text-slate-400">Level {skill.level}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-yellow-400">×{skill.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fundamental Skills */}
        {fundamentalSkills.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <h4 className="text-sm text-green-300">Fundamental Understanding</h4>
            </div>
            <div className="grid md:grid-cols-2 gap-3">
              {fundamentalSkills.map((skill) => (
                <div key={skill.name} className="bg-slate-900/50 px-4 py-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{skill.icon}</span>
                    <div>
                      <div className="text-white text-sm">{skill.name}</div>
                      <div className="text-xs text-slate-400">Level {skill.level}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm text-green-400">×{skill.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Career Statistics */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-xl text-white mb-4">Career Statistics</h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Tasks Completed</div>
            <div className="text-2xl text-white">{player.tasksCompleted}</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Current Salary</div>
            <div className="text-2xl text-white">${player.salary}</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-lg">
            <div className="text-sm text-slate-400 mb-1">Days Worked</div>
            <div className="text-2xl text-white">{player.currentDay}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
