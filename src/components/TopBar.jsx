import { Icon } from './UI'

const VIEW_TITLES = {
  dashboard: 'Dashboard',
  projects:  'Projects',
  tasks:     'All Tasks',
  team:      'Team',
  calendar:  'Upcoming Deadlines',
  profile:   'My Profile',
  settings:  'Settings',
}

export default function TopBar({
  view,
  selectedProject,
  searchQuery,
  onSearchChange,
  unreadCount,
  onNotifClick,
  onNewTask,
  onNewProject,
}) {
  const title    = selectedProject ? selectedProject.name : VIEW_TITLES[view] || ''
  const subtitle = selectedProject ? selectedProject.description : null
  const showSearch = !['profile', 'settings'].includes(view)

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: 'rgba(255,251,254,0.95)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid var(--md-outline)',
        padding: '14px 28px',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      {/* Title */}
      <div style={{ flex: 1 }}>
        <h1
          style={{
            fontSize: 22,
            fontWeight: 700,
            fontFamily: "'Google Sans Display', sans-serif",
            color: 'var(--md-on-surface)',
            lineHeight: 1.2,
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p style={{ fontSize: 12, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>
            {subtitle}
          </p>
        )}
      </div>

      {/* Search */}
      {showSearch && (
        <div style={{ position: 'relative' }}>
          <Icon
            name="search"
            size={18}
            color="var(--md-on-surface-variant)"
            style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="md-input"
            type="text"
            placeholder="Search tasks…"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            style={{ paddingLeft: 38, width: 220, borderRadius: 24, height: 40, fontSize: 13 }}
          />
        </div>
      )}

      {/* Add Project button (projects view only) */}
      {view === 'projects' && !selectedProject && (
        <button className="btn btn-tonal" onClick={onNewProject} style={{ fontSize: 13, padding: '9px 18px' }}>
          <Icon name="create_new_folder" size={18} color="var(--md-primary)" />
          New Project
        </button>
      )}

      {/* New Task button (not on profile/settings) */}
      {!['profile', 'settings'].includes(view) && (
        <button className="btn btn-filled" onClick={onNewTask} style={{ fontSize: 13, padding: '9px 20px' }}>
          <Icon name="add" size={18} color="#fff" />
          New Task
        </button>
      )}

      {/* Notifications */}
      <button
        className="btn btn-icon"
        onClick={onNotifClick}
        style={{ position: 'relative', padding: 10 }}
      >
        <Icon name="notifications" size={24} color="var(--md-on-surface-variant)" />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: 4, right: 4,
              background: 'var(--md-red)',
              color: '#fff',
              fontSize: 9,
              fontWeight: 700,
              width: 16, height: 16,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'badgePop 0.3s ease',
            }}
          >
            {unreadCount}
          </span>
        )}
      </button>
    </header>
  )
}
