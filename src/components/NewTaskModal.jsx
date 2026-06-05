import { useState } from 'react'
import { MEMBERS } from '../data/constants'
import { Icon, SectionLabel } from './UI'

const DEFAULT_FORM = {
  title: '', description: '',
  projectId: '', assignedTo: 1, assignedBy: 1,
  priority: 'medium', status: 'todo',
  dueDate: '', duration: 3, tags: '',
}

export default function NewTaskModal({ projects, onClose, onSave }) {
  const [form, setForm] = useState({
    ...DEFAULT_FORM,
    projectId: projects[0]?.id || '',
  })
  const [error, setError] = useState('')

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = () => {
    if (!form.title.trim()) { setError('Task title is required.'); return }
    if (!form.projectId)    { setError('Please select a project.'); return }
    onSave({
      ...form,
      projectId:  Number(form.projectId),
      assignedTo: Number(form.assignedTo),
      assignedBy: Number(form.assignedBy),
      duration:   Number(form.duration) || 1,
      tags:       form.tags.split(',').map(t => t.trim()).filter(Boolean),
    })
    onClose()
  }

  return (
    <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-surface">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, fontWeight: 700 }}>New Task</h2>
          <button className="btn btn-icon" onClick={onClose}>
            <Icon name="close" size={22} color="var(--md-on-surface-variant)" />
          </button>
        </div>

        {error && (
          <div style={{ background: '#ffdad6', color: 'var(--md-red)', borderRadius: 8, padding: '10px 14px', fontSize: 13, marginBottom: 16 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Title */}
          <div>
            <SectionLabel>Task Title *</SectionLabel>
            <input
              className="md-input"
              type="text"
              placeholder="What needs to be done?"
              value={form.title}
              onChange={e => { set('title', e.target.value); setError('') }}
            />
          </div>

          {/* Description */}
          <div>
            <SectionLabel>Description</SectionLabel>
            <textarea
              className="md-input"
              placeholder="Add more details…"
              value={form.description}
              onChange={e => set('description', e.target.value)}
            />
          </div>

          {/* Row 1 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <SectionLabel>Project *</SectionLabel>
              <select
                className="md-input"
                value={form.projectId}
                onChange={e => set('projectId', e.target.value)}
              >
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <SectionLabel>Priority</SectionLabel>
              <select
                className="md-input"
                value={form.priority}
                onChange={e => set('priority', e.target.value)}
              >
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          {/* Row 2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <SectionLabel>Assigned To</SectionLabel>
              <select
                className="md-input"
                value={form.assignedTo}
                onChange={e => set('assignedTo', e.target.value)}
              >
                {MEMBERS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
            <div>
              <SectionLabel>Assigned By</SectionLabel>
              <select
                className="md-input"
                value={form.assignedBy}
                onChange={e => set('assignedBy', e.target.value)}
              >
                {MEMBERS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
              </select>
            </div>
          </div>

          {/* Row 3 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div>
              <SectionLabel>Due Date</SectionLabel>
              <input
                className="md-input"
                type="date"
                value={form.dueDate}
                onChange={e => set('dueDate', e.target.value)}
              />
            </div>
            <div>
              <SectionLabel>Duration (days)</SectionLabel>
              <input
                className="md-input"
                type="number"
                min="1"
                placeholder="e.g. 5"
                value={form.duration}
                onChange={e => set('duration', e.target.value)}
              />
            </div>
          </div>

          {/* Tags */}
          <div>
            <SectionLabel>Tags (comma separated)</SectionLabel>
            <input
              className="md-input"
              type="text"
              placeholder="Design, Dev, QA…"
              value={form.tags}
              onChange={e => set('tags', e.target.value)}
            />
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 28 }}>
          <button className="btn btn-text" onClick={onClose}>Cancel</button>
          <button className="btn btn-filled" onClick={handleSave}>Create Task</button>
        </div>
      </div>
    </div>
  )
}
