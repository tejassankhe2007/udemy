import { NAV_ITEMS } from '../../data/navigation';

export function MobileBottomNav({ activeTab, onSelectTab }) {
  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            style={{
              background: 'transparent',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '3px',
              padding: '4px 6px',
              cursor: 'pointer',
              color: isActive ? 'var(--blue-electric)' : 'var(--text-muted)',
              fontSize: '0.66rem',
              fontWeight: isActive ? 600 : 500,
            }}
          >
            <Icon size={18} />
            <span>{item.label.split(' ')[0]}</span>
          </button>
        );
      })}
    </nav>
  );
}
