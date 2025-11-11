import clientPromise from '@/lib/mongodb'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Check if we have MongoDB connection
    if (!process.env.DATABASE_URL || process.env.DATABASE_URL.includes('localhost:27017')) {
      return NextResponse.json({ 
        success: true, 
        message: 'Using mock database for development',
        database: 'mock',
        note: 'Set up MongoDB Atlas for production deployment'
      })
    }

    const client = await clientPromise
    const db = client.db('sha-wifi')
    
    // Test connection
    await db.admin().ping()
    
    return NextResponse.json({ 
      success: true, 
      message: 'MongoDB connection successful',
      database: 'sha-wifi'
    })
  } catch (error) {
    console.error('Database connection error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to connect to database',
        details: error instanceof Error ? error.message : 'Unknown error',
        note: 'Using mock database for development'
      },
      { status: 500 }
    )
  }
}