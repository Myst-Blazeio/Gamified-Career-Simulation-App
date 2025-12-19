import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Zone = 'workspace' | 'lounge' | 'meeting' | 'cafeteria' | 'overview' | 'profile';

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'monthly';
  zone: Zone;
  difficulty: number;
  expReward: number;
  stressImpact: number;
  moodImpact: number;
  deadline: number;
  completed: boolean;
  interconnected?: string[];
  skillCategory?: string;
  conceptTaught?: string;
}

export interface Player {
  name: string;
  level: number;
  exp: number;
  expToNext: number;
  currency: number;
  mood: number;
  stress: number;
  maxMood: number;
  maxStress: number;
  paidLeaves: number;
  careerRun: number;
  totalCareerExp: number;
  currentDay: number;
  currentMonth: number;
  tasksCompleted: number;
  totalTasks: number;
  codeQuality: number;
  softSkillScore: number;
  salary: number;
  warnings: number;
  npcReputation: number;
  companyName: string;
  reputation: number;
  employeeId: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'mood' | 'stress' | 'permanent' | 'leave';
  effect: number;
  isPermanent: boolean;
}

export interface SkillProgress {
  name: string;
  category: string;
  progress: number;
  maxProgress: number;
  level: number;
  icon: string;
}

export interface LearningSummary {
  questTitle: string;
  conceptMastered: string;
  definition: string;
  skillImproved: string;
}

export interface DialogueOption {
  id: string;
  text: string;
  requiredSoftSkill?: number;
  reputationChange: number;
  stressChange: number;
}

export interface Notification {
  id: string;
  type: 'quest' | 'salary' | 'warning' | 'bonus' | 'item';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}

export interface GameSettings {
  theme: 'light' | 'dark';
  accentColor: 'blue' | 'green' | 'orange';
}

interface GameContextType {
  player: Player;
  quests: Quest[];
  currentZone: Zone;
  setCurrentZone: (zone: Zone) => void;
  completeQuest: (questId: string, performance: number, dialogueChoiceId?: string) => void;
  purchaseItem: (item: ShopItem) => void;
  advanceDay: () => void;
  restartCareer: () => void;
  inventory: ShopItem[];
  skills: SkillProgress[];
  lastLearningSummary: LearningSummary | null;
  clearLearningSummary: () => void;
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;
  settings: GameSettings;
  updateSettings: (settings: Partial<GameSettings>) => void;
  signOut: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within GameProvider');
  return context;
};

const initialPlayer: Player = {
  name: 'Player',
  level: 1,
  exp: 0,
  expToNext: 100,
  currency: 500,
  mood: 80,
  stress: 20,
  maxMood: 100,
  maxStress: 100,
  paidLeaves: 5,
  careerRun: 1,
  totalCareerExp: 0,
  currentDay: 1,
  currentMonth: 1,
  tasksCompleted: 0,
  totalTasks: 0,
  codeQuality: 75,
  softSkillScore: 75,
  salary: 3000,
  warnings: 0,
  npcReputation: 50,
  companyName: 'OmniTech Solutions',
  reputation: 5,
  employeeId: 'EMP-2024-001',
};

