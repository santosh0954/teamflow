import { Icon } from './UI'

export default function NotificationDrawer({ notifications, onClose, onMarkAll, onMarkRead }) {
  return (
    <>
      {/* Scrim */}
      <div
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, zIndex: 299 }}
      />

      <aside className="notif-drawer">
        {/* Header */}
        <div
          style={{
            padding: '20px 20px 14px',
            borderBottom: '1px solid var(--md-outline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontSize: 18, fontWeight: 700 }}>Notifications</span>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              className="btn btn-text"
              style={{ fontSize: 12, padding: '6px 10px' }}
              onClick={onMarkAll}
            >
              Mark all read
            </button>
            <button className="btn btn-icon" onClick={onClose}>
              <Icon name="close" size={20} color="var(--md-on-surface-variant)" />
            </button>
          </div>
        </div>

        {/* List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '8px 12px' }}>
          {notifications.map((n, i) => (
            <div
              key={n.id}
              className="task-list-row"
              style={{
                opacity: n.read ? 0.55 : 1,
                animationDelay: `${i * 0.045}s`,
              }}
              onClick={() => onMarkRead(n.id)}
            >
              {/* Icon bubble */}
              <div
                style={{
                  width: 40, height: 40,
                  borderRadius: '50%',
                  background: n.read ? '#f3edf7' : '#e8def8',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon
                  name={n.icon}
                  size={20}
                  color={n.read ? 'var(--md-on-surface-variant)' : 'var(--md-primary)'}
                  fill
                />
              </div>

              {/* Text */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, lineHeight: 1.45 }}>{n.text}</div>
                <div style={{ fontSize: 11, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>
                  {n.time}
                </div>
              </div>

              {/* Unread dot */}
              {!n.read && (
                <div
                  style={{
                    width: 8, height: 8,
                    borderRadius: '50%',
                    background: 'var(--md-primary)',
                    flexShrink: 0,
                  }}
                />
              )}
            </div>
          ))}

          {notifications.length === 0 && (
            <div style={{ textAlign: 'center', padding: 48, color: 'var(--md-on-surface-variant)' }}>
              <Icon name="notifications_none" size={40} color="#cac4d0" />
              <p style={{ marginTop: 12, fontSize: 14 }}>No notifications</p>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
