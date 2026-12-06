import { useState, useMemo } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  INITIAL_PROFILE,
  INITIAL_GOALS,
  INITIAL_SKILLS,
  INITIAL_HABITS,
  INITIAL_MENTOR_CHATS,
  getTodayISO,
  getPastDateISO,
} from './data/initialData';
import {
  calculateGrowthScore,
  calculateHabitStreak,
  computeAchievements,
} from './utils/growthMetrics';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { DashboardView } from './components/views/DashboardView';
import { MentorsView } from './components/views/MentorsView';
import { GoalsView } from './components/views/GoalsView';
import { LearningView } from './components/views/LearningView';
import { ProgressView } from './components/views/ProgressView';
import { ProfileView } from './components/views/ProfileView';

export function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedMentorId, setSelectedMentorId] = useState('coding');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [goalModalTrigger, setGoalModalTrigger] = useState(false);

  const [userProfile, setUserProfile] = useLocalStorage('growthos_profile_v1', INITIAL_PROFILE);
  const [goals, setGoals] = useLocalStorage('growthos_goals_v1', INITIAL_GOALS);
  const [skills, setSkills] = useLocalStorage('growthos_skills_v1', INITIAL_SKILLS);
  const [habits, setHabits] = useLocalStorage('growthos_habits_v1', INITIAL_HABITS);
  const [mentorChats, setMentorChats] = useLocalStorage(
    'growthos_mentor_chats_v1',
    INITIAL_MENTOR_CHATS
  );

  const growthScore = useMemo(
    () => calculateGrowthScore({ goals, habits, skills }),
    [goals, habits, skills]
  );

  const topStreak = useMemo(
    () =>
      habits.reduce(
        (max, habit) => Math.max(max, calculateHabitStreak(habit.completedDates)),
        0
      ),
    [habits]
  );

  const achievements = useMemo(
    () => computeAchievements({ goals, habits, skills, mentorChats }),
    [goals, habits, skills, mentorChats]
  );

  // Habit handlers
  const handleToggleHabitDate = (habitId, dateISO = getTodayISO()) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;
        const alreadyDone = habit.completedDates.includes(dateISO);
        const completedDates = alreadyDone
          ? habit.completedDates.filter((d) => d !== dateISO)
          : [...habit.completedDates, dateISO];
        return { ...habit, completedDates };
      })
    );
  };

  const handleAddHabit = (newHabit) => {
    setHabits((prev) => [newHabit, ...prev]);
  };

  const handleDeleteHabit = (habitId) => {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
  };

  // Goal handlers
  const handleSaveGoal = (savedGoal) => {
    setGoals((prev) => {
      const exists = prev.some((g) => g.id === savedGoal.id);
      return exists
        ? prev.map((g) => (g.id === savedGoal.id ? savedGoal : g))
        : [savedGoal, ...prev];
    });
  };

  const handleDeleteGoal = (goalId) => {
    setGoals((prev) => prev.filter((g) => g.id !== goalId));
  };

  const handleToggleMilestone = (goalId, milestoneId) => {
    setGoals((prev) =>
      prev.map((goal) => {
        if (goal.id !== goalId) return goal;
        const updatedMilestones = goal.milestones.map((m) =>
          m.id === milestoneId ? { ...m, done: !m.done } : m
        );
        const doneCount = updatedMilestones.filter((m) => m.done).length;
        const progress =
          updatedMilestones.length > 0
            ? Math.round((doneCount / updatedMilestones.length) * 100)
            : goal.progress;
        return { ...goal, milestones: updatedMilestones, progress };
      })
    );
  };

  const handleUpdateGoalProgress = (goalId, nextProgress) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === goalId ? { ...g, progress: nextProgress } : g))
    );
  };

  const handleCreateGoalFromMentor = (suggestedGoal) => {
    const created = {
      id: `goal-${Date.now()}`,
      title: suggestedGoal.title,
      description: 'Created directly from your AI Mentor coaching session.',
      category: suggestedGoal.category || 'Productivity',
      priority: suggestedGoal.priority || 'Medium',
      progress: 0,
      dueDate: getPastDateISO(-14),
      milestones: [],
      createdAt: getTodayISO(),
    };
    setGoals((prev) => [created, ...prev]);
  };

  // Learning Hub handlers
  const handleAddSkill = (newSkill) => {
    setSkills((prev) => [newSkill, ...prev]);
  };

  const handleDeleteSkill = (skillId) => {
    setSkills((prev) => prev.filter((s) => s.id !== skillId));
  };

  const handleLogSkillHours = (skillId, deltaHours) => {
    const today = getTodayISO();
    setSkills((prev) =>
      prev.map((skill) =>
        skill.id === skillId
          ? {
              ...skill,
              hoursLogged: Number(Math.max(0, skill.hoursLogged + deltaHours).toFixed(1)),
              lastPracticed: today,
            }
          : skill
      )
    );
  };

  const handleToggleSkillModule = (skillId, moduleId) => {
    setSkills((prev) =>
      prev.map((skill) => {
        if (skill.id !== skillId) return skill;
        return {
          ...skill,
          modules: skill.modules.map((m) =>
            m.id === moduleId ? { ...m, done: !m.done } : m
          ),
        };
      })
    );
  };

  // Navigation helpers
  const handleSelectMentor = (mentorId) => {
    setSelectedMentorId(mentorId);
    setActiveTab('mentors');
  };

  const handleQuickNewGoal = () => {
    setActiveTab('goals');
    setGoalModalTrigger(true);
  };

  const handleResetAllData = () => {
    setUserProfile(INITIAL_PROFILE);
    setGoals(INITIAL_GOALS);
    setSkills(INITIAL_SKILLS);
    setHabits(INITIAL_HABITS);
    setMentorChats(INITIAL_MENTOR_CHATS);
  };

  const totalMessagesCount = Object.values(mentorChats).reduce(
    (sum, list) => sum + list.length,
    0
  );

  return (
    <div className={userProfile?.preferences?.animations === false ? 'reduce-motion' : ''}>
      <div className="app-backdrop" />
      <div className="app-grid-overlay" />

      <div className="app-shell">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          growthScore={growthScore}
          userProfile={userProfile}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="main-area">
          <TopBar
            activeTab={activeTab}
            topStreak={topStreak}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
            onQuickNewGoal={handleQuickNewGoal}
            onOpenMentors={() => setActiveTab('mentors')}
          />

          <main className="content-container">
            {activeTab === 'dashboard' && (
              <DashboardView
                userProfile={userProfile}
                goals={goals}
                habits={habits}
                skills={skills}
                achievements={achievements}
                growthScore={growthScore}
                onNavigate={setActiveTab}
                onToggleHabitToday={(id) => handleToggleHabitDate(id, getTodayISO())}
                onLogSkillHours={handleLogSkillHours}
                onSelectMentor={handleSelectMentor}
                onOpenNewGoal={handleQuickNewGoal}
              />
            )}

            {activeTab === 'mentors' && (
              <MentorsView
                selectedMentorId={selectedMentorId}
                onSelectMentor={setSelectedMentorId}
                mentorChats={mentorChats}
                onUpdateChats={setMentorChats}
                goals={goals}
                habits={habits}
                skills={skills}
                onCreateGoalFromMentor={handleCreateGoalFromMentor}
              />
            )}

            {activeTab === 'goals' && (
              <GoalsView
                goals={goals}
                onSaveGoal={handleSaveGoal}
                onDeleteGoal={handleDeleteGoal}
                onToggleMilestone={handleToggleMilestone}
                onUpdateGoalProgress={handleUpdateGoalProgress}
                createModalOpen={goalModalTrigger}
                onOpenCreateModal={() => setGoalModalTrigger(true)}
                onCloseCreateModal={() => setGoalModalTrigger(false)}
              />
            )}

            {activeTab === 'learning' && (
              <LearningView
                skills={skills}
                onAddSkill={handleAddSkill}
                onDeleteSkill={handleDeleteSkill}
                onLogSkillHours={handleLogSkillHours}
                onToggleSkillModule={handleToggleSkillModule}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressView
                habits={habits}
                achievements={achievements}
                onToggleHabitDate={handleToggleHabitDate}
                onAddHabit={handleAddHabit}
                onDeleteHabit={handleDeleteHabit}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileView
                userProfile={userProfile}
                onUpdateProfile={setUserProfile}
                onResetAllData={handleResetAllData}
                statsSummary={{
                  goalsCount: goals.length,
                  skillsCount: skills.length,
                  habitsCount: habits.length,
                  messagesCount: totalMessagesCount,
                }}
                exportPayload={{
                  userProfile,
                  goals,
                  skills,
                  habits,
                  mentorChats,
                }}
              />
            )}
          </main>
        </div>
      </div>

      <MobileBottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}

export default App;