const generateQuests = (): Quest[] => [
  {
    id: 'w1',
    title: 'Debug Production Issue',
    description: 'Fix critical bugs in the authentication module',
    type: 'daily',
    zone: 'workspace',
    difficulty: 2,
    expReward: 50,
    stressImpact: 15,
    moodImpact: -5,
    deadline: 1,
    completed: false,
    skillCategory: 'Python Debugging',
    conceptTaught: 'Systematic debugging involves identifying the bug, understanding its cause, reproducing it consistently, and implementing a fix. Use breakpoints, logging, and unit tests to isolate issues effectively.',
  },
  {
    id: 'w2',
    title: 'Implement New Feature',
    description: 'Code the user dashboard analytics panel',
    type: 'weekly',
    zone: 'workspace',
    difficulty: 3,
    expReward: 150,
    stressImpact: 25,
    moodImpact: -10,
    deadline: 7,
    completed: false,
    interconnected: ['l1', 'm1'],
    skillCategory: 'JavaScript OOP',
    conceptTaught: 'Object-Oriented Programming organizes code into objects containing both data and behavior. Classes define blueprints, instances are specific objects, and encapsulation hides internal details while exposing a clean interface.',
  },
  {
    id: 'w3',
    title: 'Code Review Marathon',
    description: 'Review and approve 10 pull requests',
    type: 'monthly',
    zone: 'workspace',
    difficulty: 4,
    expReward: 300,
    stressImpact: 30,
    moodImpact: -15,
    deadline: 30,
    completed: false,
    skillCategory: 'Code Review',
    conceptTaught: 'Effective code review focuses on: correctness, maintainability, readability, and potential bugs. Provide constructive feedback, suggest improvements, and verify that changes align with coding standards.',
  },
  {
    id: 'l1',
    title: 'Logic Puzzle Break',
    description: 'Solve 5 algorithm optimization problems',
    type: 'daily',
    zone: 'lounge',
    difficulty: 1,
    expReward: 30,
    stressImpact: -10,
    moodImpact: 15,
    deadline: 2,
    completed: false,
    skillCategory: 'Algorithm Design',
    conceptTaught: 'Algorithm optimization involves analyzing time and space complexity. Use Big O notation to measure efficiency and choose appropriate data structures (arrays, hash tables, trees) for your problem domain.',
  },
  {
    id: 'l2',
    title: 'Mental Math Challenge',
    description: 'Complete rapid calculation exercises',
    type: 'weekly',
    zone: 'lounge',
    difficulty: 2,
    expReward: 80,
    stressImpact: -15,
    moodImpact: 20,
    deadline: 7,
    completed: false,
    skillCategory: 'Critical Thinking',
    conceptTaught: 'Mental math strengthens pattern recognition and numerical reasoning. Break complex problems into simpler steps, estimate before calculating, and verify results through alternative methods.',
  },
  {
    id: 'm1',
    title: 'Sprint Planning Presentation',
    description: 'Create and deliver feature roadmap presentation',
    type: 'weekly',
    zone: 'meeting',
    difficulty: 3,
    expReward: 120,
    stressImpact: 20,
    moodImpact: 10,
    deadline: 5,
    completed: false,
    skillCategory: 'Presentation Skills',
    conceptTaught: 'Effective presentations follow a clear structure: introduction, main points with supporting evidence, and conclusion. Use visuals sparingly, maintain eye contact, and anticipate questions from your audience.',
  },
  {
    id: 'm2',
    title: 'Email Sprint',
    description: 'Respond to 15 client emails with proper grammar',
    type: 'daily',
    zone: 'meeting',
    difficulty: 1,
    expReward: 40,
    stressImpact: 5,
    moodImpact: 5,
    deadline: 1,
    completed: false,
    skillCategory: 'Written Communication',
    conceptTaught: 'Professional email communication requires clarity, conciseness, and proper tone. Use subject lines effectively, structure with short paragraphs, and always proofread before sending.',
  },
];

export const shopItems: ShopItem[] = [
  {
    id: 's1',
    name: 'Coffee Break',
    description: 'Instant mood boost +20',
    price: 50,
    type: 'mood',
    effect: 20,
    isPermanent: false,
  },
  {
    id: 's2',
    name: 'Meditation Session',
    description: 'Reduce stress by 25 points',
    price: 75,
    type: 'stress',
    effect: -25,
    isPermanent: false,
  },
  {
    id: 's3',
    name: 'Ergonomic Chair',
    description: 'Permanent -5% stress from all tasks',
    price: 500,
    type: 'permanent',
    effect: -5,
    isPermanent: true,
  },
  {
    id: 's4',
    name: 'Standing Desk',
    description: 'Permanent +5% mood from all tasks',
    price: 600,
    type: 'permanent',
    effect: 5,
    isPermanent: true,
  },
  {
    id: 's5',
    name: 'Extra Paid Leave',
    description: 'Add 2 days to your leave pool',
    price: 200,
    type: 'leave',
    effect: 2,
    isPermanent: false,
  },
  {
    id: 's6',
    name: 'Energy Drink Pack',
    description: 'Instant +15 mood, -10 stress',
    price: 100,
    type: 'mood',
    effect: 15,
    isPermanent: false,
  },
];

export const dialogueOptions: DialogueOption[] = [
  {
    id: 'd1',
    text: 'Blame the compiler for the delays',
    requiredSoftSkill: 0,
    reputationChange: -15,
    stressChange: 10,
  },
  {
    id: 'd2',
    text: 'Politely ask for an extension with a clear reason',
    requiredSoftSkill: 50,
    reputationChange: 5,
    stressChange: -5,
  },
  {
    id: 'd3',
    text: 'Explain the technical hurdle and propose a solution',
    requiredSoftSkill: 70,
    reputationChange: 15,
    stressChange: -10,
  },
];

const initialSkills: SkillProgress[] = [
  { name: 'Python Debugging', category: 'technical', progress: 0, maxProgress: 100, level: 1, icon: '🐍' },
  { name: 'JavaScript OOP', category: 'technical', progress: 0, maxProgress: 100, level: 1, icon: '📦' },
  { name: 'Database Queries', category: 'technical', progress: 0, maxProgress: 100, level: 1, icon: '💾' },
  { name: 'Algorithm Design', category: 'technical', progress: 0, maxProgress: 100, level: 1, icon: '🧩' },
  { name: 'Code Review', category: 'technical', progress: 0, maxProgress: 100, level: 1, icon: '👀' },
  { name: 'Presentation Skills', category: 'soft', progress: 0, maxProgress: 100, level: 1, icon: '🎤' },
  { name: 'Written Communication', category: 'soft', progress: 0, maxProgress: 100, level: 1, icon: '✍️' },
  { name: 'Critical Thinking', category: 'soft', progress: 0, maxProgress: 100, level: 1, icon: '🧠' },
];

