import { useState } from 'react';
import {
  User,
  Sliders,
  Download,
  RotateCcw,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';

export function ProfileView({
  userProfile,
  onUpdateProfile,
  onResetAllData,
  statsSummary,
  exportPayload,
}) {
  const [form, setForm] = useState({
    name: userProfile.name || '',
    role: userProfile.role || '',
    bio: userProfile.bio || '',
    dailyFocusTarget: userProfile.dailyFocusTarget || 3,
    weeklyHabitTarget: userProfile.weeklyHabitTarget || 85,
  });
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const initials = (form.name || 'Alex Mercer')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile((prev) => ({
      ...prev,
      name: form.name.trim() || prev.name,
      role: form.role.trim() || prev.role,
      bio: form.bio.trim(),
      dailyFocusTarget: Math.max(1, Number(form.dailyFocusTarget) || 3),
      weeklyHabitTarget: Math.min(100, Math.max(10, Number(form.weeklyHabitTarget) || 85)),
    }));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2200);
  };

  const togglePreference = (key) => {
    onUpdateProfile((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        [key]: !prev.preferences?.[key],
      },
    }));
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'growthos-backup.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    onResetAllData();
    setConfirmReset(false);
  };

  const prefs = userProfile.preferences || {};

  return (
    <div className="animate-view" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Profile Identity & Targets */}
      <div className="dashboard-main-grid">
        <GlassCard>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
            <div
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '18px',
                background: 'var(--gradient-brand)',
                display: 'grid',
                placeItems: 'center',
                fontSize: '1.3rem',
                fontWeight: 800,
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              {initials}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h2 style={{ fontSize: '1.25rem' }}>{userProfile.name}</h2>
                <span className="badge badge-purple">Pro Builder</span>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                {userProfile.role}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSaveProfile}
            style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
          >
            <div className="cards-grid-2">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Display Name
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Role / Headline
                </label>
                <input
                  type="text"
                  className="input-field"
                  value={form.role}
                  onChange={(e) => setForm((prev) => ({ ...prev, role: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                Personal Growth Mission
              </label>
              <textarea
                className="textarea-field"
                value={form.bio}
                onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              />
            </div>

            <div className="cards-grid-2">
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Daily Focus Target (hrs)
                </label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  className="input-field"
                  value={form.dailyFocusTarget}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, dailyFocusTarget: Number(e.target.value) }))
                  }
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Weekly Habit Target (%)
                </label>
                <input
                  type="number"
                  min="10"
                  max="100"
                  className="input-field"
                  value={form.weeklyHabitTarget}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, weeklyHabitTarget: Number(e.target.value) }))
                  }
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
              <button type="submit" className="btn btn-primary">
                <User size={16} />
                <span>Save Profile</span>
              </button>
              {savedNotice && (
                <span className="badge badge-emerald">
                  <Check size={13} />
                  <span>Saved to localStorage</span>
                </span>
              )}
            </div>
          </form>
        </GlassCard>

        {/* Preferences & Data Control */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <Sliders size={18} color="#a855f7" />
              <h3 style={{ fontSize: '1.05rem' }}>Experience Settings</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                {
                  key: 'animations',
                  title: 'Smooth UI Animations',
                  desc: 'Enable transitions and view entrance motion',
                },
                {
                  key: 'dailyReminders',
                  title: 'Daily Habit Prompts',
                  desc: 'Highlight unchecked habits on the Dashboard',
                },
                {
                  key: 'mentorProactiveTips',
                  title: 'AI Mentor Spotlight',
                  desc: 'Show contextual coaching recommendations',
                },
              ].map((item) => {
                const enabled = prefs[item.key] !== false;
                return (
                  <div
                    key={item.key}
                    className="glass-subcard"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{item.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                        {item.desc}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${enabled ? 'btn-primary' : 'btn-ghost'}`}
                      onClick={() => togglePreference(item.key)}
                    >
                      {enabled ? 'On' : 'Off'}
                    </button>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          <GlassCard>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <ShieldCheck size={18} color="#38bdf8" />
              <h3 style={{ fontSize: '1.05rem' }}>Local Storage & Backup</h3>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              All data is stored privately in your browser: {statsSummary.goalsCount} goals,{' '}
              {statsSummary.skillsCount} skills, {statsSummary.habitsCount} habits, and{' '}
              {statsSummary.messagesCount} mentor messages.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleExportJSON}>
                <Download size={15} />
                <span>Export Backup JSON</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={15} />
                  <span>Reset Demo Data</span>
                </button>
              ) : (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <button type="button" className="btn btn-danger btn-sm" onClick={handleReset}>
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
