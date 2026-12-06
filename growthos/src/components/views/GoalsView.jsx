import { useState } from 'react';
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  Circle,
  Calendar,
  X,
  Target,
} from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { getPastDateISO, getTodayISO } from '../../data/initialData';

const CATEGORIES = ['All', 'Coding', 'Fitness', 'Career', 'Productivity', 'Personal'];
const PRIORITY_BADGE = {
  High: 'badge-rose',
  Medium: 'badge-amber',
  Low: 'badge-blue',
};

const EMPTY_FORM = {
  title: '',
  description: '',
  category: 'Coding',
  priority: 'High',
  dueDate: getPastDateISO(-14),
  progress: 0,
  milestones: [],
};

export function GoalsView({
  goals,
  onSaveGoal,
  onDeleteGoal,
  onToggleMilestone,
  onUpdateGoalProgress,
  createModalOpen,
  onOpenCreateModal,
  onCloseCreateModal,
}) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [editingGoalId, setEditingGoalId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [newMilestoneText, setNewMilestoneText] = useState('');

  const modalOpen = createModalOpen || editingGoalId !== null;

  const openCreateModal = () => {
    setEditingGoalId(null);
    setForm({ ...EMPTY_FORM, dueDate: getPastDateISO(-14) });
    setNewMilestoneText('');
    onOpenCreateModal();
  };

  const openEditModal = (goal) => {
    onCloseCreateModal();
    setEditingGoalId(goal.id);
    setForm({
      title: goal.title,
      description: goal.description || '',
      category: goal.category,
      priority: goal.priority,
      dueDate: goal.dueDate || getPastDateISO(-14),
      progress: goal.progress || 0,
      milestones: goal.milestones ? [...goal.milestones] : [],
    });
    setNewMilestoneText('');
  };

  const closeModal = () => {
    setEditingGoalId(null);
    setForm({ ...EMPTY_FORM, dueDate: getPastDateISO(-14) });
    setNewMilestoneText('');
    onCloseCreateModal();
  };

  const addDraftMilestone = () => {
    const text = newMilestoneText.trim();
    if (!text) return;
    setForm((prev) => ({
      ...prev,
      milestones: [...prev.milestones, { id: `ms-${Date.now()}`, text, done: false }],
    }));
    setNewMilestoneText('');
  };

  const removeDraftMilestone = (id) => {
    setForm((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((m) => m.id !== id),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    const computedProgress =
      form.milestones.length > 0
        ? Math.round(
            (form.milestones.filter((m) => m.done).length / form.milestones.length) * 100
          )
        : Number(form.progress);

    onSaveGoal({
      id: editingGoalId || `goal-${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      priority: form.priority,
      dueDate: form.dueDate,
      progress: computedProgress,
      milestones: form.milestones,
      createdAt: editingGoalId
        ? goals.find((g) => g.id === editingGoalId)?.createdAt || getTodayISO()
        : getTodayISO(),
    });
    closeModal();
  };

  const filteredGoals = goals.filter((goal) => {
    const matchesSearch =
      goal.title.toLowerCase().includes(search.toLowerCase()) ||
      (goal.description || '').toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || goal.category === categoryFilter;
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Completed' ? goal.progress >= 100 : goal.progress < 100);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const completedCount = goals.filter((g) => g.progress >= 100).length;
  const avgProgress =
    goals.length > 0
      ? Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length)
      : 0;

  return (
    <div className="animate-view" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header Summary + Controls */}
      <GlassCard>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            <h2 style={{ fontSize: '1.3rem' }}>Personal Goals & Milestones</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>
              {goals.length} total • {completedCount} completed • {avgProgress}% average progress
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={openCreateModal}>
            <Plus size={16} />
            <span>New Goal</span>
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            marginTop: '18px',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ position: 'relative', flex: '1 1 240px', maxWidth: '340px' }}>
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              className="input-field"
              style={{ paddingLeft: '36px' }}
              placeholder="Search goals..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map((cat) => (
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

          <select
            className="select-field"
            style={{ width: 'auto', minWidth: '130px' }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter goals by status"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </GlassCard>

      {/* Goals Grid */}
      {filteredGoals.length === 0 ? (
        <GlassCard style={{ textAlign: 'center', padding: '42px 24px' }}>
          <Target size={32} color="#a855f7" style={{ marginBottom: '10px' }} />
          <h3 style={{ fontSize: '1.1rem' }}>No matching goals found</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '6px' }}>
            Try adjusting your filters or create a new personal growth goal.
          </p>
        </GlassCard>
      ) : (
        <div className="cards-grid-2">
          {filteredGoals.map((goal) => (
            <GlassCard
              key={goal.id}
              interactive
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}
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
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    <span className="badge badge-purple">{goal.category}</span>
                    <span className={`badge ${PRIORITY_BADGE[goal.priority] || 'badge-blue'}`}>
                      {goal.priority}
                    </span>
                    {goal.progress >= 100 && <span className="badge badge-emerald">Completed</span>}
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => openEditModal(goal)}
                      aria-label={`Edit ${goal.title}`}
                    >
                      <Edit3 size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => onDeleteGoal(goal.id)}
                      aria-label={`Delete ${goal.title}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.08rem', marginTop: '12px' }}>{goal.title}</h3>
                {goal.description && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '6px' }}>
                    {goal.description}
                  </p>
                )}

                {goal.milestones && goal.milestones.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '14px' }}>
                    {goal.milestones.map((ms) => (
                      <button
                        key={ms.id}
                        type="button"
                        onClick={() => onToggleMilestone(goal.id, ms.id)}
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
                        {ms.done ? (
                          <CheckCircle2 size={16} color="#10b981" style={{ flexShrink: 0 }} />
                        ) : (
                          <Circle size={16} color="#687291" style={{ flexShrink: 0 }} />
                        )}
                        <span
                          style={{
                            fontSize: '0.82rem',
                            textDecoration: ms.done ? 'line-through' : 'none',
                            color: ms.done ? 'var(--text-muted)' : 'var(--text-primary)',
                          }}
                        >
                          {ms.text}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px',
                    fontSize: '0.8rem',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={13} />
                    Target: {goal.dueDate || 'Ongoing'}
                  </span>
                  <span style={{ fontWeight: 700 }}>{goal.progress}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${goal.progress}%` }} />
                </div>

                {(!goal.milestones || goal.milestones.length === 0) && goal.progress < 100 && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onUpdateGoalProgress(goal.id, Math.min(100, goal.progress + 10))}
                    >
                      +10% Progress
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onUpdateGoalProgress(goal.id, 100)}
                    >
                      Mark Complete
                    </button>
                  </div>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Create / Edit Goal Modal */}
      {modalOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Goal Editor">
          <div className="modal-content">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '18px',
              }}
            >
              <h3 style={{ fontSize: '1.15rem' }}>
                {editingGoalId ? 'Edit Goal' : 'Create New Goal'}
              </h3>
              <button
                type="button"
                className="icon-btn"
                onClick={closeModal}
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
                  Goal Title *
                </label>
                <input
                  type="text"
                  className="input-field"
                  required
                  placeholder="e.g., Build and launch TypeScript API"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Description
                </label>
                <textarea
                  className="textarea-field"
                  placeholder="Why this matters and how you will measure success..."
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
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
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    Priority
                  </label>
                  <select
                    className="select-field"
                    value={form.priority}
                    onChange={(e) => setForm((prev) => ({ ...prev, priority: e.target.value }))}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Target Date
                </label>
                <input
                  type="date"
                  className="input-field"
                  value={form.dueDate}
                  onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                  Milestones (auto-calculates progress)
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Add a milestone step..."
                    value={newMilestoneText}
                    onChange={(e) => setNewMilestoneText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addDraftMilestone();
                      }
                    }}
                  />
                  <button type="button" className="btn btn-ghost" onClick={addDraftMilestone}>
                    Add
                  </button>
                </div>

                {form.milestones.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
                    {form.milestones.map((ms) => (
                      <div
                        key={ms.id}
                        className="glass-subcard"
                        style={{
                          padding: '8px 12px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ fontSize: '0.82rem' }}>{ms.text}</span>
                        <button
                          type="button"
                          className="icon-btn"
                          style={{ width: '28px', height: '28px' }}
                          onClick={() => removeDraftMilestone(ms.id)}
                          aria-label="Remove milestone"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {form.milestones.length === 0 && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '5px' }}>
                    Progress: {form.progress}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={form.progress}
                    onChange={(e) => setForm((prev) => ({ ...prev, progress: Number(e.target.value) }))}
                    style={{ width: '100%' }}
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                <button type="button" className="btn btn-ghost" onClick={closeModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingGoalId ? 'Save Changes' : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
