export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getPastDateISO(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const INITIAL_PROFILE = {
  name: 'Alex Mercer',
  role: 'Full-Stack Builder & Lifelong Learner',
  bio: 'Focused on mastering modern web architecture, staying consistent in strength training, and building deep-work habits.',
  dailyFocusTarget: 3,
  weeklyHabitTarget: 85,
  preferences: {
    animations: true,
    dailyReminders: true,
    mentorProactiveTips: true,
    compactCards: false,
  },
};

export const INITIAL_GOALS = [
  {
    id: 'goal-1',
    title: 'Ship Full-Stack SaaS Portfolio Project',
    description:
      'Design, build, and deploy a production-ready React + Node application with authentication and analytics.',
    category: 'Coding',
    priority: 'High',
    progress: 67,
    dueDate: getPastDateISO(-18),
    milestones: [
      { id: 'm-1', text: 'Define architecture and UI design system', done: true },
      { id: 'm-2', text: 'Build interactive dashboard & API layer', done: true },
      { id: 'm-3', text: 'Write end-to-end tests & deploy to cloud', done: false },
    ],
    createdAt: getPastDateISO(12),
  },
  {
    id: 'goal-2',
    title: 'Run 5K Under 24 Minutes',
    description:
      'Combine 3 weekly zone-2 runs with 1 tempo interval session and mobility recovery.',
    category: 'Fitness',
    priority: 'Medium',
    progress: 50,
    dueDate: getPastDateISO(-25),
    milestones: [
      { id: 'm-4', text: 'Complete 4 weeks of aerobic base building', done: true },
      { id: 'm-5', text: 'Hit 4:55/km pace during 3K time trial', done: false },
    ],
    createdAt: getPastDateISO(10),
  },
  {
    id: 'goal-3',
    title: 'Master System Design Interviews',
    description:
      'Review distributed caching, message queues, rate limiting, and database sharding patterns.',
    category: 'Career',
    priority: 'High',
    progress: 33,
    dueDate: getPastDateISO(-30),
    milestones: [
      { id: 'm-6', text: 'Document 5 core scalability building blocks', done: true },
      { id: 'm-7', text: 'Complete 6 timed mock architecture diagrams', done: false },
      { id: 'm-8', text: 'Conduct 2 peer system design walkthroughs', done: false },
    ],
    createdAt: getPastDateISO(6),
  },
  {
    id: 'goal-4',
    title: 'Establish 90-Minute Morning Deep Work',
    description:
      'Protect the first 90 minutes of every weekday before opening email or messaging apps.',
    category: 'Productivity',
    priority: 'Medium',
    progress: 100,
    dueDate: getPastDateISO(1),
    milestones: [
      { id: 'm-9', text: 'Set phone focus mode & distraction blocker', done: true },
      { id: 'm-10', text: 'Complete 10 consecutive weekday blocks', done: true },
    ],
    createdAt: getPastDateISO(20),
  },
];

export const INITIAL_SKILLS = [
  {
    id: 'skill-1',
    name: 'React 19 & State Architecture',
    category: 'Coding',
    level: 'Advanced',
    hoursLogged: 18.5,
    targetHours: 24,
    lastPracticed: getTodayISO(),
    modules: [
      { id: 'sm-1', title: 'Custom Hooks & Composition Patterns', done: true },
      { id: 'sm-2', title: 'Render Optimization & Concurrent UI', done: true },
      { id: 'sm-3', title: 'Accessible Component Primitives', done: true },
      { id: 'sm-4', title: 'Automated Testing & Error Boundaries', done: false },
    ],
  },
  {
    id: 'skill-2',
    name: 'AI Prompting & Agent Workflows',
    category: 'Productivity',
    level: 'Intermediate',
    hoursLogged: 11.0,
    targetHours: 16,
    lastPracticed: getPastDateISO(1),
    modules: [
      { id: 'sm-5', title: 'Structured Output & Tool Calling', done: true },
      { id: 'sm-6', title: 'Context Engineering for Codebases', done: true },
      { id: 'sm-7', title: 'Evaluation Harnesses & Guardrails', done: false },
    ],
  },
  {
    id: 'skill-3',
    name: 'Technical Leadership & Communication',
    category: 'Career',
    level: 'Intermediate',
    hoursLogged: 7.5,
    targetHours: 15,
    lastPracticed: getPastDateISO(2),
    modules: [
      { id: 'sm-8', title: 'Writing Crisp RFCs & Design Docs', done: true },
      { id: 'sm-9', title: 'High-Leverage Code Reviews', done: false },
      { id: 'sm-10', title: 'Executive Stakeholder Updates', done: false },
    ],
  },
  {
    id: 'skill-4',
    name: 'Athletic Mobility & VO2 Max',
    category: 'Fitness',
    level: 'Beginner',
    hoursLogged: 9.0,
    targetHours: 12,
    lastPracticed: getTodayISO(),
    modules: [
      { id: 'sm-11', title: 'Zone 2 Heart-Rate Calibration', done: true },
      { id: 'sm-12', title: 'Hip & Ankle Mobility Routine', done: true },
      { id: 'sm-13', title: 'Threshold Interval Progression', done: false },
    ],
  },
];

export const INITIAL_HABITS = [
  {
    id: 'habit-1',
    title: '90-Min Deep Work Block',
    category: 'Productivity',
    targetDaysPerWeek: 5,
    completedDates: [
      getPastDateISO(6),
      getPastDateISO(5),
      getPastDateISO(4),
      getPastDateISO(3),
      getPastDateISO(2),
      getPastDateISO(1),
    ],
  },
  {
    id: 'habit-2',
    title: 'Code or Build for 45+ Mins',
    category: 'Coding',
    targetDaysPerWeek: 6,
    completedDates: [
      getPastDateISO(5),
      getPastDateISO(4),
      getPastDateISO(2),
      getPastDateISO(1),
      getTodayISO(),
    ],
  },
  {
    id: 'habit-3',
    title: 'Zone-2 Run or Strength Session',
    category: 'Fitness',
    targetDaysPerWeek: 4,
    completedDates: [
      getPastDateISO(6),
      getPastDateISO(4),
      getPastDateISO(2),
      getPastDateISO(1),
    ],
  },
  {
    id: 'habit-4',
    title: 'Evening Reflection & Tomorrow Plan',
    category: 'Personal',
    targetDaysPerWeek: 7,
    completedDates: [
      getPastDateISO(4),
      getPastDateISO(3),
      getPastDateISO(2),
      getPastDateISO(1),
    ],
  },
];

export const MENTORS = [
  {
    id: 'coding',
    name: 'Nova',
    role: 'Principal Code Architect',
    specialty: 'Coding',
    tagline: 'Clean architecture, debugging strategy, and shipping fast.',
    accent: 'blue',
    prompts: [
      'Review my React architecture bottlenecks',
      'Break down my next coding goal into milestones',
      'How do I avoid over-engineering a side project?',
    ],
    greeting:
      "Hey! I'm Nova, your AI Coding Mentor. Tell me what you're building or which technical roadblock you want to untangle today.",
  },
  {
    id: 'fitness',
    name: 'Atlas',
    role: 'Performance & Conditioning Coach',
    specialty: 'Fitness',
    tagline: 'Sustainable strength, endurance pacing, and recovery.',
    accent: 'cyan',
    prompts: [
      'Design a 4-day training split around coding work',
      'How should I pace my 5K intervals this week?',
      'Give me a 10-minute desk mobility reset',
    ],
    greeting:
      "Welcome back. I'm Atlas. Consistent energy fuels sharp thinking—let's optimize your training load and recovery.",
  },
  {
    id: 'career',
    name: 'Elena',
    role: 'Executive Career Strategist',
    specialty: 'Career',
    tagline: 'High-leverage career moves, interviews, and portfolio positioning.',
    accent: 'purple',
    prompts: [
      'How do I stand out for senior engineering roles?',
      'Prepare me for a system design interview loop',
      'Turn my projects into compelling impact stories',
    ],
    greeting:
      "Hi! I'm Elena. Let's align your daily skill-building with high-impact career opportunities and sharper positioning.",
  },
  {
    id: 'productivity',
    name: 'Pulse',
    role: 'Deep Work & Systems Coach',
    specialty: 'Productivity',
    tagline: 'Time-blocking, habit loops, and distraction-free execution.',
    accent: 'indigo',
    prompts: [
      'Help me protect 90 minutes of deep work daily',
      'Audit my current goals for focus overload',
      'Build an anti-procrastination startup ritual',
    ],
    greeting:
      "I'm Pulse. Less busywork, more meaningful output. Want to audit your schedule or design a frictionless habit loop?",
  },
  {
    id: 'personal',
    name: 'Sage',
    role: 'Mindset & Clarity Guide',
    specialty: 'Personal',
    tagline: 'Mental resilience, reflection rituals, and work-life balance.',
    accent: 'violet',
    prompts: [
      'Guide me through a 3-question weekly reflection',
      'How do I stay motivated when progress feels slow?',
      'Help me reset after an overwhelming week',
    ],
    greeting:
      "Good to see you. I'm Sage. Growth isn't only output—let's check in on your clarity, energy, and long-term direction.",
  },
];

export const INITIAL_MENTOR_CHATS = {
  coding: [
    {
      id: 'msg-c1',
      sender: 'mentor',
      text: "Hey! I'm Nova, your AI Coding Mentor. I see you're making strong progress on your React 19 architecture track. What are we shipping today?",
      timestamp: '09:15',
    },
  ],
  fitness: [
    {
      id: 'msg-f1',
      sender: 'mentor',
      text: "Welcome back. I'm Atlas. You've stayed steady with your training sessions this week—ready to dial in pacing or recovery?",
      timestamp: '09:15',
    },
  ],
  career: [
    {
      id: 'msg-ca1',
      sender: 'mentor',
      text: "Hi! I'm Elena. Your System Design goal is at 33%. Let's map out the highest-leverage next step for your career roadmap.",
      timestamp: '09:15',
    },
  ],
  productivity: [
    {
      id: 'msg-p1',
      sender: 'mentor',
      text: "I'm Pulse. Protecting your morning 90-minute block is already paying off. Want to tune your afternoon energy curve?",
      timestamp: '09:15',
    },
  ],
  personal: [
    {
      id: 'msg-pe1',
      sender: 'mentor',
      text: "Good to see you. I'm Sage. Take a breath—what's one win from this week you haven't paused to appreciate yet?",
      timestamp: '09:15',
    },
  ],
};
