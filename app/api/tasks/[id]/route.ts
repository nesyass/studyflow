import { NextResponse } from 'next/server'
import { readTasks, writeTasks, Task } from '@/lib/db'

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userIdStr = request.headers.get('x-user-id')
    const userId = userIdStr ? parseInt(userIdStr, 10) : null

    if (!userId || isNaN(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const resolvedParams = await params
    const id = parseInt(resolvedParams.id, 10)
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }

    const body = await request.json()
    const tasks = await readTasks()
    const taskIndex = tasks.findIndex((t) => t.id === id && t.userId === userId)

    if (taskIndex === -1) {
      return NextResponse.json({ error: 'Task not found or unauthorized' }, { status: 404 })
    }

    const updatedTask: Task = {
      ...tasks[taskIndex],
      ...body,
      id,
      userId, // keep user ownership
    }

    tasks[taskIndex] = updatedTask
    await writeTasks(tasks)

    return NextResponse.json(updatedTask)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update task' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userIdStr = request.headers.get('x-user-id')
    const userId = userIdStr ? parseInt(userIdStr, 10) : null

    if (!userId || isNaN(userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const resolvedParams = await params
    const id = parseInt(resolvedParams.id, 10)
    if (isNaN(id)) {
      return NextResponse.json({ error: 'Invalid ID' }, { status: 400 })
    }

    const tasks = await readTasks()
    
    // Check if task exists and belongs to user
    const taskExists = tasks.some((t) => t.id === id && t.userId === userId)
    if (!taskExists) {
      return NextResponse.json({ error: 'Task not found or unauthorized' }, { status: 404 })
    }

    const filteredTasks = tasks.filter((t) => !(t.id === id && t.userId === userId))
    await writeTasks(filteredTasks)
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete task' }, { status: 500 })
  }
}
