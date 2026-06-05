import { STATUS_COLUMNS } from '../data/constants'
import { Icon } from './UI'
import TaskCard from './TaskCard'

// ── Filters bar ───────────────────────────────────────────────────────────────
function FiltersBar({ filterStatus, setFilterStatus, filterMember, setFilterMember, members, onBack }) {
  return (
    <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
      {onBack && (
        <>
          <button
            className="btn btn-text"
            style={{ color: 'var(--md-on-surface-variant)', fontSize: 13, gap: 4 }}
            onClick={onBack}
          >
            <Icon name="arrow_back" size={16} color="var(--md-on-surface-variant)" />
            All Projects
          </button>
          <div style={{ width: 1, height: 20, background: 'var(--md-outline)' }} />
        </>
      )}

      {['all', ...STATUS_COLUMNS.map(c => c.id)].map(s => (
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
        {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
    </div>
  )
}

// ── Kanban Column ─────────────────────────────────────────────────────────────
function KanbanColumn({ column, tasks, onTaskClick }) {
  return (
    <div>
      {/* Column header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: column.color }}>{column.label}</span>
        <span
          className="chip"
          style={{ background: column.bg, color: column.color, padding: '2px 8px', fontSize: 11 }}
        >
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div style={{ minHeight: 200 }}>
        {tasks.map(task => (
          <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
        ))}
        {tasks.length === 0 && (
          <div
            style={{
              border: '2px dashed var(--md-outline)',
              borderRadius: 12,
              padding: '32px 16px',
              textAlign: 'center',
              color: 'var(--md-on-surface-variant)',
              fontSize: 13,
            }}
          >
            No tasks
          </div>
        )}
      </div>
    </div>
  )
}

// ── KanbanBoard ───────────────────────────────────────────────────────────────
import { useState } from 'react'
import { MEMBERS } from '../data/constants'

export default function KanbanBoard({ tasks, onTaskClick, onBack }) {
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterMember, setFilterMember] = useState('all')

  const filtered = tasks.filter(t => {
    if (filterStatus !== 'all' && t.status !== filterStatus) return false
    if (filterMember !== 'all' && t.assignedTo !== Number(filterMember)) return false
    return true
  })

  return (
    <div className="anim-fade-in">
      <FiltersBar
        filterStatus={filterStatus} setFilterStatus={setFilterStatus}
        filterMember={filterMember} setFilterMember={setFilterMember}
        members={MEMBERS}
        onBack={onBack}
      />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
        {STATUS_COLUMNS.map(col => (
          <KanbanColumn
            key={col.id}
            column={col}
            tasks={filtered.filter(t => t.status === col.id)}
            onTaskClick={onTaskClick}
          />
        ))}
      </div>
    </div>
  )
}