export function GameProvider({ children, onSignOut }: { children: ReactNode; onSignOut?: () => void }) {
  const [player, setPlayer] = useState<Player>(initialPlayer);
  const [quests, setQuests] = useState<Quest[]>(generateQuests());
  const [currentZone, setCurrentZone] = useState<Zone>('overview');
  const [inventory, setInventory] = useState<ShopItem[]>([]);
  const [skills, setSkills] = useState<SkillProgress[]>(initialSkills);
  const [lastLearningSummary, setLastLearningSummary] = useState<LearningSummary | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<GameSettings>({
    theme: 'dark',
    accentColor: 'blue',
  });

  useEffect(() => {
    const saved = localStorage.getItem('officeGameState');
    if (saved) {
      const state = JSON.parse(saved);
      setPlayer(state.player);
      setQuests(state.quests);
      setInventory(state.inventory || []);
      setSkills(state.skills || initialSkills);
      setNotifications(state.notifications || []);
      setSettings(state.settings || { theme: 'dark', accentColor: 'blue' });
    } else {
      // Add dummy notifications for first time users
      const dummyNotifications: Notification[] = [
        {
          id: '1',
          type: 'quest',
          title: 'New Quest Assigned',
          message: 'New email from the Manager: Project Alpha deadline update. Check your Workspace for details.',
          timestamp: Date.now() - 3600000, // 1 hour ago
          read: false,
        },
        {
          id: '2',
          type: 'salary',
          title: 'Monthly Salary Disbursed',
          message: 'Your salary of $3,000 has been credited to your account.',
          timestamp: Date.now() - 7200000, // 2 hours ago
          read: false,
        },
        {
          id: '3',
          type: 'bonus',
          title: 'Performance Bonus',
          message: 'Great work! You received a +2% reputation bonus for completing tasks ahead of schedule.',
          timestamp: Date.now() - 86400000, // 1 day ago
          read: true,
        },
        {
          id: '4',
          type: 'item',
          title: 'Booster Expiring Soon',
          message: 'Your Coffee Break booster effect will expire in 30 minutes.',
          timestamp: Date.now() - 1800000, // 30 min ago
          read: false,
        },
      ];
      setNotifications(dummyNotifications);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('officeGameState', JSON.stringify({ player, quests, inventory, skills, notifications, settings }));
  }, [player, quests, inventory, skills, notifications, settings]);

  const completeQuest = (questId: string, performance: number, dialogueChoiceId?: string) => {
    const quest = quests.find(q => q.id === questId);
    if (!quest || quest.completed) return;

    const performanceMultiplier = performance / 100;
    const expGained = Math.floor(quest.expReward * performanceMultiplier);
    const stressChange = Math.floor(quest.stressImpact * performanceMultiplier);
    const moodChange = Math.floor(quest.moodImpact * performanceMultiplier);

    setQuests(prev => prev.map(q => 
      q.id === questId ? { ...q, completed: true } : q
    ));

    setPlayer(prev => {
      const newExp = prev.exp + expGained;
      const newLevel = newExp >= prev.expToNext ? prev.level + 1 : prev.level;
      const newExpToNext = newLevel > prev.level ? Math.floor(prev.expToNext * 1.5) : prev.expToNext;
      
      let newMood = Math.max(0, Math.min(prev.maxMood, prev.mood + moodChange));
      let newStress = Math.max(0, Math.min(prev.maxStress, prev.stress + stressChange));

      let newCodeQuality = prev.codeQuality;
      let newSoftSkillScore = prev.softSkillScore;
      
      if (quest.zone === 'workspace') {
        newCodeQuality = Math.min(100, prev.codeQuality + (performance > 80 ? 2 : -1));
      } else if (quest.zone === 'meeting') {
        newSoftSkillScore = Math.min(100, prev.softSkillScore + (performance > 80 ? 2 : -1));
      }

      return {
        ...prev,
        exp: newExp % prev.expToNext,
        level: newLevel,
        expToNext: newExpToNext,
        mood: newMood,
        stress: newStress,
        tasksCompleted: prev.tasksCompleted + 1,
        codeQuality: newCodeQuality,
        softSkillScore: newSoftSkillScore,
        salary: newLevel > prev.level ? prev.salary + 200 : prev.salary,
      };
    });

    if (quest.skillCategory) {
      setSkills(prev => prev.map(skill => {
        if (skill.name === quest.skillCategory) {
          const progressGain = performance > 80 ? 15 : 10;
          let newProgress = skill.progress + progressGain;
          let newLevel = skill.level;
          
          if (newProgress >= skill.maxProgress) {
            newLevel += 1;
            newProgress = newProgress - skill.maxProgress;
          }
          
          return {
            ...skill,
            progress: newProgress,
            level: newLevel,
          };
        }
        return skill;
      }));
    }

    if (quest.conceptTaught && quest.zone === 'workspace') {
      setLastLearningSummary({
        questTitle: quest.title,
        conceptMastered: quest.skillCategory || 'General Skill',
        definition: quest.conceptTaught,
        skillImproved: quest.skillCategory || 'General',
      });
    }

    if (dialogueChoiceId) {
      const dialogueOption = dialogueOptions.find(option => option.id === dialogueChoiceId);
      if (dialogueOption) {
        setPlayer(prev => ({
          ...prev,
          npcReputation: Math.max(0, Math.min(100, prev.npcReputation + dialogueOption.reputationChange)),
          stress: Math.max(0, Math.min(prev.maxStress, prev.stress + dialogueOption.stressChange)),
        }));
      }
    }
  };

  const purchaseItem = (item: ShopItem) => {
    if (player.currency < item.price) return;

    setPlayer(prev => {
      let updates: Partial<Player> = {
        currency: prev.currency - item.price,
      };

      if (item.type === 'mood') {
        updates.mood = Math.min(prev.maxMood, prev.mood + item.effect);
        updates.stress = Math.max(0, prev.stress - 10);
      } else if (item.type === 'stress') {
        updates.stress = Math.max(0, prev.stress + item.effect);
      } else if (item.type === 'leave') {
        updates.paidLeaves = prev.paidLeaves + item.effect;
      }

      return { ...prev, ...updates };
    });

    if (item.isPermanent) {
      setInventory(prev => [...prev, item]);
    }
  };

  const advanceDay = () => {
    setPlayer(prev => {
      const newDay = prev.currentDay + 1;
      const newMonth = Math.floor(newDay / 30) + 1;
      
      if (newDay % 30 === 0) {
        const completionRate = prev.totalTasks > 0 ? prev.tasksCompleted / prev.totalTasks : 0;
        const reputationScore = (
          completionRate * 0.4 +
          (prev.codeQuality / 100) * 0.3 +
          (prev.softSkillScore / 100) * 0.3
        );
        
        const salaryAdjustment = Math.floor(prev.salary * (reputationScore - 0.7) * 0.2);
        const finalSalary = prev.salary + salaryAdjustment;
        
        return {
          ...prev,
          currentDay: newDay,
          currentMonth: newMonth,
          currency: prev.currency + finalSalary,
          tasksCompleted: 0,
          totalTasks: 0,
        };
      }

      setQuests(prevQuests => prevQuests.map(q => ({
        ...q,
        deadline: q.completed ? q.deadline : Math.max(0, q.deadline - 1),
      })));

      return {
        ...prev,
        currentDay: newDay,
        currentMonth: newMonth,
      };
    });
  };

  const restartCareer = () => {
    const newLevel = Math.max(1, Math.floor(player.totalCareerExp / 500));
    setPlayer({
      ...initialPlayer,
      level: newLevel,
      careerRun: player.careerRun + 1,
      totalCareerExp: player.totalCareerExp + player.exp,
    });
    setQuests(generateQuests());
    setInventory([]);
    setSkills(initialSkills);
    setLastLearningSummary(null);
    setNotifications([]);
  };

  const clearLearningSummary = () => {
    setLastLearningSummary(null);
  };

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    setNotifications(prev => [
      ...prev,
      {
        ...notification,
        id: Date.now().toString(),
        timestamp: Date.now(),
        read: false,
      },
    ]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const updateSettings = (settings: Partial<GameSettings>) => {
    setSettings(prev => ({ ...prev, ...settings }));
  };

  const signOut = () => {
    localStorage.removeItem('officeGameState');
    setPlayer(initialPlayer);
    setQuests(generateQuests());
    setInventory([]);
    setSkills(initialSkills);
    setLastLearningSummary(null);
    setNotifications([]);
    setSettings({ theme: 'light', accentColor: 'blue' });
    if (onSignOut) onSignOut();
  };

  return (
    <GameContext.Provider
      value={{
        player,
        quests,
        currentZone,
        setCurrentZone,
        completeQuest,
        purchaseItem,
        advanceDay,
        restartCareer,
        inventory,
        skills,
        lastLearningSummary,
        clearLearningSummary,
        notifications,
        addNotification,
        markNotificationRead,
        clearAllNotifications,
        settings,
        updateSettings,
        signOut,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}