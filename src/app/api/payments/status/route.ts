import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const month = parseInt(searchParams.get('month') || '0')
    const year = parseInt(searchParams.get('year') || '0')
    
    if (!month || !year) {
      return NextResponse.json(
        { error: 'Month and year are required' },
        { status: 400 }
      )
    }

    const now = new Date()
    const currentDate = now.getDate()

    // Get all customers with their payment status for the specified month
    const customers = await db.customer.findMany({
      include: {
        payments: {
          where: {
            month,
            year
          }
        }
      }
    })

    const customerPaymentStatus = customers.map(customer => {
      const payment = customer.payments[0]
      const dueDate = customer.dueDate
      const isOverdue = currentDate > dueDate && !payment
      const daysOverdue = isOverdue ? currentDate - dueDate : 0

      return {
        id: customer.id,
        name: customer.name,
        phone: customer.phone,
        monthlyFee: customer.monthlyFee,
        dueDate: customer.dueDate,
        isActive: customer.isActive,
        paymentStatus: payment ? 'paid' : (isOverdue ? 'overdue' : 'unpaid'),
        paymentDate: payment?.paymentDate,
        daysOverdue
      }
    })

    return NextResponse.json(customerPaymentStatus)
  } catch (error) {
    console.error('Error fetching payment status:', error)
    return NextResponse.json(
      { error: 'Failed to fetch payment status' },
      { status: 500 }
    )
  }
}