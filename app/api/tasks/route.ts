import { NextResponse } from 'next/server'
import { readTasks, writeTasks, Task } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const userIdStr = request.headers.get('x-user-id')
    const userId = userIdStr ? parseInt(userIdStr, 10) : null

    if (!userId || isNaN(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const tasks = await readTasks()
    const userTasks = tasks.filter((t) => t.userId === userId)

    return NextResponse.json(userTasks)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const userIdStr = request.headers.get('x-user-id')
    const userId = userIdStr ? parseInt(userIdStr, 10) : null

    if (!userId || isNaN(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { title, description, category, workDate, deadline, priority, status } = body

    if (!title) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const tasks = await readTasks()
    const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1

    const newTask: Task = {
      id: newId,
      userId,
      title,
      description: description || '',
      category: category || 'General',
      workDate: workDate || new Date().toISOString().split('T')[0],
      deadline: deadline || new Date().toISOString().split('T')[0],
      priority: priority || 'Medium',
      status: status || 'To Do',
      createdAt: new Date().toISOString().split('T')[0],
    }

    tasks.push(newTask)
    await writeTasks(tasks)

    return NextResponse.json(newTask, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create task' }, { status: 500 })
  }
}
