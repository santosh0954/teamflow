import { useState } from 'react'
import { MEMBERS, daysUntil, fmtDate } from '../data/constants'
import { Avatar, PriorityChip, StatusChip, Icon } from './UI'

export default function TasksTable({ tasks, projects, onTaskClick, searchQuery }) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterMember, setFilterMember] = useState('all')

  const filtered = tasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false
    if (filterMember !== 'all' && t.assignedTo !== Number(filterMember)) return false
    if (searchQuery && !t.title.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const COLS = 'repeat(6, 1fr)'
  const COLS_TEMPLATE = '2fr 1.2fr 1fr 1fr 1fr 1fr'

  return (
    <div className="anim-fade-in">
      {/* Filters */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        {['all', 'todo', 'in_progress', 'done', 'blocked'].map(s => (
          <button
            key={s}
            className={`btn ${filterStatus === s ? 'btn-filled' : 'btn-tonal'}`}
            style={{ fontSize: 12, padding: '6px 14px' }}
            onClick={() => setFilterStatus(s)}
          >
            {{ all: 'All', todo: 'To Do', in_progress: 'In Progress', done: 'Done', blocked: 'Blocked' }[s]}
          </button>
        ))}

        <select
          className="md-input"
          value={filterMember}
          onChange={e => setFilterMember(e.target.value)}
          style={{ padding: '7px 12px', borderRadius: 20, width: 'auto', height: 36, fontSize: 12, cursor: 'pointer' }}
        >
          <option value="all">All Members</option>
          {MEMBERS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="md-card" style={{ overflow: 'hidden' }}>
        {/* Head */}
        <div
          className="table-head"
          style={{ gridTemplateColumns: COLS_TEMPLATE }}
        >
          {['Task', 'Project', 'Assigned To', 'Priority', 'Due Date', 'Status'].map(h => (
            <span key={h}>{h}</span>
          ))}
        </div>

        {/* Rows */}
        {filtered.map((task, i) => {
          const p    = projects.find(pr => pr.id === task.projectId)
          const days = daysUntil(task.dueDate)
          const over = days < 0 && task.status !== 'done'
          return (
            <div
              key={task.id}
              className="table-row anim-fade-in"
              style={{
                gridTemplateColumns: COLS_TEMPLATE,
                borderBottom: i < filtered.length - 1 ? '1px solid var(--md-outline)' : 'none',
                animationDelay: `${i * 0.04}s`,
              }}
              onClick={() => onTaskClick(task)}
            >
              {/* Title */}
              <div style={{ overflow: 'hidden' }}>
                <div style={{ fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {task.title}
                </div>
                {task.tags.length > 0 && (
                  <div style={{ display: 'flex', gap: 4, marginTop: 3, flexWrap: 'wrap' }}>
                    {task.tags.slice(0, 2).map(t => (
                      <span key={t} className="chip" style={{ background: '#e7e0ec', color: '#49454f', padding: '1px 6px', fontSize: 10 }}>{t}</span>
                    ))}
                  </div>
                )}
              </div>

              {/* Project */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {p && <Icon name={p.icon} size={14} color={p.color} fill />}
                <span style={{ fontSize: 12, color: 'var(--md-on-surface-variant)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {p?.name}
                </span>
              </div>

              {/* Assigned To */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Avatar memberId={task.assignedTo} size={26} />
                <span style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {MEMBERS.find(m => m.id === task.assignedTo)?.name.split(' ')[0]}
                </span>
              </div>

              {/* Priority */}
              <div><PriorityChip priority={task.priority} /></div>

              {/* Due */}
              <div style={{ fontSize: 12, color: over ? 'var(--md-red)' : 'var(--md-on-surface-variant)', fontWeight: over ? 700 : 400 }}>
                {fmtDate(task.dueDate)}
                {over && ' ⚠'}
              </div>

              {/* Status */}
              <div><StatusChip status={task.status} /></div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <div style={{ padding: '52px 20px', textAlign: 'center', color: 'var(--md-on-surface-variant)' }}>
            <Icon name="search_off" size={44} color="#cac4d0" />
            <p style={{ marginTop: 12, fontSize: 14 }}>No tasks match your filters</p>
          </div>
        )}
      </div>
    </div>
  )
}
