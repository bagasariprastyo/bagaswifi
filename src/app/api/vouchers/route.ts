import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    const vouchers = await db.voucherSale.findMany({
      orderBy: {
        saleDate: 'desc'
      }
    })
    return NextResponse.json(vouchers)
  } catch (error) {
    console.error('Error fetching vouchers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vouchers' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { voucherType, price, customerName, notes } = body

    if (!voucherType || !price) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const voucher = await db.voucherSale.create({
      data: {
        voucherType,
        price,
        customerName: customerName || null,
        notes: notes || null,
        saleDate: new Date()
      }
    })

    return NextResponse.json(voucher, { status: 201 })
  } catch (error) {
    console.error('Error creating voucher:', error)
    return NextResponse.json(
      { error: 'Failed to create voucher' },
      { status: 500 }
    )
  }
}