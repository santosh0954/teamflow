import { useState } from 'react'
import { useStore } from './hooks/useStore'

import { LoginPage, SignupPage }  from './components/AuthPages'
import NavRail                    from './components/NavRail'
import TopBar                     from './components/TopBar'
import NotificationDrawer         from './components/NotificationDrawer'
import TaskDetailModal            from './components/TaskDetailModal'
import NewTaskModal               from './components/NewTaskModal'
import ProjectModal               from './components/ProjectModal'
import ProfilePage                from './components/ProfilePage'
import SettingsPage               from './components/SettingsPage'

import Dashboard    from './components/Dashboard'
import ProjectsGrid from './components/ProjectsGrid'
import KanbanBoard  from './components/KanbanBoard'
import TasksTable   from './components/TasksTable'
import TeamView     from './components/TeamView'
import CalendarView from './components/CalendarView'

export default function App() {
  // Auth state
  const [authScreen,  setAuthScreen]  = useState('login')
  const [currentUser, setCurrentUser] = useState(null)

  // UI state
  const [view,            setView]            = useState('dashboard')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedTask,    setSelectedTask]    = useState(null)
  const [showNotif,       setShowNotif]       = useState(false)
  const [showNewTask,     setShowNewTask]     = useState(false)
  const [showNewProject,  setShowNewProject]  = useState(false)
  const [searchQuery,     setSearchQuery]     = useState('')

  // Store
  const {
    projects, tasks, notifications, unreadCount,
    addProject, updateProject,
    addTask, updateTaskStatus, deleteTask,
    markAllRead, markRead,
    getProjectTasks, getProjectStats,
  } = useStore()

  // Auth
  const handleLogin  = (user) => { setCurrentUser(user); setAuthScreen(null) }
  const handleSignup = (user) => { setCurrentUser(user); setAuthScreen(null) }
  const handleLogout = ()     => { setCurrentUser(null); setAuthScreen('login') }

  if (authScreen === 'login')  return <LoginPage  onLogin={handleLogin}   onGoSignup={() => setAuthScreen('signup')} />
  if (authScreen === 'signup') return <SignupPage onSignup={handleSignup} onGoLogin={() => setAuthScreen('login')} />

  // Navigation
  const navigate = (newView) => {
    setView(newView)
    setSelectedProject(null)
    setSearchQuery('')
  }

  const openProject = (project) => {
    setSelectedProject(project)
    setView('projects')
  }

  const openTask = (task) => setSelectedTask(task)

  const handleStatusChange = (taskId, status) => {
    updateTaskStatus(taskId, status)
    setSelectedTask(prev => prev?.id === taskId ? { ...prev, status } : prev)
  }

  const renderContent = () => {
    if (view === 'profile')  return <ProfilePage tasks={tasks} projects={projects} />
    if (view === 'settings') return <SettingsPage onLogout={handleLogout} />

    if (view === 'projects' && selectedProject) {
      return (
        <KanbanBoard
          tasks={getProjectTasks(selectedProject.id)}
          onTaskClick={openTask}
          onBack={() => setSelectedProject(null)}
        />
      )
    }

    switch (view) {
      case 'dashboard':
        return <Dashboard tasks={tasks} projects={projects} getProjectStats={getProjectStats} onProjectClick={openProject} onTaskClick={openTask} />
      case 'projects':
        return <ProjectsGrid projects={projects} getProjectStats={getProjectStats} onProjectClick={openProject} />
      case 'tasks':
        return <TasksTable tasks={tasks} projects={projects} onTaskClick={openTask} searchQuery={searchQuery} />
      case 'team':
        return <TeamView tasks={tasks} />
      case 'calendar':
        return <CalendarView tasks={tasks} projects={projects} onTaskClick={openTask} />
      default:
        return null
    }
  }

  const hideFab = ['profile', 'settings'].includes(view)

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <NavRail activeView={view} onNavigate={navigate} />

      <div style={{ marginLeft: 80, flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          view={view}
          selectedProject={selectedProject}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          unreadCount={unreadCount}
          onNotifClick={() => setShowNotif(true)}
          onNewTask={() => setShowNewTask(true)}
          onNewProject={() => setShowNewProject(true)}
        />
        <main style={{ flex: 1, padding: '24px 28px', overflowY: 'auto' }}>
          {renderContent()}
        </main>
      </div>

      {!hideFab && (
        <button className="fab" onClick={() => setShowNewTask(true)} title="New Task">
          <span className="material-symbols-rounded" style={{ fontSize: 28, color: '#fff' }}>add</span>
        </button>
      )}

      {showNotif     && <NotificationDrawer notifications={notifications} onClose={() => setShowNotif(false)} onMarkAll={markAllRead} onMarkRead={markRead} />}
      {selectedTask  && <TaskDetailModal task={selectedTask} onClose={() => setSelectedTask(null)} onStatusChange={handleStatusChange} onDelete={deleteTask} />}
      {showNewTask   && <NewTaskModal projects={projects} onClose={() => setShowNewTask(false)} onSave={addTask} />}
      {showNewProject && <ProjectModal onClose={() => setShowNewProject(false)} onSave={addProject} />}
    </div>
  )
}
