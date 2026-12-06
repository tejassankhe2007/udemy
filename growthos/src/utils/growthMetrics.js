import { getPastDateISO, getTodayISO } from '../data/initialData';

export function createId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Compute current consecutive day streak for a habit up to today (or yesterday if today isn't logged yet).
 */
export function calculateHabitStreak(completedDates = []) {
  if (!completedDates.length) return 0;
  const dateSet = new Set(completedDates);
  const today = getTodayISO();
  let offset = dateSet.has(today) ? 0 : 1;
  let streak = 0;

  while (dateSet.has(getPastDateISO(offset))) {
    streak += 1;
    offset += 1;
  }
  return streak;
}

/**
 * Compute overall Growth Score (0-100) from goals, habits, and skills.
 */
export function calculateGrowthScore({ goals, habits, skills }) {
  const avgGoalProgress =
    goals.length > 0
      ? goals.reduce((sum, g) => sum + (g.progress || 0), 0) / goals.length
      : 0;

  const today = getTodayISO();
  const completedToday = habits.filter((h) => h.completedDates.includes(today)).length;
  const todayHabitRate = habits.length > 0 ? (completedToday / habits.length) * 100 : 0;

  const avgSkillRatio =
    skills.length > 0
      ? (skills.reduce(
          (sum, s) => sum + Math.min(1, (s.hoursLogged || 0) / Math.max(1, s.targetHours || 1)),
          0
        ) /
          skills.length) *
        100
      : 0;

  return Math.round(avgGoalProgress * 0.4 + todayHabitRate * 0.3 + avgSkillRatio * 0.3);
}

/**
 * Compute last 7 days activity series for the Dashboard chart.
 */
export function buildWeeklyActivity(habits, skills) {
  const days = [];
  const weekdayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' });
  const totalSkillHours = skills.reduce((sum, s) => sum + (s.hoursLogged || 0), 0);
  const baseFocus = Math.max(1.2, Math.min(3.5, totalSkillHours / 14));

  for (let i = 6; i >= 0; i -= 1) {
    const iso = getPastDateISO(i);
    const dateObj = new Date(`${iso}T12:00:00`);
    const habitsCompleted = habits.filter((h) => h.completedDates.includes(iso)).length;
    const habitRatio = habits.length > 0 ? habitsCompleted / habits.length : 0;
    const score = Math.round(35 + habitRatio * 55 + ((6 - i) % 3) * 3);
    const focusHours = Number((baseFocus * (0.6 + habitRatio * 0.7)).toFixed(1));

    days.push({
      iso,
      label: weekdayFormatter.format(dateObj),
      habitsCompleted,
      score: Math.min(100, score),
      focusHours,
    });
  }
  return days;
}

/**
 * Derive achievements dynamically from user's live goals, habits, skills, and mentor chats.
 */
export function computeAchievements({ goals, habits, skills, mentorChats }) {
  const completedGoals = goals.filter((g) => g.progress >= 100).length;
  const maxStreak = habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates)),
    0
  );
  const totalHours = skills.reduce((sum, s) => sum + (s.hoursLogged || 0), 0);
  const totalUserMessages = Object.values(mentorChats || {}).reduce(
    (sum, msgs) => sum + msgs.filter((m) => m.sender === 'user').length,
    0
  );
  const today = getTodayISO();
  const completedToday = habits.filter((h) => h.completedDates.includes(today)).length;

  return [
    {
      id: 'ach-first-goal',
      title: 'Goal Setter',
      description: 'Have at least 3 active or completed goals in GrowthOS.',
      unlocked: goals.length >= 3,
      progressLabel: `${Math.min(goals.length, 3)}/3 goals`,
      tier: 'Blue',
    },
    {
      id: 'ach-finisher',
      title: 'Milestone Finisher',
      description: 'Reach 100% completion on at least 1 personal goal.',
      unlocked: completedGoals >= 1,
      progressLabel: `${completedGoals}/1 completed`,
      tier: 'Purple',
    },
    {
      id: 'ach-streak',
      title: 'Consistency Engine',
      description: 'Maintain a 5-day streak on any daily habit.',
      unlocked: maxStreak >= 5,
      progressLabel: `${Math.min(maxStreak, 5)}/5 day streak`,
      tier: 'Cyan',
    },
    {
      id: 'ach-deep-learner',
      title: 'Deep Learner',
      description: 'Log 30+ total study hours across your Learning Hub skills.',
      unlocked: totalHours >= 30,
      progressLabel: `${totalHours.toFixed(1)}/30 hrs`,
      tier: 'Purple',
    },
    {
      id: 'ach-daily-sweep',
      title: 'Daily Sweep',
      description: 'Complete every scheduled habit in a single day.',
      unlocked: habits.length > 0 && completedToday === habits.length,
      progressLabel: `${completedToday}/${habits.length} today`,
      tier: 'Emerald',
    },
    {
      id: 'ach-mentor-sync',
      title: 'AI Co-Pilot',
      description: 'Exchange at least 3 coaching prompts with your AI Mentors.',
      unlocked: totalUserMessages >= 3,
      progressLabel: `${Math.min(totalUserMessages, 3)}/3 prompts`,
      tier: 'Blue',
    },
  ];
}

