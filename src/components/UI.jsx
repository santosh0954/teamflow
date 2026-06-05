import { PRIORITY_MAP, STATUS_MAP, getMember } from '../data/constants'

// ── Icon ──────────────────────────────────────────────────────────────────────
export function Icon({ name, size = 22, fill = false, color, style }) {
  return (
    <span
      className={`material-symbols-rounded${fill ? ' icon-fill' : ''}`}
      style={{ fontSize: size, color: color || 'inherit', lineHeight: 1, ...style }}
    >
      {name}
    </span>
  )
}

// ── Avatar ────────────────────────────────────────────────────────────────────
export function Avatar({ memberId, size = 36, style }) {
  const m = getMember(memberId)
  if (!m) return null
  return (
    <div
      style={{
        width: size, height: size, borderRadius: '50%',
        background: m.color, color: m.text,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.33, fontWeight: 700, flexShrink: 0, ...style,
      }}
    >
      {m.initials}
    </div>
  )
}

// ── AvatarStack ───────────────────────────────────────────────────────────────
export function AvatarStack({ memberIds = [] }) {
  const visible = memberIds.slice(0, 4)
  const extra   = memberIds.length - visible.length
  return (
    <div className="avatar-stack">
      {visible.map(id => {
        const m = getMember(id)
        return m ? (
          <div
            key={id}
            className="av-item"
            style={{ background: m.color, color: m.text }}
          >
            {m.initials}
          </div>
        ) : null
      })}
      {extra > 0 && (
        <div className="av-item" style={{ background: '#e7e0ec', color: '#49454f' }}>
          +{extra}
        </div>
      )}
    </div>
  )
}

// ── PriorityChip ──────────────────────────────────────────────────────────────
export function PriorityChip({ priority }) {
  const c = PRIORITY_MAP[priority] || PRIORITY_MAP.low
  return (
    <span className="chip" style={{ background: c.bg, color: c.color }}>
      {c.label}
    </span>
  )
}

// ── StatusChip ────────────────────────────────────────────────────────────────
export function StatusChip({ status }) {
  const c = STATUS_MAP[status] || STATUS_MAP.todo
  return (
    <span className="chip" style={{ background: c.bg, color: c.color }}>
      {c.label}
    </span>
  )
}

// ── ProgressBar ───────────────────────────────────────────────────────────────
export function ProgressBar({ value = 0, color = '#6750a4' }) {
  return (
    <div className="progress-track">
      <div
        className="progress-indicator"
        style={{ width: `${value}%`, background: color }}
      />
    </div>
  )
}

// ── SectionLabel ──────────────────────────────────────────────────────────────
export function SectionLabel({ children }) {
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--md-on-surface-variant)',
        textTransform: 'uppercase',
        letterSpacing: '0.09em',
        display: 'block',
        marginBottom: 8,
      }}
    >
      {children}
    </span>
  )
}

// ── Divider ───────────────────────────────────────────────────────────────────
export function Divider({ vertical = false, style }) {
  return (
    <div
      style={{
        background: 'var(--md-outline)',
        ...(vertical
          ? { width: 1, alignSelf: 'stretch' }
          : { height: 1, width: '100%' }),
        ...style,
      }}
    />
  )
}
