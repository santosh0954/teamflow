import { useState } from 'react'
import { MEMBERS, INITIAL_TASKS, INITIAL_PROJECTS } from '../data/constants'
import { Icon, Avatar, StatusChip, PriorityChip, ProgressBar } from './UI'

const ME = MEMBERS[0]

function EditProfileModal({ user, onClose, onSave }) {
  const [form, setForm] = useState({ name: user.name, role: user.role, email: 'aisha.khan@company.com', bio: 'Product leader passionate about building tools that empower teams.', location: 'San Francisco, CA', timezone: 'PST (UTC-8)' })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-surface">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>Edit Profile</h2>
          <button className="btn btn-icon" onClick={onClose}><Icon name="close" size={22} color="var(--md-on-surface-variant)" /></button>
        </div>

        {/* Avatar section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24, padding: '16px', background: '#f3edf7', borderRadius: 12 }}>
          <Avatar memberId={ME.id} size={64} />
          <div>
            <button className="btn btn-tonal" style={{ fontSize: 12, padding: '7px 16px' }}>
              <Icon name="photo_camera" size={16} color="var(--md-primary)" /> Change Photo
            </button>
            <p style={{ fontSize: 11, color: 'var(--md-on-surface-variant)', marginTop: 6 }}>JPG, PNG or GIF · Max 2MB</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          {[['Full Name', 'name', 'Aisha Khan'], ['Job Title', 'role', 'Product Lead'], ['Email', 'email', 'aisha@company.com'], ['Location', 'location', 'City, Country']].map(([label, key, ph]) => (
            <div key={key} style={{ marginBottom: 18 }}>
              <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--md-on-surface-variant)', display: 'block', marginBottom: 6 }}>{label}</label>
              <input className="md-input" type="text" placeholder={ph} value={form[key]} onChange={e => set(key, e.target.value)} />
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--md-on-surface-variant)', display: 'block', marginBottom: 6 }}>Bio</label>
          <textarea className="md-input" placeholder="Tell your team a bit about yourself…" value={form.bio} onChange={e => set('bio', e.target.value)} />
        </div>

        <div style={{ marginBottom: 18 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--md-on-surface-variant)', display: 'block', marginBottom: 6 }}>Timezone</label>
          <select className="md-input" value={form.timezone} onChange={e => set('timezone', e.target.value)}>
            {['PST (UTC-8)', 'MST (UTC-7)', 'CST (UTC-6)', 'EST (UTC-5)', 'GMT (UTC+0)', 'CET (UTC+1)', 'IST (UTC+5:30)', 'JST (UTC+9)'].map(tz => (
              <option key={tz} value={tz}>{tz}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 24 }}>
          <button className="btn btn-text" onClick={onClose}>Cancel</button>
          <button className="btn btn-filled" onClick={() => { onSave(form); onClose() }}>Save Changes</button>
        </div>
      </div>
    </div>
  )
}

export default function ProfilePage({ tasks, projects }) {
  const [editing, setEditing]   = useState(false)
  const [profile, setProfile]   = useState({
    name: ME.name, role: ME.role,
    email: 'aisha.khan@company.com',
    bio: 'Product leader passionate about building tools that empower teams. 8 years in product management across B2B SaaS.',
    location: 'San Francisco, CA',
    timezone: 'PST (UTC-8)',
    joined: 'January 2024',
  })

  const myTasks      = tasks.filter(t => t.assignedTo === ME.id)
  const doneTasks    = myTasks.filter(t => t.status === 'done')
  const activeTasks  = myTasks.filter(t => t.status === 'in_progress')
  const overdueTasks = myTasks.filter(t => { const d = new Date(t.dueDate) - new Date(); return d < 0 && t.status !== 'done' })
  const myProjects   = projects.filter(p => p.members.includes(ME.id))
  const completionPct = myTasks.length ? Math.round(doneTasks.length / myTasks.length * 100) : 0

  return (
    <div className="anim-fade-in" style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Hero card */}
      <div className="md-card" style={{ marginBottom: 20, overflow: 'hidden' }}>
        {/* Banner */}
        <div style={{ height: 120, background: 'linear-gradient(135deg, #6750a4, #8b6fd4, #b39ddb)', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'28\' fill=\'none\' stroke=\'rgba(255,255,255,0.1)\' stroke-width=\'1\'/%3E%3C/svg%3E") repeat', opacity: 0.5 }} />
        </div>

        {/* Avatar + info */}
        <div style={{ padding: '0 28px 24px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
            <div style={{ marginTop: -40, position: 'relative' }}>
              <Avatar memberId={ME.id} size={80} style={{ border: '4px solid white', boxShadow: '0 2px 12px rgba(0,0,0,0.15)' }} />
              <div style={{ position: 'absolute', bottom: 2, right: 2, width: 18, height: 18, borderRadius: '50%', background: '#146c2e', border: '2px solid white' }} />
            </div>
            <button className="btn btn-tonal" style={{ fontSize: 13 }} onClick={() => setEditing(true)}>
              <Icon name="edit" size={16} color="var(--md-primary)" /> Edit Profile
            </button>
          </div>

          <div style={{ marginBottom: 12 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, marginBottom: 2 }}>{profile.name}</h1>
            <div style={{ fontSize: 14, color: 'var(--md-on-surface-variant)', marginBottom: 10 }}>{profile.role}</div>
            <p style={{ fontSize: 13, color: 'var(--md-on-surface-variant)', lineHeight: 1.6, maxWidth: 500 }}>{profile.bio}</p>
          </div>

          <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            {[
              { icon: 'mail',     label: profile.email },
              { icon: 'location_on', label: profile.location },
              { icon: 'schedule', label: profile.timezone },
              { icon: 'calendar_today', label: `Joined ${profile.joined}` },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--md-on-surface-variant)' }}>
                <Icon name={item.icon} size={15} color="var(--md-primary)" fill />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        {/* Stats */}
        <div className="md-card" style={{ padding: '22px' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Task Statistics</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            {[
              { label: 'Total Assigned', value: myTasks.length,    color: '#6750a4', bg: '#e8def8' },
              { label: 'Completed',       value: doneTasks.length,   color: '#146c2e', bg: '#c8f5d4' },
              { label: 'In Progress',     value: activeTasks.length, color: '#004c8c', bg: '#d3e4ff' },
              { label: 'Overdue',         value: overdueTasks.length, color: '#ba1a1a', bg: '#ffdad6' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center', padding: '14px 8px', background: s.bg, borderRadius: 10 }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--md-on-surface-variant)', marginBottom: 6 }}>
              <span>Overall completion rate</span>
              <span style={{ fontWeight: 700, color: '#6750a4' }}>{completionPct}%</span>
            </div>
            <ProgressBar value={completionPct} color="#6750a4" />
          </div>
        </div>

        {/* Projects */}
        <div className="md-card" style={{ padding: '22px' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 18 }}>My Projects</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {myProjects.map(p => (
              <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: '#f3edf7', borderRadius: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: p.color + '22', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon name={p.icon} size={18} color={p.color} fill />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ marginTop: 4 }}><ProgressBar value={p.progress} color={p.color} /></div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: p.color }}>{p.progress}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent tasks */}
      <div className="md-card" style={{ padding: '22px' }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Recent Tasks</h3>
        {myTasks.slice(0, 5).map((task, i) => {
          const p = projects.find(pr => pr.id === task.projectId)
          return (
            <div key={task.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < myTasks.length - 1 ? '1px solid var(--md-outline)' : 'none' }}>
              <div style={{ width: 4, height: 36, borderRadius: 2, background: task.status === 'done' ? '#146c2e' : task.status === 'in_progress' ? '#004c8c' : '#cac4d0', flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', textDecoration: task.status === 'done' ? 'line-through' : 'none', color: task.status === 'done' ? 'var(--md-on-surface-variant)' : 'inherit' }}>{task.title}</div>
                <div style={{ fontSize: 11, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>{p?.name}</div>
              </div>
              <PriorityChip priority={task.priority} />
              <StatusChip status={task.status} />
            </div>
          )
        })}
      </div>

      {editing && <EditProfileModal user={profile} onClose={() => setEditing(false)} onSave={data => setProfile(p => ({ ...p, ...data }))} />}
    </div>
  )
}