/**
 * Generate a contextual, intelligent AI mentor reply referencing the user's real GrowthOS state.
 */
export function generateMentorReply(mentor, userPrompt, state) {
  const { goals, habits, skills } = state;
  const lower = userPrompt.toLowerCase();
  const matchingGoal =
    goals.find((g) => g.category.toLowerCase() === mentor.specialty.toLowerCase()) || goals[0];
  const matchingSkill =
    skills.find((s) => s.category.toLowerCase() === mentor.specialty.toLowerCase()) || skills[0];
  const topStreak = habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates)),
    0
  );

  if (mentor.id === 'coding') {
    if (lower.includes('milestone') || lower.includes('break down') || lower.includes('goal')) {
      return {
        text: `Let's sharpen "${matchingGoal ? matchingGoal.title : 'your build'}":\n1. Lock your core data model & state flow first.\n2. Ship one vertical slice end-to-end before polishing edge cases.\n3. Add automated checks on your critical paths.\n\nWant to turn that into a trackable goal right away?`,
        suggestedGoal: {
          title: 'Ship Automated Component & Integration Tests',
          category: 'Coding',
          priority: 'High',
        },
      };
    }
    return {
      text: `Great question. Looking at your ${matchingSkill ? matchingSkill.name : 'coding'} track (${matchingSkill ? matchingSkill.hoursLogged : 0}h logged), the highest-leverage move right now is keeping components small, pushing shared logic into custom hooks, and avoiding premature abstractions. What part of the implementation feels knottiest right now?`,
      suggestedGoal: null,
    };
  }

  if (mentor.id === 'fitness') {
    return {
      text: `Solid momentum—your best active streak is ${topStreak} days! For "${matchingGoal ? matchingGoal.title : 'your fitness target'}", keep 80% of your weekly volume conversational (Zone 2) and save 1 focused session for intensity. Pair a 10-minute mobility reset after long coding blocks so posture stays strong.`,
      suggestedGoal: {
        title: 'Complete 3 Weekly Mobility & Core Resets',
        category: 'Fitness',
        priority: 'Medium',
      },
    };
  }

  if (mentor.id === 'career') {
    return {
      text: `For "${matchingGoal ? matchingGoal.title : 'your career growth'}", document measurable outcomes—latency saved, bugs prevented, or users helped—while you build. Pairing technical depth in ${matchingSkill ? matchingSkill.name : 'your core stack'} with crisp architecture write-ups puts you ahead of 90% of candidates.`,
      suggestedGoal: {
        title: 'Publish 2 Architecture Case Studies',
        category: 'Career',
        priority: 'High',
      },
    };
  }

  if (mentor.id === 'productivity') {
    return {
      text: `Let's protect your attention. You currently have ${goals.filter((g) => g.progress < 100).length} active goals. Pick ONE "non-negotiable" outcome for tomorrow morning's 90-minute block, close Slack/email tabs, and define the exact finish line before you start.`,
      suggestedGoal: {
        title: '7-Day Zero-Notification Morning Sprint',
        category: 'Productivity',
        priority: 'Medium',
      },
    };
  }

  return {
    text: `Take a step back and look at the trendline: you're actively investing in ${skills.length} skills and ${habits.length} daily habits. When energy dips, shrink the habit to a 10-minute minimum version rather than skipping—consistency beats intensity every time.`,
    suggestedGoal: null,
  };
}
