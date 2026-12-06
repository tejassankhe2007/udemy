import { Sparkles, X } from 'lucide-react';
import { NAV_ITEMS } from '../../data/navigation';

export function Sidebar({
  activeTab,
  onSelectTab,
  growthScore,
  userProfile,
  mobileOpen,
  onCloseMobile,
}) {
  const initials = (userProfile?.name || 'Alex Mercer')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <>
      <div
        className={`sidebar-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div>
          <div className="brand-row" style={{ justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div className="brand-logo">
                <Sparkles size={20} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '1.08rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Growth<span className="text-gradient">OS</span>
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  AI Growth Engine
                </div>
              </div>
            </div>
            {mobileOpen && (
              <button
                type="button"
                className="icon-btn"
                onClick={onCloseMobile}
                aria-label="Close navigation"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <nav className="nav-list">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    onSelectTab(item.id);
                    onCloseMobile();
                  }}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div
            className="glass-subcard"
            style={{
              background:
                'linear-gradient(135deg, rgba(147, 51, 234, 0.14), rgba(37, 99, 235, 0.14))',
              borderColor: 'rgba(168, 85, 247, 0.28)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px',
              }}
            >
              <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Growth Index
              </span>
              <span className="badge badge-purple">{growthScore}/100</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${growthScore}%` }} />
            </div>
            <p style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              Synced locally in real time
            </p>
          </div>

          <button
            type="button"
            className="glass-subcard"
            onClick={() => {
              onSelectTab('profile');
              onCloseMobile();
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textAlign: 'left',
              cursor: 'pointer',
              width: '100%',
              color: 'inherit',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '11px',
                background: 'var(--gradient-brand)',
                display: 'grid',
                placeItems: 'center',
                fontWeight: 700,
                fontSize: '0.82rem',
                flexShrink: 0,
              }}
            >
              {initials}
            </div>
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.86rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {userProfile?.name || 'Alex Mercer'}
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {userProfile?.role || 'Growth Builder'}
              </div>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
