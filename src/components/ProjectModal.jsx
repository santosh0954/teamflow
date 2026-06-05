import { useState } from 'react'
import { MEMBERS } from '../data/constants'
import { Icon, Avatar, SectionLabel } from './UI'

const ICONS = ['smartphone', 'palette', 'analytics', 'code', 'campaign', 'science', 'inventory', 'support_agent', 'security', 'cloud']
const COLORS = ['#6750a4', '#146c2e', '#7d3c00', '#004c8c', '#ba1a1a', '#00639b', '#006e1c', '#984061', '#7b5800', '#006a60']

export default function ProjectModal({ existingProject = null, onClose, onSave }) {
  const isEdit = !!existingProject
  const [form, setForm] = useState({
    name:        existingProject?.name        || '',
    description: existingProject?.description || '',
    color:       existingProject?.color       || '#6750a4',
    icon:        existingProject?.icon        || 'smartphone',
    dueDate:     existingProject?.dueDate     || '',
    members:     existingProject?.members     || [],
    status:      existingProject?.status      || 'active',
  })
  const [errors, setErrors] = useState({})

  const set    = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }
  const toggle = (id)    => set('members', form.members.includes(id) ? form.members.filter(m => m !== id) : [...form.members, id])

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name    = 'Project name is required'
    if (!form.dueDate)     e.dueDate = 'Due date is required'
    if (form.members.length === 0) e.members = 'Add at least one team member'
    return e
  }

  const handleSave = () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({
      ...existingProject,
      ...form,
      progress: existingProject?.progress || 0,
      id:       existingProject?.id       || Date.now(),
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-surface" style={{ maxWidth: 600 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>{isEdit ? 'Edit Project' : 'New Project'}</h2>
          <button className="btn btn-icon" onClick={onClose}>
            <Icon name="close" size={22} color="var(--md-on-surface-variant)" />
          </button>
        </div>

        {/* Preview badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', background: '#f3edf7', borderRadius: 12, marginBottom: 24 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: form.color + '33', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon name={form.icon} size={28} color={form.color} fill />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 700, color: form.name ? 'var(--md-on-surface)' : 'var(--md-on-surface-variant)' }}>
              {form.name || 'Project Name'}
            </div>
            <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>
              {form.description || 'Project description will appear here'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Name + Status */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
            <div>
              <SectionLabel>Project Name *</SectionLabel>
              <input className="md-input" type="text" placeholder="e.g. Mobile App Redesign"
                value={form.name} onChange={e => set('name', e.target.value)}
                style={{ borderColor: errors.name ? 'var(--md-red)' : undefined }} />
              {errors.name && <p style={{ fontSize: 11, color: 'var(--md-red)', marginTop: 4 }}>{errors.name}</p>}
            </div>
            <div>
              <SectionLabel>Status</SectionLabel>
              <select className="md-input" value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <SectionLabel>Description</SectionLabel>
            <textarea className="md-input" placeholder="What is this project about?"
              value={form.description} onChange={e => set('description', e.target.value)} />
          </div>

          {/* Due Date */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <SectionLabel>Due Date *</SectionLabel>
              <input className="md-input" type="date" value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
                style={{ borderColor: errors.dueDate ? 'var(--md-red)' : undefined }} />
              {errors.dueDate && <p style={{ fontSize: 11, color: 'var(--md-red)', marginTop: 4 }}>{errors.dueDate}</p>}
            </div>
          </div>

          {/* Icon picker */}
          <div>
            <SectionLabel>Icon</SectionLabel>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {ICONS.map(ic => (
                <button key={ic} onClick={() => set('icon', ic)}
                  style={{
                    width: 42, height: 42, borderRadius: 10, border: `2px solid ${form.icon === ic ? form.color : 'var(--md-outline)'}`,
                    background: form.icon === ic ? form.color + '22' : '#f3edf7',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
                    transition: 'all 0.15s',
                  }}
                >
                  <Icon name={ic} size={20} color={form.icon === ic ? form.color : 'var(--md-on-surface-variant)'} fill={form.icon === ic} />
                </button>
              ))}
            </div>
          </div>

          {/* Color picker */}
          <div>
            <SectionLabel>Color</SectionLabel>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {COLORS.map(c => (
                <button key={c} onClick={() => set('color', c)}
                  style={{
                    width: 32, height: 32, borderRadius: '50%', background: c,
                    border: `3px solid ${form.color === c ? 'var(--md-on-surface)' : 'transparent'}`,
                    cursor: 'pointer', outline: form.color === c ? `2px solid ${c}` : 'none',
                    outlineOffset: 2, transition: 'all 0.15s',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Team members */}
          <div>
            <SectionLabel>Team Members *</SectionLabel>
            {errors.members && <p style={{ fontSize: 11, color: 'var(--md-red)', marginBottom: 8 }}>{errors.members}</p>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {MEMBERS.map(m => {
                const selected = form.members.includes(m.id)
                return (
                  <div key={m.id}
                    onClick={() => toggle(m.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                      borderRadius: 10, cursor: 'pointer', transition: 'background 0.15s',
                      background: selected ? form.color + '11' : '#f3edf7',
                      border: `1.5px solid ${selected ? form.color : 'transparent'}`,
                    }}
                  >
                    <Avatar memberId={m.id} size={36} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{m.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)' }}>{m.role}</div>
                    </div>
                    <div style={{
                      width: 22, height: 22, borderRadius: '50%',
                      background: selected ? form.color : 'transparent',
                      border: `2px solid ${selected ? form.color : 'var(--md-outline)'}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'all 0.15s',
                    }}>
                      {selected && <Icon name="check" size={14} color="white" />}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 28 }}>
          <button className="btn btn-text" onClick={onClose}>Cancel</button>
          <button className="btn btn-filled" onClick={handleSave}>
            {isEdit ? 'Save Changes' : 'Create Project'}
          </button>
        </div>
      </div>
    </div>
  )
}
