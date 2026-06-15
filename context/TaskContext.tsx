'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

export interface Task {
  id: number
  userId: number
  title: string
  description: string
  category: string
  workDate: string
  deadline: string
  priority: 'Low' | 'Medium' | 'High'
  status: 'To Do' | 'In Progress' | 'Done'
  createdAt: string
}

interface TaskContextType {
  tasks: Task[]
  addTask: (task: Omit<Task, 'id' | 'userId' | 'createdAt'>) => void
  updateTask: (id: number, task: Omit<Task, 'id' | 'userId' | 'createdAt'>) => void
  deleteTask: (id: number) => void
  completedCount: number
  totalCount: number
  isLoaded: boolean
}

const TaskContext = createContext<TaskContextType | undefined>(undefined)

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoaded, setIsLoaded] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      setTasks([])
      setIsLoaded(false)
      return
    }

    setIsLoaded(false)
    fetch('/api/tasks', {
      headers: {
        'x-user-id': user.id.toString(),
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch tasks')
        return res.json()
      })
      .then((data) => {
        setTasks(data)
        setIsLoaded(true)
      })
      .catch((err) => {
        console.error('Error loading tasks:', err)
        setTasks([])
        setIsLoaded(true)
      })
  }, [user])

  const addTask = async (task: Omit<Task, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': user.id.toString(),
        },
        body: JSON.stringify(task),
      })
      if (res.ok) {
        const newTask = await res.json()
        setTasks((prev) => [...prev, newTask])
      } else {
        console.error('Failed to add task')
      }
    } catch (err) {
      console.error('Error adding task:', err)
    }
  }

  const updateTask = async (id: number, updatedTask: Omit<Task, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return
    // Optimistic update
    const previousTasks = [...tasks]
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updatedTask } as Task : task))
    )

    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': user.id.toString(),
        },
        body: JSON.stringify(updatedTask),
      })
      if (!res.ok) {
        // Rollback
        setTasks(previousTasks)
        console.error('Failed to update task')
      }
    } catch (err) {
      // Rollback
      setTasks(previousTasks)
      console.error('Error updating task:', err)
    }
  }

  const deleteTask = async (id: number) => {
    if (!user) return
    // Optimistic update
    const previousTasks = [...tasks]
    setTasks((prev) => prev.filter((task) => task.id !== id))

    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'DELETE',
        headers: {
          'x-user-id': user.id.toString(),
        },
      })
      if (!res.ok) {
        // Rollback
        setTasks(previousTasks)
        console.error('Failed to delete task')
      }
    } catch (err) {
      // Rollback
      setTasks(previousTasks)
      console.error('Error deleting task:', err)
    }
  }

  const completedCount = tasks.filter((t) => t.status === 'Done').length
  const totalCount = tasks.length

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, completedCount, totalCount, isLoaded }}
    >
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TaskContext)
  if (!context) {
    throw new Error('useTasks must be used within TaskProvider')
  }
  return context
}
