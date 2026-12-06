import { useState } from 'react';
import {
  Target,
  Flame,
  BookOpen,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  Sparkles,
  Bot,
  Plus,
  Clock,
  TrendingUp,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressRing } from '../ui/ProgressRing';
import { getTodayISO, MENTORS } from '../../data/initialData';
import { buildWeeklyActivity, calculateHabitStreak } from '../../utils/growthMetrics';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

const CATEGORY_BADGE_CLASS = {
  Coding: 'badge-blue',
  Fitness: 'badge-emerald',
  Career: 'badge-purple',
  Productivity: 'badge-amber',
  Personal: 'badge-rose',
};

export function DashboardView({
  userProfile,
  goals,
  habits,
  skills,
  achievements,
  growthScore,
  onNavigate,
  onToggleHabitToday,
  onLogSkillHours,
  onSelectMentor,
  onOpenNewGoal,
}) {
  const [hoveredDayIndex, setHoveredDayIndex] = useState(null);
  const today = getTodayISO();

  const activeGoals = goals.filter((g) => g.progress < 100);
  const completedGoals = goals.filter((g) => g.progress >= 100);
  const completedTodayCount = habits.filter((h) => h.completedDates.includes(today)).length;
  const topStreak = habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates)),
    0
  );
  const totalSkillHours = skills.reduce((sum, s) => sum + (s.hoursLogged || 0), 0);
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const weeklyActivity = buildWeeklyActivity(habits, skills);
  const activeDay =
    hoveredDayIndex !== null
      ? weeklyActivity[hoveredDayIndex]
      : weeklyActivity[weeklyActivity.length - 1];

  // Pick a contextual mentor spotlight based on the top active goal
  const focusGoal = activeGoals[0] || goals[0];
  const spotlightMentor =
    MENTORS.find(
      (m) => focusGoal && m.specialty.toLowerCase() === focusGoal.category.toLowerCase()
    ) || MENTORS[0];

  // SVG chart dimensions
  const chartWidth = 540;
  const chartHeight = 180;
  const padX = 28;
  const padY = 22;
  const stepX =
    weeklyActivity.length > 1
      ? (chartWidth - padX * 2) / (weeklyActivity.length - 1)
      : 0;

  const points = weeklyActivity.map((day, idx) => {
    const x = padX + idx * stepX;
    const y = chartHeight - padY - (day.score / 100) * (chartHeight - padY * 2);
    return { ...day, x, y };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${chartHeight - padY} L ${points[0].x} ${chartHeight - padY} Z`
      : '';

  return (
    <div className="animate-view" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Hero Overview Card */}
      <GlassCard
        style={{
          background:
            'linear-gradient(135deg, rgba(147, 51, 234, 0.2) 0%, rgba(20, 23, 38, 0.85) 48%, rgba(37, 99, 235, 0.18) 100%)',
          borderColor: 'rgba(168, 85, 247, 0.3)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <div className="badge badge-purple" style={{ marginBottom: '12px' }}>
              <Sparkles size={13} />
              <span>AI Growth Overview • Live Sync</span>
            </div>
            <h1 style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)', marginBottom: '8px' }}>
              {getGreeting()}, <span className="text-gradient">{userProfile.name}</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              You&apos;ve completed{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                {completedTodayCount} of {habits.length}
              </strong>{' '}
              daily habits today and have{' '}
              <strong style={{ color: 'var(--text-primary)' }}>
                {activeGoals.length} active goals
              </strong>{' '}
              in motion. Keep compounding your momentum.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '18px' }}>
              <button type="button" className="btn btn-primary" onClick={onOpenNewGoal}>
                <Plus size={16} />
                <span>Create Goal</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onSelectMentor(spotlightMentor.id)}
              >
                <Bot size={16} />
                <span>Ask {spotlightMentor.name} ({spotlightMentor.specialty})</span>
              </button>
            </div>
          </div>

          <div
            className="glass-subcard"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '16px 20px',
              minWidth: '220px',
            }}
          >
            <ProgressRing
              value={growthScore}
              size={78}
              strokeWidth={7}
              id="hero-growth-ring"
            />
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                OVERALL SCORE
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, marginTop: '2px' }}>
                {growthScore >= 75
                  ? 'Peak Momentum'
                  : growthScore >= 45
                    ? 'Steady Climb'
                    : 'Building Base'}
              </div>
              <div style={{ fontSize: '0.76rem', color: 'var(--blue-electric)', marginTop: '2px' }}>
                Goals + Habits + Skills
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* KPI Row */}
      <div className="kpi-grid">
        <GlassCard interactive>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Active Goals
            </span>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(168, 85, 247, 0.16)',
                color: '#d8b4fe',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Target size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '10px' }}>
            {activeGoals.length}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {completedGoals.length} completed milestones
          </div>
        </GlassCard>

        <GlassCard interactive>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Best Streak
            </span>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(245, 158, 11, 0.16)',
                color: '#fcd34d',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Flame size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '10px' }}>
            {topStreak} <span style={{ fontSize: '1rem', fontWeight: 600 }}>days</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {completedTodayCount}/{habits.length} habits checked today
          </div>
        </GlassCard>

        <GlassCard interactive>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Learning Hours
            </span>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(56, 189, 248, 0.16)',
                color: '#7dd3fc',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <BookOpen size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '10px' }}>
            {totalSkillHours.toFixed(1)}h
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Across {skills.length} skill tracks
          </div>
        </GlassCard>

        <GlassCard interactive>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              Achievements
            </span>
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.16)',
                color: '#6ee7b7',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Award size={17} />
            </div>
          </div>
          <div style={{ fontSize: '1.85rem', fontWeight: 800, marginTop: '10px' }}>
            {unlockedCount}/{achievements.length}
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Badges unlocked by action
          </div>
        </GlassCard>
      </div>

      {/* Main Analytics + Today's Habits */}
      <div className="dashboard-main-grid">
        <GlassCard>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '12px',
              marginBottom: '14px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={18} color="#38bdf8" />
                <h3 style={{ fontSize: '1.05rem' }}>7-Day Growth Momentum</h3>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                Hover any day to inspect habits completed and estimated deep-focus hours
              </p>
            </div>
            {activeDay && (
              <div className="badge badge-blue">
                <span>
                  {activeDay.label}: {activeDay.score} pts • {activeDay.habitsCompleted} habits •{' '}
                  {activeDay.focusHours}h
                </span>
              </div>
            )}
          </div>

          <div style={{ width: '100%', overflowX: 'auto' }}>
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              style={{ width: '100%', minWidth: '340px', height: 'auto', display: 'block' }}
              role="img"
              aria-label="7-day growth momentum chart"
            >
              <defs>
                <linearGradient id="momentumArea" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="momentumStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>

              {[25, 50, 75, 100].map((level) => {
                const y = chartHeight - padY - (level / 100) * (chartHeight - padY * 2);
                return (
                  <line
                    key={level}
                    x1={padX}
                    y1={y}
                    x2={chartWidth - padX}
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {areaPath && <path d={areaPath} fill="url(#momentumArea)" />}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="url(#momentumStroke)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {points.map((pt, idx) => {
                const isSelected =
                  hoveredDayIndex === idx ||
                  (hoveredDayIndex === null && idx === points.length - 1);
                return (
                  <g
                    key={pt.iso}
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredDayIndex(idx)}
                    onMouseLeave={() => setHoveredDayIndex(null)}
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 7 : 5}
                      fill={isSelected ? '#38bdf8' : '#a855f7'}
                      stroke="#0a0c14"
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={chartHeight - 4}
                      textAnchor="middle"
                      fill={isSelected ? '#f5f7ff' : '#687291'}
                      fontSize="11"
                      fontWeight={isSelected ? '700' : '500'}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </GlassCard>

        {/* Daily Habits Quick-Check */}
        <GlassCard>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>Today&apos;s Habits</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Click to check off and update streaks
              </p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('progress')}
            >
              <span>All</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {habits.map((habit) => {
              const doneToday = habit.completedDates.includes(today);
              const streak = calculateHabitStreak(habit.completedDates);
              return (
                <button
                  key={habit.id}
                  type="button"
                  className="glass-subcard"
                  onClick={() => onToggleHabitToday(habit.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: 'inherit',
                    borderColor: doneToday ? 'rgba(16, 185, 129, 0.35)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    {doneToday ? (
                      <CheckCircle2 size={20} color="#10b981" style={{ flexShrink: 0 }} />
                    ) : (
                      <Circle size={20} color="#687291" style={{ flexShrink: 0 }} />
                    )}
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: '0.88rem',
                          textDecoration: doneToday ? 'line-through' : 'none',
                          color: doneToday ? 'var(--text-secondary)' : 'var(--text-primary)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {habit.title}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {habit.category}
                      </div>
                    </div>
                  </div>
                  <span className="badge badge-amber" style={{ flexShrink: 0 }}>
                    {streak}d
                  </span>
                </button>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Bottom Row: Active Goals + Learning & AI Spotlight */}
      <div className="dashboard-bottom-grid">
        <GlassCard>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            <div>
              <h3 style={{ fontSize: '1.05rem' }}>Active Goals</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Your highest-priority targets right now
              </p>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onNavigate('goals')}
            >
              <span>Manage</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activeGoals.slice(0, 3).map((goal) => (
              <div key={goal.id} className="glass-subcard">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '8px',
                  }}
                >
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{goal.title}</div>
                  <span
                    className={`badge ${CATEGORY_BADGE_CLASS[goal.category] || 'badge-purple'}`}
                  >
                    {goal.category}
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${goal.progress}%` }} />
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, minWidth: '38px' }}>
                    {goal.progress}%
                  </span>
                </div>
              </div>
            ))}
            {activeGoals.length === 0 && (
              <div className="glass-subcard" style={{ textAlign: 'center', padding: '24px' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  All current goals are completed! Create a new target to keep growing.
                </p>
              </div>
            )}
          </div>
        </GlassCard>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* AI Mentor Spotlight */}
          <GlassCard
            style={{
              background:
                'linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(147, 51, 234, 0.15))',
              borderColor: 'rgba(56, 189, 248, 0.25)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <div>
                <div className="badge badge-blue" style={{ marginBottom: '8px' }}>
                  <Bot size={12} />
                  <span>AI Mentor Spotlight</span>
                </div>
                <h3 style={{ fontSize: '1.05rem' }}>
                  {spotlightMentor.name} — {spotlightMentor.role}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                  {focusGoal
                    ? `Recommended focus: Break "${focusGoal.title}" (${focusGoal.progress}%) into your next 45-minute sprint.`
                    : spotlightMentor.tagline}
                </p>
              </div>
            </div>
            <div style={{ marginTop: '14px' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onSelectMentor(spotlightMentor.id)}
              >
                <span>Start Coaching Session</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </GlassCard>

          {/* Learning Snapshot */}
          <GlassCard>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <h3 style={{ fontSize: '1.02rem' }}>Skill Tracks</h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onNavigate('learning')}
              >
                <span>Learning Hub</span>
                <ArrowUpRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {skills.slice(0, 2).map((skill) => {
                const pct = Math.min(
                  100,
                  Math.round((skill.hoursLogged / Math.max(1, skill.targetHours)) * 100)
                );
                return (
                  <div
                    key={skill.id}
                    className="glass-subcard"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                      <ProgressRing
                        value={pct}
                        size={46}
                        strokeWidth={5}
                        id={`dash-skill-${skill.id}`}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontWeight: 600,
                            fontSize: '0.86rem',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {skill.name}
                        </div>
                        <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          {skill.hoursLogged}h / {skill.targetHours}h • {skill.level}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onLogSkillHours(skill.id, 0.5)}
                      title="Log 30 minutes of study"
                    >
                      <Clock size={13} />
                      <span>+30m</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
