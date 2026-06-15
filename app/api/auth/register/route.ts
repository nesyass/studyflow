import { NextResponse } from 'next/server'
import { readUsers, writeUsers, User } from '@/lib/db'
import crypto from 'crypto'

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, name, password } = body

    if (!username || !name || !password) {
      return NextResponse.json(
        { error: 'Semua field wajib diisi' },
        { status: 400 }
      )
    }

    const normalizedUsername = username.trim().toLowerCase()
    const users = await readUsers()

    const exists = users.some((u) => u.username === normalizedUsername)
    if (exists) {
      return NextResponse.json(
        { error: 'Username sudah digunakan' },
        { status: 400 }
      )
    }

    const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1
    const passwordHash = hashPassword(password)

    const newUser: User = {
      id: newId,
      username: normalizedUsername,
      name: name.trim(),
      passwordHash,
    }

    users.push(newUser)
    await writeUsers(users)

    return NextResponse.json(
      {
        success: true,
        user: {
          id: newUser.id,
          username: newUser.username,
          name: newUser.name,
        },
      },
      { status: 201 }
    )
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Gagal melakukan registrasi' },
      { status: 500 }
    )
  }
}
