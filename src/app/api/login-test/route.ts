import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { username, password } = body

    if (username === 'bagas' && password === '24Maret@97') {
      return NextResponse.json({
        success: true,
        user: {
          id: '1',
          username: 'bagas',
          name: 'Admin Sha WiFi',
          role: 'admin'
        }
      })
    } else {
      return NextResponse.json({
        success: false,
        error: 'Username atau password salah'
      }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: 'Terjadi kesalahan server'
    }, { status: 500 })
  }
}