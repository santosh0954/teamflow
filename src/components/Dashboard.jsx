import { daysUntil, fmtDate, getMember } from '../data/constants'
import { Avatar, AvatarStack, ProgressBar, StatusChip, PriorityChip, Icon } from './UI'

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon, color, bg, delay }) {
  return (
    <div
      className="md-card"
      style={{ padding: '20px 22px', animationDelay: delay, display: 'flex', flexDirection: 'column', gap: 14 }}
    >
      <div
        style={{
          width: 44, height: 44,
          borderRadius: 12,
          background: bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        <Icon name={icon} size={22} color={color} fill />
      </div>
      <div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            fontFamily: "'Google Sans Display', sans-serif",
            color: 'var(--md-on-surface)',
            lineHeight: 1,
          }}
        >
          {value}
        </div>
        <div style={{ fontSize: 13, color: 'var(--md-on-surface-variant)', marginTop: 4 }}>{label}</div>
      </div>
    </div>
  )
}

// ── Project Row ───────────────────────────────────────────────────────────────
function ProjectRow({ project, stats, onClick, delay }) {
  return (
    <div
      className="md-card clickable"
      style={{ padding: '18px 20px', animationDelay: delay }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div
          style={{
            width: 42, height: 42,
            borderRadius: 12,
            background: project.color + '22',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Icon name={project.icon} size={22} color={project.color} fill />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {project.name}
          </div>
          <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)' }}>
            Due {fmtDate(project.dueDate, { month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
        </div>
        <span
          className="chip"
          style={{
            background: project.status === 'active' ? '#c8f5d4' : '#e7e0ec',
            color:      project.status === 'active' ? '#146c2e' : '#49454f',
          }}
        >
          {project.status === 'active' ? 'Active' : 'Paused'}
        </span>
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--md-on-surface-variant)', marginBottom: 6 }}>
          <span>{stats.done} / {stats.total} tasks done</span>
          <span style={{ fontWeight: 700, color: project.color }}>{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} color={project.color} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <AvatarStack memberIds={project.members} />
        {stats.overdue > 0 && (
          <span className="chip" style={{ background: '#ffdad6', color: '#ba1a1a', fontSize: 11 }}>
            <Icon name="alarm" size={12} color="#ba1a1a" /> {stats.overdue} overdue
          </span>
        )}
      </div>
    </div>
  )
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
export default function Dashboard({ tasks, projects, getProjectStats, onProjectClick, onTaskClick }) {
  const myTasks  = tasks.filter(t => t.assignedTo === 1)
  const allStats = [
    { label: 'Total Tasks',  value: tasks.length,                                                      icon: 'task_alt',    color: '#6750a4', bg: '#e8def8' },
    { label: 'In Progress',  value: tasks.filter(t => t.status === 'in_progress').length,              icon: 'autorenew',   color: '#004c8c', bg: '#d3e4ff' },
    { label: 'Completed',    value: tasks.filter(t => t.status === 'done').length,                     icon: 'check_circle',color: '#146c2e', bg: '#c8f5d4' },
    { label: 'Overdue',      value: tasks.filter(t => daysUntil(t.dueDate) < 0 && t.status !== 'done').length, icon: 'alarm', color: '#ba1a1a', bg: '#ffdad6' },
  ]

  return (
    <div className="anim-fade-in">
      {/* Stat row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        {allStats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={`${i * 0.07}s`} />
        ))}
      </div>

      {/* Main content */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 20 }}>
        {/* Projects */}
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Projects</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {projects.map((p, i) => (
              <ProjectRow
                key={p.id}
                project={p}
                stats={getProjectStats(p.id)}
                onClick={() => onProjectClick(p)}
                delay={`${i * 0.08}s`}
              />
            ))}
          </div>
        </div>

        {/* My Tasks */}
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>My Tasks</h2>
          <div className="md-card" style={{ overflow: 'hidden' }}>
            {myTasks.slice(0, 7).map((task, i) => {
              const p    = projects.find(pr => pr.id === task.projectId)
              const days = daysUntil(task.dueDate)
              const over = days < 0 && task.status !== 'done'
              return (
                <div
                  key={task.id}
                  className="task-list-row"
                  style={{ borderBottom: i < myTasks.length - 1 ? '1px solid var(--md-outline)' : 'none', borderRadius: 0 }}
                  onClick={() => onTaskClick(task)}
                >
                  {/* Status bar */}
                  <div
                    style={{
                      width: 4, height: 38,
                      borderRadius: 2,
                      background:
                        task.status === 'done'        ? '#146c2e' :
                        task.status === 'in_progress' ? '#004c8c' :
                        task.status === 'blocked'     ? '#ba1a1a' : '#cac4d0',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 13, fontWeight: 600,
                        color: task.status === 'done' ? 'var(--md-on-surface-variant)' : 'var(--md-on-surface)',
                        textDecoration: task.status === 'done' ? 'line-through' : 'none',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}
                    >
                      {task.title}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>
                      {p?.name}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: 11, color: over ? '#ba1a1a' : 'var(--md-on-surface-variant)', fontWeight: over ? 700 : 400 }}>
                      {fmtDate(task.dueDate)}
                    </div>
                    <StatusChip status={task.status} />
                  </div>
                </div>
              )
            })}
            {myTasks.length === 0 && (
              <div style={{ textAlign: 'center', padding: 32, color: 'var(--md-on-surface-variant)' }}>
                <Icon name="task_alt" size={36} color="#cac4d0" fill />
                <p style={{ marginTop: 8, fontSize: 13 }}>No tasks assigned to you</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
