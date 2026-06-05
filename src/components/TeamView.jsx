import { MEMBERS } from '../data/constants'
import { Avatar, ProgressBar, Icon } from './UI'

function MemberCard({ member, tasks, delay }) {
  const done       = tasks.filter(t => t.status === 'done').length
  const inProgress = tasks.filter(t => t.status === 'in_progress').length
  const pct        = tasks.length > 0 ? Math.round((done / tasks.length) * 100) : 0

  return (
    <div
      className="md-card anim-fade-in"
      style={{ padding: '24px', animationDelay: delay }}
    >
      {/* Avatar + info */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
        <Avatar memberId={member.id} size={52} />
        <div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{member.name}</div>
          <div style={{ fontSize: 13, color: 'var(--md-on-surface-variant)' }}>{member.role}</div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 18 }}>
        {[
          { label: 'Total',    value: tasks.length,  color: '#6750a4', bg: '#e8def8' },
          { label: 'Active',   value: inProgress,    color: '#004c8c', bg: '#d3e4ff' },
          { label: 'Done',     value: done,           color: '#146c2e', bg: '#c8f5d4' },
        ].map(s => (
          <div
            key={s.label}
            style={{ textAlign: 'center', padding: '10px 4px', background: s.bg, borderRadius: 10 }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: 'var(--md-on-surface-variant)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Progress */}
      {tasks.length > 0 && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--md-on-surface-variant)', marginBottom: 6 }}>
            <span>Completion rate</span>
            <span style={{ fontWeight: 700, color: member.text }}>{pct}%</span>
          </div>
          <ProgressBar value={pct} color={member.text} />
        </div>
      )}

      {tasks.length === 0 && (
        <div style={{ textAlign: 'center', padding: '12px 0', color: 'var(--md-on-surface-variant)', fontSize: 13 }}>
          <Icon name="inbox" size={24} color="#cac4d0" fill />
          <p style={{ marginTop: 4 }}>No tasks assigned</p>
        </div>
      )}
    </div>
  )
}

export default function TeamView({ tasks }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }} className="anim-fade-in">
      {MEMBERS.map((m, i) => (
        <MemberCard
          key={m.id}
          member={m}
          tasks={tasks.filter(t => t.assignedTo === m.id)}
          delay={`${i * 0.08}s`}
        />
      ))}
    </div>
  )
}
