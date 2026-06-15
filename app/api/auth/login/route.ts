import { NextResponse } from 'next/server'
import { readUsers } from '@/lib/db'
import crypto from 'crypto'

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex')
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password } = body

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username dan password wajib diisi' },
        { status: 400 }
      )
    }

    const normalizedUsername = username.trim().toLowerCase()
    const users = await readUsers()

    const user = users.find((u) => u.username === normalizedUsername)
    if (!user) {
      return NextResponse.json(
        { error: 'Username atau password salah' },
        { status: 400 }
      )
    }

    const hash = hashPassword(password)
    if (user.passwordHash !== hash) {
      return NextResponse.json(
        { error: 'Username atau password salah' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        name: user.name,
      },
    })
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Gagal melakukan login' },
      { status: 500 }
    )
  }
}
