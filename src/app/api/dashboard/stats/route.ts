import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const now = new Date()
    const currentMonth = now.getMonth() + 1
    const currentYear = now.getFullYear()
    const currentDate = now.getDate()

    // Get total customers
    const totalCustomers = await db.customer.count()
    
    // Get active customers
    const activeCustomers = await db.customer.count({
      where: { isActive: true }
    })

    // Get monthly revenue from paid payments this month
    const monthlyPayments = await db.payment.findMany({
      where: {
        month: currentMonth,
        year: currentYear,
        status: 'paid'
      },
      include: {
        customer: true
      }
    })
    
    const monthlyRevenue = monthlyPayments.reduce((sum, payment) => sum + payment.amount, 0)

    // Get overdue payments (customers whose due date has passed this month and haven't paid)
    const overduePayments = await db.customer.count({
      where: {
        isActive: true,
        dueDate: {
          lt: currentDate
        },
        payments: {
          none: {
            month: currentMonth,
            year: currentYear,
            status: 'paid'
          }
        }
      }
    })

    // Get unpaid this month
    const unpaidThisMonth = await db.customer.count({
      where: {
        isActive: true,
        payments: {
          none: {
            month: currentMonth,
            year: currentYear,
            status: 'paid'
          }
        }
      }
    })

    // Get voucher sales this month
    const voucherSalesThisMonth = await db.voucherSale.count({
      where: {
        saleDate: {
          gte: new Date(currentYear, currentMonth - 1, 1),
          lt: new Date(currentYear, currentMonth, 1)
        }
      }
    })

    const stats = {
      totalCustomers,
      activeCustomers,
      monthlyRevenue,
      overduePayments,
      unpaidThisMonth,
      voucherSalesThisMonth
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard stats' },
      { status: 500 }
    )
  }
}