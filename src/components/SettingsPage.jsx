import { useState } from 'react'
import { Icon } from './UI'

// ── Toggle Switch ─────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }) {
  return (
    <div
      onClick={() => onChange(!checked)}
      style={{
        width: 48, height: 26, borderRadius: 13, cursor: 'pointer',
        background: checked ? 'var(--md-primary)' : '#cac4d0',
        position: 'relative', flexShrink: 0,
        transition: 'background 0.2s',
      }}
    >
      <div style={{
        width: 20, height: 20, borderRadius: '50%', background: '#fff',
        position: 'absolute', top: 3, left: checked ? 25 : 3,
        transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
      }} />
    </div>
  )
}

// ── Setting Row ───────────────────────────────────────────────────────────────
function SettingRow({ icon, label, description, children, danger }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', borderBottom: '1px solid var(--md-outline)' }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: danger ? '#ffdad6' : '#e8def8',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={20} color={danger ? 'var(--md-red)' : 'var(--md-primary)'} fill />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: danger ? 'var(--md-red)' : 'var(--md-on-surface)' }}>{label}</div>
        {description && <div style={{ fontSize: 12, color: 'var(--md-on-surface-variant)', marginTop: 2 }}>{description}</div>}
      </div>
      {children}
    </div>
  )
}

