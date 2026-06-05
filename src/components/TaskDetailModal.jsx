import { getMember, daysUntil, fmtDate, STATUS_MAP } from '../data/constants'
import { Icon, Avatar, PriorityChip, StatusChip, SectionLabel } from './UI'

export default function TaskDetailModal({ task, onClose, onStatusChange, onDelete }) {
  const assignedTo = getMember(task.assignedTo)
  const assignedBy = getMember(task.assignedBy)
  const days       = daysUntil(task.dueDate)
  const isOverdue  = days < 0 && task.status !== 'done'

  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-surface">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div style={{ flex: 1, paddingRight: 16 }}>
            <SectionLabel>Task Detail</SectionLabel>
            <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.3 }}>{task.title}</h2>
          </div>
          <button className="btn btn-icon" onClick={onClose}>
            <Icon name="close" size={22} color="var(--md-on-surface-variant)" />
          </button>
        </div>

        {/* Chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          <PriorityChip priority={task.priority} />
          <StatusChip   status={task.status}     />
          {task.tags.map(t => (
            <span key={t} className="chip" style={{ background: '#e7e0ec', color: '#49454f' }}>{t}</span>
          ))}
        </div>

        {/* Description */}
        {task.description && (
          <div
            className="md-surface-variant-bg"
            style={{ padding: 16, marginBottom: 20 }}
          >
            <p style={{ fontSize: 13, color: 'var(--md-on-surface-variant)', lineHeight: 1.6 }}>
              {task.description}
            </p>
          </div>
        )}

        {/* Meta grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
          {/* Assigned To */}
          <div>
            <SectionLabel>Assigned To</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar memberId={task.assignedTo} size={36} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{assignedTo?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)' }}>{assignedTo?.role}</div>
              </div>
            </div>
          </div>

          {/* Assigned By */}
          <div>
            <SectionLabel>Assigned By</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar memberId={task.assignedBy} size={36} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{assignedBy?.name}</div>
                <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)' }}>{assignedBy?.role}</div>
              </div>
            </div>
          </div>

          {/* Due Date */}
          <div>
            <SectionLabel>Due Date</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon
                name="event"
                size={18}
                color={isOverdue ? 'var(--md-red)' : 'var(--md-on-surface-variant)'}
                fill
              />
              <span style={{ fontSize: 14, color: isOverdue ? 'var(--md-red)' : 'inherit', fontWeight: isOverdue ? 600 : 400 }}>
                {fmtDate(task.dueDate, { month: 'short', day: 'numeric', year: 'numeric' })}
                {isOverdue && ' — Overdue'}
                {!isOverdue && days === 0 && ' — Today'}
                {!isOverdue && days === 1 && ' — Tomorrow'}
              </span>
            </div>
          </div>

          {/* Duration */}
          <div>
            <SectionLabel>Duration</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="schedule" size={18} color="var(--md-on-surface-variant)" fill />
              <span style={{ fontSize: 14 }}>
                {task.duration} {task.duration === 1 ? 'day' : 'days'}
              </span>
            </div>
          </div>

          {/* Created */}
          <div>
            <SectionLabel>Created</SectionLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Icon name="add_circle" size={18} color="var(--md-on-surface-variant)" fill />
              <span style={{ fontSize: 14 }}>
                {fmtDate(task.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>
        </div>

        {/* Status change */}
        <div style={{ borderTop: '1px solid var(--md-outline)', paddingTop: 20 }}>
          <SectionLabel>Change Status</SectionLabel>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(STATUS_MAP).map(([key, val]) => (
              <button
                key={key}
                className={`btn ${task.status === key ? 'btn-filled' : 'btn-tonal'}`}
                style={{ fontSize: 12, padding: '7px 16px' }}
                onClick={() => onStatusChange(task.id, key)}
              >
                {val.label}
              </button>
            ))}
          </div>
        </div>

        {/* Danger zone */}
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <button
            className="btn btn-text"
            style={{ color: 'var(--md-red)', fontSize: 13 }}
            onClick={() => { onDelete(task.id); onClose() }}
          >
            <Icon name="delete" size={16} color="var(--md-red)" />
            Delete task
          </button>
        </div>
      </div>
    </div>
  )
}
