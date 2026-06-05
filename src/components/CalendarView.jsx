import { daysUntil, fmtDate, getMember } from '../data/constants'
import { Avatar, PriorityChip, Icon } from './UI'

export default function CalendarView({ tasks, projects, onTaskClick }) {
  const upcoming = tasks
    .filter(t => t.dueDate && t.status !== 'done')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))

  return (
    <div className="anim-fade-in">
      <div className="md-card" style={{ overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--md-outline)', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Icon name="calendar_month" size={20} color="var(--md-primary)" fill />
          <span style={{ fontSize: 15, fontWeight: 700 }}>Upcoming Deadlines</span>
          <span className="chip" style={{ background: '#e8def8', color: '#6750a4', fontSize: 11 }}>
            {upcoming.length} tasks
          </span>
        </div>

        {upcoming.map((task, i) => {
          const days    = daysUntil(task.dueDate)
          const isOver  = days < 0
          const isToday = days === 0
          const isSoon  = days > 0 && days <= 2
          const p       = projects.find(pr => pr.id === task.projectId)
          const member  = getMember(task.assignedTo)

          const dayColor  = isOver ? '#ba1a1a' : isSoon ? '#7d3c00' : '#6750a4'
          const dayBg     = isOver ? '#ffdad6' : isSoon ? '#ffdcba' : '#e8def8'
          const dayLabel  = isOver
            ? `${Math.abs(days)}d overdue`
            : isToday ? 'Today'
            : days === 1 ? 'Tomorrow'
            : `${days}d left`

          return (
            <div
              key={task.id}
              className="task-list-row anim-fade-in"
              style={{
                borderBottom: i < upcoming.length - 1 ? '1px solid var(--md-outline)' : 'none',
                borderRadius: 0,
                padding: '14px 20px',
                animationDelay: `${i * 0.05}s`,
              }}
              onClick={() => onTaskClick(task)}
            >
              {/* Date block */}
              <div
                style={{
                  width: 56,
                  textAlign: 'center',
                  background: dayBg,
                  borderRadius: 10,
                  padding: '8px 4px',
                  flexShrink: 0,
                }}
              >
                <div style={{ fontSize: 20, fontWeight: 700, color: dayColor, lineHeight: 1 }}>
                  {new Date(task.dueDate).getDate()}
                </div>
                <div style={{ fontSize: 10, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>
                  {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short' })}
                </div>
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {task.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {p && <Icon name={p.icon} size={12} color={p.color} fill />}
                  {p?.name}
                  <span>·</span>
                  <Icon name="schedule" size={12} color="var(--md-on-surface-variant)" />
                  {task.duration}d
                </div>
              </div>

              {/* Member */}
              <Avatar memberId={task.assignedTo} size={28} />

              {/* Priority */}
              <PriorityChip priority={task.priority} />

              {/* Countdown */}
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: dayColor,
                  minWidth: 80,
                  textAlign: 'right',
                }}
              >
                {dayLabel}
              </div>
            </div>
          )
        })}

        {upcoming.length === 0 && (
          <div style={{ padding: '52px 20px', textAlign: 'center', color: 'var(--md-on-surface-variant)' }}>
            <Icon name="event_available" size={44} color="#cac4d0" fill />
            <p style={{ marginTop: 12, fontSize: 14 }}>All caught up! No upcoming deadlines.</p>
          </div>
        )}
      </div>
    </div>
  )
}
