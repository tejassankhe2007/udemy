import { useState } from 'react';
import {
  Flame,
  Plus,
  Check,
  Trash2,
  Award,
  Lock,
  Sparkles,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { getPastDateISO, getTodayISO } from '../../data/initialData';
import { calculateHabitStreak } from '../../utils/growthMetrics';

const HABIT_CATEGORIES = ['Productivity', 'Coding', 'Fitness', 'Personal', 'Career'];

export function ProgressView({
  habits,
  achievements,
  onToggleHabitDate,
  onAddHabit,
  onDeleteHabit,
}) {
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Productivity');
  const [newTargetDays, setNewTargetDays] = useState(5);

  const today = getTodayISO();
  const last7Days = Array.from({ length: 7 }, (_, idx) => {
    const iso = getPastDateISO(6 - idx);
    const dateObj = new Date(`${iso}T12:00:00`);
    return {
      iso,
      short: new Intl.DateTimeFormat('en-US', { weekday: 'narrow' }).format(dateObj),
      isToday: iso === today,
    };
  });

  const handleCreateHabit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddHabit({
      id: `habit-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      targetDaysPerWeek: Number(newTargetDays) || 5,
      completedDates: [],
    });
    setNewTitle('');
  };

  const completedToday = habits.filter((h) => h.completedDates.includes(today)).length;
  const bestStreak = habits.reduce(
    (max, h) => Math.max(max, calculateHabitStreak(h.completedDates)),
    0
  );
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="animate-view" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      {/* Top Banner + Add Habit */}
      <GlassCard>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '18px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Flame size={22} color="#f59e0b" />
              <h2 style={{ fontSize: '1.3rem' }}>Progress Tracker & Streaks</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
              {completedToday}/{habits.length} habits completed today • Best active streak:{' '}
              {bestStreak} days • {unlockedCount}/{achievements.length} badges unlocked
            </p>
          </div>
        </div>

        <form
          onSubmit={handleCreateHabit}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}
        >
          <input
            type="text"
            className="input-field"
            style={{ flex: '1 1 240px' }}
            placeholder="Add a daily habit (e.g., Read 20 pages of technical docs)..."
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <select
            className="select-field"
            style={{ width: 'auto', minWidth: '140px' }}
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            aria-label="Habit category"
          >
            {HABIT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <select
            className="select-field"
            style={{ width: 'auto', minWidth: '120px' }}
            value={newTargetDays}
            onChange={(e) => setNewTargetDays(Number(e.target.value))}
            aria-label="Weekly target days"
          >
            {[3, 4, 5, 6, 7].map((days) => (
              <option key={days} value={days}>
                {days} days/wk
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn-primary">
            <Plus size={16} />
            <span>Add Habit</span>
          </button>
        </form>
      </GlassCard>

      {/* Habits 7-Day Matrix */}
      <div className="cards-grid-2">
        {habits.map((habit) => {
          const streak = calculateHabitStreak(habit.completedDates);
          const weeklyCount = last7Days.filter((d) => habit.completedDates.includes(d.iso)).length;
          const doneToday = habit.completedDates.includes(today);

          return (
            <GlassCard key={habit.id} interactive>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <span className="badge badge-purple">{habit.category}</span>
                    <span className="badge badge-amber">
                      <Flame size={12} />
                      <span>{streak}d streak</span>
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.03rem' }}>{habit.title}</h3>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                    {weeklyCount}/{habit.targetDaysPerWeek} days this week
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className={`btn btn-sm ${doneToday ? 'btn-primary' : 'btn-ghost'}`}
                    onClick={() => onToggleHabitDate(habit.id, today)}
                  >
                    <Check size={14} />
                    <span>{doneToday ? 'Done' : 'Check Today'}</span>
                  </button>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onDeleteHabit(habit.id)}
                    aria-label={`Delete ${habit.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {/* 7-Day Check Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
                  gap: '8px',
                }}
              >
                {last7Days.map((day) => {
                  const checked = habit.completedDates.includes(day.iso);
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => onToggleHabitDate(habit.id, day.iso)}
                      title={`${day.iso} — click to toggle`}
                      style={{
                        padding: '8px 4px',
                        borderRadius: '10px',
                        border: checked
                          ? '1px solid rgba(56, 189, 248, 0.5)'
                          : day.isToday
                            ? '1px dashed rgba(168, 85, 247, 0.5)'
                            : '1px solid rgba(255, 255, 255, 0.08)',
                        background: checked
                          ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.32), rgba(37, 99, 235, 0.32))'
                          : 'rgba(255, 255, 255, 0.03)',
                        color: checked ? '#ffffff' : 'var(--text-muted)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        fontSize: '0.72rem',
                        fontWeight: 600,
                      }}
                    >
                      <span>{day.short}</span>
                      {checked ? <Check size={13} /> : <span style={{ opacity: 0.4 }}>•</span>}
                    </button>
                  );
                })}
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Achievements */}
      <GlassCard>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
          <Award size={20} color="#a855f7" />
          <div>
            <h3 style={{ fontSize: '1.08rem' }}>Growth Achievements</h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Automatically unlocked as you build streaks, finish goals, and log study sessions
            </p>
          </div>
        </div>

        <div className="cards-grid-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="glass-subcard"
              style={{
                borderColor: ach.unlocked ? 'rgba(168, 85, 247, 0.42)' : undefined,
                background: ach.unlocked
                  ? 'linear-gradient(135deg, rgba(147, 51, 234, 0.14), rgba(37, 99, 235, 0.12))'
                  : undefined,
                opacity: ach.unlocked ? 1 : 0.72,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px',
                }}
              >
                <div
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '10px',
                    display: 'grid',
                    placeItems: 'center',
                    background: ach.unlocked
                      ? 'var(--gradient-brand)'
                      : 'rgba(255, 255, 255, 0.06)',
                    color: '#fff',
                  }}
                >
                  {ach.unlocked ? <Sparkles size={16} /> : <Lock size={15} />}
                </div>
                <span className={`badge ${ach.unlocked ? 'badge-emerald' : 'badge-blue'}`}>
                  {ach.unlocked ? 'Unlocked' : ach.progressLabel}
                </span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{ach.title}</div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {ach.description}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
