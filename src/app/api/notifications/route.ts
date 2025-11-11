import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const notifications = await db.notification.findMany({
      include: {
        customer: {
          select: {
            id: true,
            name: true,
            phone: true
          }
        }
      },
      orderBy: {
        sentDate: 'desc'
      }
    })

    const formattedNotifications = notifications.map(notification => ({
      id: notification.id,
      customerId: notification.customerId,
      customerName: notification.customer.name,
      message: notification.message,
      sentDate: notification.sentDate,
      isRead: notification.isRead
    }))

    return NextResponse.json(formattedNotifications)
  } catch (error) {
    console.error('Error fetching notifications:', error)
    return NextResponse.json(
      { error: 'Failed to fetch notifications' },
      { status: 500 }
    )
  }
}