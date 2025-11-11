import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customers, message } = body

    if (!customers || !Array.isArray(customers) || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create notifications for each customer
    const notifications = await Promise.all(
      customers.map((customerId: string) =>
        db.notification.create({
          data: {
            customerId,
            message,
            sentDate: new Date()
          }
        })
      )
    )

    // In a real implementation, you would integrate with an SMS gateway or WhatsApp API
    // For now, we'll just log the notifications
    console.log(`Sending "${message}" to ${customers.length} customers`)
    
    // Get customer details for logging
    const customerDetails = await db.customer.findMany({
      where: {
        id: {
          in: customers
        }
      },
      select: {
        id: true,
        name: true,
        phone: true
      }
    })

    customerDetails.forEach(customer => {
      console.log(`Notification sent to: ${customer.name} (${customer.phone || 'no phone'}) - "${message}"`)
    })

    return NextResponse.json({
      message: 'Notifications sent successfully',
      count: notifications.length,
      notifications
    })
  } catch (error) {
    console.error('Error sending notifications:', error)
    return NextResponse.json(
      { error: 'Failed to send notifications' },
      { status: 500 }
    )
  }
}