import { daysUntil, fmtDate, getMember } from '../data/constants'
import { Avatar, PriorityChip } from './UI'
import { Icon } from './UI'

export default function TaskCard({ task, onClick }) {
  const assignedTo = getMember(task.assignedTo)
  const days       = daysUntil(task.dueDate)
  const isOverdue  = days < 0 && task.status !== 'done'

  return (
    <div
      className="md-card clickable"
      style={{ padding: '14px 16px', marginBottom: 10 }}
      onClick={onClick}
    >
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <PriorityChip priority={task.priority} />
        <Avatar memberId={assignedTo?.id} size={26} />
      </div>

      {/* Title */}
      <p style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.4, marginBottom: 8, color: 'var(--md-on-surface)' }}>
        {task.title}
      </p>

      {/* Tags */}
      {task.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 10 }}>
          {task.tags.map(t => (
            <span
              key={t}
              className="chip"
              style={{ background: '#e7e0ec', color: '#49454f', padding: '2px 8px', fontSize: 11 }}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="event" size={13} color={isOverdue ? 'var(--md-red)' : 'var(--md-on-surface-variant)'} fill />
          <span style={{ fontSize: 11, color: isOverdue ? 'var(--md-red)' : 'var(--md-on-surface-variant)', fontWeight: isOverdue ? 700 : 400 }}>
            {fmtDate(task.dueDate)}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <Icon name="schedule" size={13} color="var(--md-on-surface-variant)" />
          <span style={{ fontSize: 11, color: 'var(--md-on-surface-variant)' }}>{task.duration}d</span>
        </div>
      </div>
    </div>
  )
}
