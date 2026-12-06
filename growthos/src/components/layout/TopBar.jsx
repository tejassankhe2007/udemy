import { Menu, Plus, Bot, Flame } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';

export function TopBar({
  activeTab,
  topStreak,
  onOpenMobileMenu,
  onQuickNewGoal,
  onOpenMentors,
}) {
  const current = NAV_ITEMS.find((item) => item.id === activeTab) || NAV_ITEMS[0];

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          className="icon-btn mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
        >
          <Menu size={18} />
        </button>
        <div>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 700 }}>{current.label}</h2>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            Personal AI Operating System
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          className="badge badge-amber"
          title="Best active daily streak"
          style={{ padding: '6px 12px', fontSize: '0.78rem' }}
        >
          <Flame size={14} />
          <span>{topStreak}d Streak</span>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onOpenMentors}
          style={{ display: 'inline-flex' }}
        >
          <Bot size={15} />
          <span>AI Coach</span>
        </button>

        <button type="button" className="btn btn-primary btn-sm" onClick={onQuickNewGoal}>
          <Plus size={15} />
          <span>New Goal</span>
        </button>
      </div>
    </header>
  );
}
