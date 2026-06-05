// ── Members ──────────────────────────────────────────────────────────────────
export const MEMBERS = [
  { id: 1, name: 'Aisha Khan',    initials: 'AK', color: '#e8def8', text: '#6750a4', role: 'Product Lead' },
  { id: 2, name: 'Marcus Chen',   initials: 'MC', color: '#d3e4ff', text: '#004c8c', role: 'Dev Lead' },
  { id: 3, name: 'Sofia Reyes',   initials: 'SR', color: '#c8f5d4', text: '#146c2e', role: 'Designer' },
  { id: 4, name: 'James Osei',    initials: 'JO', color: '#ffdcba', text: '#7d3c00', role: 'Backend Dev' },
  { id: 5, name: 'Priya Nair',    initials: 'PN', color: '#ffdad6', text: '#ba1a1a', role: 'Frontend Dev' },
]

// ── Projects ──────────────────────────────────────────────────────────────────
export const INITIAL_PROJECTS = [
  {
    id: 1,
    name: 'Nexus Mobile App',
    color: '#6750a4',
    icon: 'smartphone',
    description: 'Cross-platform mobile app for enterprise teams',
    dueDate: '2026-04-15',
    progress: 62,
    status: 'active',
    members: [1, 2, 3, 5],
  },
  {
    id: 2,
    name: 'Atlas Design System',
    color: '#146c2e',
    icon: 'palette',
    description: 'Unified component library and design tokens',
    dueDate: '2026-03-28',
    progress: 88,
    status: 'active',
    members: [3, 5],
  },
  {
    id: 3,
    name: 'Beacon Analytics',
    color: '#7d3c00',
    icon: 'analytics',
    description: 'Real-time data pipeline and dashboard suite',
    dueDate: '2026-06-01',
    progress: 31,
    status: 'active',
    members: [2, 4, 1],
  },
]

// ── Tasks ─────────────────────────────────────────────────────────────────────
export const INITIAL_TASKS = [
  {
    id: 1, projectId: 1,
    title: 'Design onboarding flow',
    assignedBy: 1, assignedTo: 3,
    priority: 'high', status: 'in_progress',
    dueDate: '2026-03-05', duration: 5,
    tags: ['Design', 'UX'],
    description: 'Create wireframes and hi-fi screens for the onboarding experience.',
    createdAt: '2026-02-10',
  },
  {
    id: 2, projectId: 1,
    title: 'Implement auth module',
    assignedBy: 2, assignedTo: 5,
    priority: 'critical', status: 'todo',
    dueDate: '2026-02-28', duration: 8,
    tags: ['Dev', 'Auth'],
    description: 'OAuth2 + biometric authentication for mobile.',
    createdAt: '2026-02-12',
  },
  {
    id: 3, projectId: 1,
    title: 'API integration — notifications',
    assignedBy: 1, assignedTo: 4,
    priority: 'medium', status: 'in_progress',
    dueDate: '2026-03-10', duration: 3,
    tags: ['Backend'],
    description: 'Push notification service integration.',
    createdAt: '2026-02-14',
  },
  {
    id: 4, projectId: 1,
    title: 'Beta testing round 1',
    assignedBy: 2, assignedTo: 2,
    priority: 'low', status: 'todo',
    dueDate: '2026-03-20', duration: 7,
    tags: ['QA'],
    description: 'Internal beta with 20 users.',
    createdAt: '2026-02-18',
  },
  {
    id: 5, projectId: 2,
    title: 'Token documentation',
    assignedBy: 3, assignedTo: 3,
    priority: 'medium', status: 'done',
    dueDate: '2026-02-20', duration: 2,
    tags: ['Docs'],
    description: 'Document all color and spacing tokens.',
    createdAt: '2026-02-01',
  },
  {
    id: 6, projectId: 2,
    title: 'Button component variants',
    assignedBy: 3, assignedTo: 5,
    priority: 'high', status: 'done',
    dueDate: '2026-02-22', duration: 3,
    tags: ['Dev', 'Design'],
    description: 'All 6 Material button variants with states.',
    createdAt: '2026-02-05',
  },
  {
    id: 7, projectId: 3,
    title: 'Data ingestion pipeline',
    assignedBy: 4, assignedTo: 4,
    priority: 'critical', status: 'in_progress',
    dueDate: '2026-03-15', duration: 14,
    tags: ['Backend', 'Data'],
    description: 'Kafka-based event ingestion pipeline with retries.',
    createdAt: '2026-02-08',
  },
  {
    id: 8, projectId: 3,
    title: 'Dashboard wireframes',
    assignedBy: 1, assignedTo: 3,
    priority: 'medium', status: 'todo',
    dueDate: '2026-03-25', duration: 4,
    tags: ['Design'],
    description: 'Charts and KPI layout for analytics dashboard.',
    createdAt: '2026-02-20',
  },
]

// ── Notifications ─────────────────────────────────────────────────────────────
export const INITIAL_NOTIFICATIONS = [
  { id: 1, type: 'assign',  text: "Marcus Chen assigned you to 'Implement auth module'", time: '5m ago',   read: false, icon: 'assignment_ind' },
  { id: 2, type: 'due',     text: "'API integration' is due in 2 days",                  time: '1h ago',   read: false, icon: 'alarm' },
  { id: 3, type: 'comment', text: "Aisha Khan commented on 'Beta testing round 1'",      time: '3h ago',   read: false, icon: 'chat' },
  { id: 4, type: 'done',    text: "'Button component variants' was marked complete",      time: 'Yesterday', read: true, icon: 'check_circle' },
  { id: 5, type: 'assign',  text: 'You were added to Beacon Analytics project',          time: 'Yesterday', read: true, icon: 'group_add' },
]

// ── Priority / Status Maps ────────────────────────────────────────────────────
export const PRIORITY_MAP = {
  critical: { label: 'Critical', bg: '#ffdad6', color: '#ba1a1a' },
  high:     { label: 'High',     bg: '#ffdcba', color: '#7d3c00' },
  medium:   { label: 'Medium',   bg: '#d3e4ff', color: '#004c8c' },
  low:      { label: 'Low',      bg: '#e8def8', color: '#6750a4' },
}

export const STATUS_MAP = {
  todo:        { label: 'To Do',       bg: '#e7e0ec', color: '#49454f' },
  in_progress: { label: 'In Progress', bg: '#d3e4ff', color: '#004c8c' },
  done:        { label: 'Done',        bg: '#c8f5d4', color: '#146c2e' },
  blocked:     { label: 'Blocked',     bg: '#ffdad6', color: '#ba1a1a' },
}

export const STATUS_COLUMNS = [
  { id: 'todo',        label: 'To Do',       color: '#49454f', bg: '#e7e0ec' },
  { id: 'in_progress', label: 'In Progress', color: '#004c8c', bg: '#d3e4ff' },
  { id: 'done',        label: 'Done',        color: '#146c2e', bg: '#c8f5d4' },
  { id: 'blocked',     label: 'Blocked',     color: '#ba1a1a', bg: '#ffdad6' },
]

// ── Helpers ───────────────────────────────────────────────────────────────────
export const getMember   = (id)  => MEMBERS.find(m => m.id === id)
export const daysUntil   = (str) => Math.ceil((new Date(str) - new Date()) / 86400000)
export const fmtDate     = (str, opts = { month: 'short', day: 'numeric' }) =>
  str ? new Date(str).toLocaleDateString('en-US', opts) : '—'
