import fs from 'fs/promises'
import path from 'path'

export interface User {
  id: number
  username: string
  passwordHash: string
  name: string
}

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

const DATA_DIR = path.join(process.cwd(), 'data')
const TASKS_FILE = path.join(DATA_DIR, 'tasks.json')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

const DUMMY_TASKS: Omit<Task, 'id' | 'userId' | 'createdAt'>[] = [
  {
    title: 'Revisi Paper Conference',
    description: 'Perbaiki bagian result dan false alarm analysis',
    category: 'Tugas Akhir',
    workDate: '2026-06-12',
    deadline: '2026-06-17',
    priority: 'High',
    status: 'In Progress',
  },
  {
    title: 'Kerjakan Laporan VA',
    description: 'Laporan untuk kelas Virtual Assistant',
    category: 'Tugas Kuliah',
    workDate: '2026-06-11',
    deadline: '2026-06-15',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    title: 'Update CV Magang',
    description: 'Update CV terbaru untuk aplikasi magang',
    category: 'Personal',
    workDate: '2026-06-14',
    deadline: '2026-06-20',
    priority: 'Low',
    status: 'To Do',
  },
  {
    title: 'Baca Chapter 5 Database',
    description: 'Baca bab 5 tentang query optimization',
    category: 'Tugas Kuliah',
    workDate: '2026-06-11',
    deadline: '2026-06-12',
    priority: 'Medium',
    status: 'Done',
  },
  {
    title: 'Project UTS Pemrog Lanjut',
    description: 'Implementasi sistem reservasi cafe',
    category: 'Tugas Kuliah',
    workDate: '2026-06-11',
    deadline: '2026-06-18',
    priority: 'High',
    status: 'In Progress',
  },
]

export async function readUsers(): Promise<User[]> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    try {
      const data = await fs.readFile(USERS_FILE, 'utf-8')
      if (!data.trim()) return []
      return JSON.parse(data) as User[]
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        await writeUsers([])
        return []
      }
      throw error
    }
  } catch (error) {
    console.error('Error reading users database:', error)
    return []
  }
}

export async function writeUsers(users: User[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    const data = JSON.stringify(users, null, 2)
    await fs.writeFile(USERS_FILE, data, 'utf-8')
  } catch (error) {
    console.error('Error writing users database:', error)
    throw error
  }
}

export async function readTasks(): Promise<Task[]> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    try {
      const data = await fs.readFile(TASKS_FILE, 'utf-8')
      if (!data.trim()) return []
      return JSON.parse(data) as Task[]
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        await writeTasks([])
        return []
      }
      throw error
    }
  } catch (error) {
    console.error('Error reading tasks database:', error)
    return []
  }
}

export async function writeTasks(tasks: Task[]): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    const data = JSON.stringify(tasks, null, 2)
    await fs.writeFile(TASKS_FILE, data, 'utf-8')
  } catch (error) {
    console.error('Error writing tasks database:', error)
    throw error
  }
}

export async function createSampleTasksForUser(userId: number): Promise<void> {
  try {
    const tasks = await readTasks()
    const startId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1
    
    const newTasks: Task[] = DUMMY_TASKS.map((t, idx) => ({
      ...t,
      id: startId + idx,
      userId,
      createdAt: new Date().toISOString().split('T')[0],
    }))

    tasks.push(...newTasks)
    await writeTasks(tasks)
  } catch (error) {
    console.error('Error creating sample tasks for user:', error)
  }
}
