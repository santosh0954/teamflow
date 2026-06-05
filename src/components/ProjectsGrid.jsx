import { fmtDate } from '../data/constants'
import { AvatarStack, ProgressBar, Icon } from './UI'

function ProjectCard({ project, stats, onClick, delay }) {
  return (
    <div
      className="md-card clickable anim-fade-in"
      style={{ padding: '22px', animationDelay: delay }}
      onClick={onClick}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <div
          style={{
            width: 50, height: 50,
            borderRadius: 14,
            background: project.color + '22',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <Icon name={project.icon} size={26} color={project.color} fill />
        </div>
        <Icon name="arrow_outward" size={18} color="var(--md-on-surface-variant)" />
      </div>

      <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>{project.name}</h3>
      <p style={{ fontSize: 13, color: 'var(--md-on-surface-variant)', marginBottom: 18, lineHeight: 1.5 }}>
        {project.description}
      </p>

      <div style={{ marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--md-on-surface-variant)', marginBottom: 6 }}>
          <span>Progress</span>
          <span style={{ fontWeight: 700, color: project.color }}>{project.progress}%</span>
        </div>
        <ProgressBar value={project.progress} color={project.color} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: 'var(--md-on-surface-variant)' }}>
        <AvatarStack memberIds={project.members} />
        <span>
          {stats.done}/{stats.total} tasks · Due {fmtDate(project.dueDate)}
        </span>
      </div>

      {stats.overdue > 0 && (
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span className="chip" style={{ background: '#ffdad6', color: '#ba1a1a', fontSize: 11 }}>
            <Icon name="alarm" size={12} color="#ba1a1a" /> {stats.overdue} overdue
          </span>
        </div>
      )}
    </div>
  )
}

export default function ProjectsGrid({ projects, getProjectStats, onProjectClick }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
      {projects.map((p, i) => (
        <ProjectCard
          key={p.id}
          project={p}
          stats={getProjectStats(p.id)}
          onClick={() => onProjectClick(p)}
          delay={`${i * 0.08}s`}
        />
      ))}
    </div>
  )
}