// ── Section Card ──────────────────────────────────────────────────────────────
function Section({ title, icon, children }) {
  return (
    <div className="md-card" style={{ marginBottom: 20, overflow: 'hidden' }}>
      <div style={{ padding: '18px 20px 14px', borderBottom: '1px solid var(--md-outline)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <Icon name={icon} size={20} color="var(--md-primary)" fill />
        <span style={{ fontSize: 15, fontWeight: 700 }}>{title}</span>
      </div>
      {children}
    </div>
  )
}

// ── Main Settings Page ────────────────────────────────────────────────────────
export default function SettingsPage({ onLogout }) {
  const [notif, setNotif] = useState({ email: true, push: true, taskAssign: true, dueSoon: true, projectUpdate: false, weeklyDigest: true })
  const [appearance, setAppearance] = useState({ theme: 'light', density: 'comfortable', language: 'English' })
  const [privacy, setPrivacy]       = useState({ showActivity: true, showEmail: false, allowMentions: true })
  const [saved, setSaved]           = useState(false)

  const toggleNotif  = (k) => setNotif(n  => ({ ...n, [k]: !n[k] }))
  const togglePrivacy= (k) => setPrivacy(p => ({ ...p, [k]: !p[k] }))

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="anim-fade-in" style={{ maxWidth: 720, margin: '0 auto' }}>

      {/* Account */}
      <Section title="Account" icon="manage_accounts">
        <SettingRow icon="person" label="Display Name" description="How your name appears to teammates">
          <button className="btn btn-tonal" style={{ fontSize: 12, padding: '6px 14px' }}>Change</button>
        </SettingRow>
        <SettingRow icon="mail" label="Email Address" description="aisha.khan@company.com">
          <button className="btn btn-tonal" style={{ fontSize: 12, padding: '6px 14px' }}>Update</button>
        </SettingRow>
        <SettingRow icon="lock" label="Password" description="Last changed 3 months ago">
          <button className="btn btn-tonal" style={{ fontSize: 12, padding: '6px 14px' }}>Change</button>
        </SettingRow>
        <SettingRow icon="fingerprint" label="Two-Factor Authentication" description="Add an extra layer of security">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="chip" style={{ background: '#ffdad6', color: '#ba1a1a', fontSize: 11 }}>Off</span>
            <button className="btn btn-filled" style={{ fontSize: 12, padding: '6px 14px' }}>Enable</button>
          </div>
        </SettingRow>
      </Section>

      {/* Notifications */}
      <Section title="Notifications" icon="notifications">
        <SettingRow icon="mail_outline" label="Email Notifications" description="Receive updates via email">
          <Toggle checked={notif.email} onChange={() => toggleNotif('email')} />
        </SettingRow>
        <SettingRow icon="notifications_active" label="Push Notifications" description="Browser push alerts">
          <Toggle checked={notif.push} onChange={() => toggleNotif('push')} />
        </SettingRow>
        <SettingRow icon="assignment_ind" label="Task Assignments" description="When a task is assigned to you">
          <Toggle checked={notif.taskAssign} onChange={() => toggleNotif('taskAssign')} />
        </SettingRow>
        <SettingRow icon="alarm" label="Due Date Reminders" description="Alerts before deadlines">
          <Toggle checked={notif.dueSoon} onChange={() => toggleNotif('dueSoon')} />
        </SettingRow>
        <SettingRow icon="folder_open" label="Project Updates" description="When projects are modified">
          <Toggle checked={notif.projectUpdate} onChange={() => toggleNotif('projectUpdate')} />
        </SettingRow>
        <SettingRow icon="summarize" label="Weekly Digest" description="Summary of your week every Monday">
          <Toggle checked={notif.weeklyDigest} onChange={() => toggleNotif('weeklyDigest')} />
        </SettingRow>
      </Section>

      {/* Appearance */}
      <Section title="Appearance" icon="palette">
        <SettingRow icon="dark_mode" label="Theme" description="Choose your interface theme">
          <div style={{ display: 'flex', gap: 6 }}>
            {['light', 'dark', 'system'].map(t => (
              <button
                key={t}
                className={`btn ${appearance.theme === t ? 'btn-filled' : 'btn-tonal'}`}
                style={{ fontSize: 12, padding: '6px 12px', textTransform: 'capitalize' }}
                onClick={() => setAppearance(a => ({ ...a, theme: t }))}
              >
                {t}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow icon="density_medium" label="Display Density" description="Control spacing and element size">
          <div style={{ display: 'flex', gap: 6 }}>
            {['compact', 'comfortable', 'spacious'].map(d => (
              <button
                key={d}
                className={`btn ${appearance.density === d ? 'btn-filled' : 'btn-tonal'}`}
                style={{ fontSize: 12, padding: '6px 12px', textTransform: 'capitalize' }}
                onClick={() => setAppearance(a => ({ ...a, density: d }))}
              >
                {d}
              </button>
            ))}
          </div>
        </SettingRow>
        <SettingRow icon="language" label="Language" description="Interface language">
          <select
            className="md-input"
            value={appearance.language}
            onChange={e => setAppearance(a => ({ ...a, language: e.target.value }))}
            style={{ width: 'auto', padding: '7px 12px', borderRadius: 20, height: 36, fontSize: 12 }}
          >
            {['English', 'Spanish', 'French', 'German', 'Japanese', 'Portuguese'].map(l => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </SettingRow>
      </Section>

      {/* Privacy */}
      <Section title="Privacy" icon="shield">
        <SettingRow icon="visibility" label="Show Activity Status" description="Let teammates see when you're active">
          <Toggle checked={privacy.showActivity} onChange={() => togglePrivacy('showActivity')} />
        </SettingRow>
        <SettingRow icon="alternate_email" label="Allow @Mentions" description="Others can notify you with @mentions">
          <Toggle checked={privacy.allowMentions} onChange={() => togglePrivacy('allowMentions')} />
        </SettingRow>
        <SettingRow icon="badge" label="Show Email to Team" description="Make your email visible in your profile">
          <Toggle checked={privacy.showEmail} onChange={() => togglePrivacy('showEmail')} />
        </SettingRow>
      </Section>

      {/* Integrations */}
      <Section title="Integrations" icon="extension">
        {[
          { name: 'Slack', desc: 'Send notifications to Slack channels', icon: 'chat_bubble', connected: true },
          { name: 'GitHub', desc: 'Link pull requests to tasks', icon: 'code', connected: false },
          { name: 'Google Calendar', desc: 'Sync deadlines with Google Calendar', icon: 'event', connected: true },
          { name: 'Figma', desc: 'Attach design files to tasks', icon: 'draw', connected: false },
        ].map(app => (
          <SettingRow key={app.name} icon={app.icon} label={app.name} description={app.desc}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="chip" style={{ background: app.connected ? '#c8f5d4' : '#e7e0ec', color: app.connected ? '#146c2e' : '#49454f', fontSize: 11 }}>
                {app.connected ? 'Connected' : 'Not connected'}
              </span>
              <button className={`btn ${app.connected ? 'btn-text' : 'btn-tonal'}`} style={{ fontSize: 12, padding: '6px 12px', color: app.connected ? 'var(--md-red)' : 'var(--md-primary)' }}>
                {app.connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          </SettingRow>
        ))}
      </Section>

      {/* Danger Zone */}
      <Section title="Danger Zone" icon="warning">
        <SettingRow icon="download" label="Export Data" description="Download all your tasks and project data" danger={false}>
          <button className="btn btn-tonal" style={{ fontSize: 12, padding: '6px 14px' }}>Export CSV</button>
        </SettingRow>
        <SettingRow icon="logout" label="Sign Out" description="Sign out of your account on this device" danger>
          <button className="btn" style={{ background: '#ffdad6', color: 'var(--md-red)', fontSize: 12, padding: '6px 14px', borderRadius: 20 }} onClick={onLogout}>
            Sign Out
          </button>
        </SettingRow>
        <SettingRow icon="delete_forever" label="Delete Account" description="Permanently delete your account and all data" danger>
          <button className="btn" style={{ background: 'var(--md-red)', color: '#fff', fontSize: 12, padding: '6px 14px', borderRadius: 20 }}>
            Delete Account
          </button>
        </SettingRow>
      </Section>

      {/* Save bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 12, padding: '16px 0 32px' }}>
        {saved && (
          <span style={{ fontSize: 13, color: '#146c2e', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Icon name="check_circle" size={16} color="#146c2e" fill /> Settings saved
          </span>
        )}
        <button className="btn btn-text">Discard Changes</button>
        <button className="btn btn-filled" onClick={handleSave}>Save Settings</button>
      </div>
    </div>
  )
}
