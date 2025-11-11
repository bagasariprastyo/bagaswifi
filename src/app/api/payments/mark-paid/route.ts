import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { customerId, month, year } = body

    if (!customerId || !month || !year) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get customer details
    const customer = await db.customer.findUnique({
      where: { id: customerId }
    })

    if (!customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      )
    }

    // Check if payment already exists
    const existingPayment = await db.payment.findFirst({
      where: {
        customerId,
        month,
        year
      }
    })

    if (existingPayment) {
      // Update existing payment
      const updatedPayment = await db.payment.update({
        where: { id: existingPayment.id },
        data: {
          status: 'paid',
          paymentDate: new Date()
        }
      })
      return NextResponse.json(updatedPayment)
    } else {
      // Create new payment
      const newPayment = await db.payment.create({
        data: {
          customerId,
          amount: customer.monthlyFee,
          paymentDate: new Date(),
          month,
          year,
          status: 'paid'
        }
      })
      return NextResponse.json(newPayment)
    }
  } catch (error) {
    console.error('Error marking payment as paid:', error)
    return NextResponse.json(
      { error: 'Failed to mark payment as paid' },
      { status: 500 }
    )
  }
}