import { Icon, Avatar } from './UI'
import { MEMBERS } from '../data/constants'

const ME = MEMBERS[0]

const NAV_ITEMS = [
  { id: 'dashboard', icon: 'dashboard',       label: 'Dashboard' },
  { id: 'projects',  icon: 'folder',          label: 'Projects'  },
  { id: 'tasks',     icon: 'task_alt',        label: 'Tasks'     },
  { id: 'team',      icon: 'group',           label: 'Team'      },
  { id: 'calendar',  icon: 'calendar_month',  label: 'Calendar'  },
]

export default function NavRail({ activeView, onNavigate }) {
  return (
    <aside
      style={{
        width: 80,
        background: '#fffbfe',
        borderRight: '1px solid var(--md-outline)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '16px 0',
        position: 'fixed',
        top: 0, left: 0,
        height: '100vh',
        zIndex: 50,
      }}
    >
      {/* Logo */}
      <div
        style={{
          width: 48, height: 48,
          borderRadius: 16,
          background: 'var(--md-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginBottom: 20,
          boxShadow: '0 2px 10px rgba(103,80,164,0.35)',
          cursor: 'pointer',
        }}
        onClick={() => onNavigate('dashboard')}
      >
        <Icon name="rocket_launch" size={24} color="#fff" fill />
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map(item => {
        const isActive = activeView === item.id
        return (
          <div
            key={item.id}
            className={`nav-rail-item${isActive ? ' active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <div className="nav-rail-indicator">
              <Icon
                name={item.icon}
                size={22}
                color={isActive ? 'var(--md-primary)' : 'var(--md-on-surface-variant)'}
                fill={isActive}
              />
            </div>
            <span
              style={{
                fontSize: 11,
                fontWeight: isActive ? 700 : 400,
                color: isActive ? 'var(--md-primary)' : 'var(--md-on-surface-variant)',
              }}
            >
              {item.label}
            </span>
          </div>
        )
      })}

      <div style={{ flex: 1 }} />

      {/* Settings */}
      <div
        className={`nav-rail-item${activeView === 'settings' ? ' active' : ''}`}
        style={{ marginBottom: 8 }}
        onClick={() => onNavigate('settings')}
      >
        <div className="nav-rail-indicator">
          <Icon
            name="settings"
            size={22}
            color={activeView === 'settings' ? 'var(--md-primary)' : 'var(--md-on-surface-variant)'}
            fill={activeView === 'settings'}
          />
        </div>
        <span style={{ fontSize: 11, color: activeView === 'settings' ? 'var(--md-primary)' : 'var(--md-on-surface-variant)', fontWeight: activeView === 'settings' ? 700 : 400 }}>
          Settings
        </span>
      </div>

      {/* Profile avatar */}
      <div
        onClick={() => onNavigate('profile')}
        style={{
          cursor: 'pointer', marginBottom: 8, position: 'relative',
          border: activeView === 'profile' ? '2px solid var(--md-primary)' : '2px solid transparent',
          borderRadius: '50%', transition: 'border-color 0.2s',
        }}
      >
        <Avatar memberId={ME.id} size={40} />
      </div>
    </aside>
  )
}
