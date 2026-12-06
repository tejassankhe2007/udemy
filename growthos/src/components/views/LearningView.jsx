import { useState } from 'react';
import {
  BookOpen,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  Trash2,
  X,
  GraduationCap,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { ProgressRing } from '../ui/ProgressRing';
import { getTodayISO } from '../../data/initialData';

const SKILL_CATEGORIES = ['All', 'Coding', 'Productivity', 'Career', 'Fitness', 'Personal'];

const EMPTY_SKILL = {
  name: '',
  category: 'Coding',
  level: 'Beginner',
  targetHours: 15,
  modules: [],
};

export function LearningView({
  skills,
  onAddSkill,
  onDeleteSkill,
  onLogSkillHours,
  onToggleSkillModule,
}) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_SKILL);
  const [moduleDraft, setModuleDraft] = useState('');

  const totalHours = skills.reduce((sum, s) => sum + (s.hoursLogged || 0), 0);
  const totalModules = skills.reduce((sum, s) => sum + (s.modules?.length || 0), 0);
  const doneModules = skills.reduce(
    (sum, s) => sum + (s.modules?.filter((m) => m.done).length || 0),
    0
  );

  const filteredSkills = skills.filter(
    (s) => categoryFilter === 'All' || s.category === categoryFilter
  );

  const addDraftModule = () => {
    const title = moduleDraft.trim();
    if (!title) return;
    setForm((prev) => ({
      ...prev,
      modules: [...prev.modules, { id: `sm-${Date.now()}`, title, done: false }],
    }));
    setModuleDraft('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    onAddSkill({
      id: `skill-${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      level: form.level,
      hoursLogged: 0,
      targetHours: Math.max(1, Number(form.targetHours) || 10),
      lastPracticed: getTodayISO(),
      modules: form.modules,
    });
    setForm(EMPTY_SKILL);
    setModuleDraft('');
    setModalOpen(false);
  };

  return (
    <div className="animate-view" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header Summary */}
      <GlassCard>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GraduationCap size={22} color="#38bdf8" />
              <h2 style={{ fontSize: '1.3rem' }}>Learning Hub</h2>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
              {skills.length} active tracks • {totalHours.toFixed(1)} total study hours •{' '}
              {doneModules}/{totalModules} modules completed
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => setModalOpen(true)}>
            <Plus size={16} />
            <span>Add Skill Track</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`btn btn-sm ${categoryFilter === cat ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Skill Cards */}
      {filteredSkills.length === 0 ? (
        <GlassCard style={{ textAlign: 'center', padding: '42px 24px' }}>
          <BookOpen size={32} color="#38bdf8" style={{ marginBottom: '10px' }} />
          <h3 style={{ fontSize: '1.08rem' }}>No skill tracks in this category yet</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '6px' }}>
            Create a new learning track to log study hours and module milestones.
          </p>
        </GlassCard>
      ) : (
        <div className="cards-grid-2">
          {filteredSkills.map((skill) => {
            const pct = Math.min(
              100,
              Math.round((skill.hoursLogged / Math.max(1, skill.targetHours)) * 100)
            );
            return (
              <GlassCard
                key={skill.id}
                interactive
                style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <ProgressRing
                        value={pct}
                        size={60}
                        strokeWidth={5.5}
                        id={`learn-ring-${skill.id}`}
                      />
                      <div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '4px' }}>
                          <span className="badge badge-blue">{skill.category}</span>
                          <span className="badge badge-purple">{skill.level}</span>
                        </div>
                        <h3 style={{ fontSize: '1.04rem' }}>{skill.name}</h3>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {skill.hoursLogged}h / {skill.targetHours}h logged • Last practiced{' '}
                          {skill.lastPracticed}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onDeleteSkill(skill.id)}
                      aria-label={`Delete ${skill.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {/* Modules Checklist */}
                  {skill.modules && skill.modules.length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '14px' }}>
                      {skill.modules.map((mod) => (
                        <button
                          key={mod.id}
                          type="button"
                          onClick={() => onToggleSkillModule(skill.id, mod.id)}
                          className="glass-subcard"
                          style={{
                            padding: '9px 12px',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '9px',
                            width: '100%',
                            textAlign: 'left',
                            cursor: 'pointer',
                            color: 'inherit',
                          }}
                        >
                          {mod.done ? (
                            <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                          ) : (
                            <Circle size={16} color="#687291" style={{ flexShrink: 0 }} />
                          )}
                          <span
                            style={{
                              fontSize: '0.82rem',
                              textDecoration: mod.done ? 'line-through' : 'none',
                              color: mod.done ? 'var(--text-muted)' : 'var(--text-primary)',
                            }}
                          >
                            {mod.title}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Study Hour Controls */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onLogSkillHours(skill.id, 0.5)}
                  >
                    <Clock size={14} />
                    <span>Log +30m</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onLogSkillHours(skill.id, 1)}
                  >
                    <Plus size={14} />
                    <span>Log +1h Focus</span>
                  </button>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}

      {/* Add Skill Modal */}
      {modalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Add Skill Track">
          <div className="modal-content">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '18px',
              }}
            >
              <h3 style={{ fontSize: '1.15rem' }}>Add Learning Track</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Skill Name *
                </label>
                <input
                  type="text"
                  className="input-field"
                  required
                  placeholder="e.g., TypeScript & GraphQL APIs"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div className="cards-grid-2">
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    Category
                  </label>
                  <select
                    className="select-field"
                    value={form.category}
                    onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                  >
                    {SKILL_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    Current Level
                  </label>
                  <select
                    className="select-field"
                    value={form.level}
                    onChange={(e) => setForm((prev) => ({ ...prev, level: e.target.value }))}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Target Study Hours
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  className="input-field"
                  value={form.targetHours}
                  onChange={(e) => setForm((prev) => ({ ...prev, targetHours: e.target.value }))}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Curriculum Modules
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Add a module topic..."
                    value={moduleDraft}
                    onChange={(e) => setModuleDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addDraftModule();
                      }
                    }}
                  />
                  <button type="button" className="btn btn-ghost" onClick={addDraftModule}>
                    Add
                  </button>
                </div>
                {form.modules.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
                    {form.modules.map((m) => (
                      <div
                        key={m.id}
                        className="glass-subcard"
                        style={{
                          padding: '8px 12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ fontSize: '0.82rem' }}>{m.title}</span>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: '28px', height: '28px' }}
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              modules: prev.modules.filter((item) => item.id !== m.id),
                            }))
                          }
                          aria-label="Remove module"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Skill Track
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
