import { useState, useCallback } from 'react'
import { INITIAL_PROJECTS, INITIAL_TASKS, INITIAL_NOTIFICATIONS } from '../data/constants'

export function useStore() {
  const [projects,      setProjects]      = useState(INITIAL_PROJECTS)
  const [tasks,         setTasks]         = useState(INITIAL_TASKS)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)

  // ── Projects ───────────────────────────────────────────────────────────────
  const addProject = useCallback((projectData) => {
    const newProject = { ...projectData, id: Date.now(), progress: 0 }
    setProjects(ps => [...ps, newProject])
    const notif = {
      id: Date.now() + 1,
      type: 'assign',
      text: `Project '${newProject.name}' was created`,
      time: 'Just now',
      read: false,
      icon: 'folder_open',
    }
    setNotifications(ns => [notif, ...ns])
  }, [])

  const updateProject = useCallback((projectData) => {
    setProjects(ps => ps.map(p => p.id === projectData.id ? { ...p, ...projectData } : p))
  }, [])

  // ── Tasks ──────────────────────────────────────────────────────────────────
  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
    }
    setTasks(ts => [...ts, newTask])

    const notif = {
      id: Date.now() + 1,
      type: 'assign',
      text: `New task '${newTask.title}' was created`,
      time: 'Just now',
      read: false,
      icon: 'assignment_add',
    }
    setNotifications(ns => [notif, ...ns])
  }, [])

  const updateTaskStatus = useCallback((taskId, status) => {
    setTasks(ts => ts.map(t => t.id === taskId ? { ...t, status } : t))
  }, [])

  const deleteTask = useCallback((taskId) => {
    setTasks(ts => ts.filter(t => t.id !== taskId))
  }, [])

  // ── Notifications ──────────────────────────────────────────────────────────
  const markAllRead = useCallback(() => {
    setNotifications(ns => ns.map(n => ({ ...n, read: true })))
  }, [])

  const markRead = useCallback((id) => {
    setNotifications(ns => ns.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  // ── Derived ────────────────────────────────────────────────────────────────
  const getProjectTasks = useCallback(
    (projectId) => tasks.filter(t => t.projectId === projectId),
    [tasks]
  )

  const getProjectStats = useCallback(
    (projectId) => {
      const pt = tasks.filter(t => t.projectId === projectId)
      return {
        total:   pt.length,
        done:    pt.filter(t => t.status === 'done').length,
        overdue: pt.filter(t => {
          const diff = Math.ceil((new Date(t.dueDate) - new Date()) / 86400000)
          return diff < 0 && t.status !== 'done'
        }).length,
      }
    },
    [tasks]
  )

  const unreadCount = notifications.filter(n => !n.read).length

  return {
    projects,
    tasks,
    notifications,
    unreadCount,
    addProject,
    updateProject,
    addTask,
    updateTaskStatus,
    deleteTask,
    markAllRead,
    markRead,
    getProjectTasks,
    getProjectStats,
  }
}
