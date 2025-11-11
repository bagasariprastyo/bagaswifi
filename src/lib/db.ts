import { PrismaClient } from '@prisma/client'

// For development without MongoDB, we'll use in-memory storage
let mockData = {
  customers: [],
  payments: [],
  vouchers: [],
  notifications: []
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// Check if we have MongoDB connection
const hasMongoDB = process.env.DATABASE_URL && 
  !process.env.DATABASE_URL.includes('localhost:27017')

export const db = hasMongoDB && globalForPrisma.prisma ? 
  globalForPrisma.prisma : 
  createMockDb()

function createMockDb() {
  console.log('Using mock database for development')
  
  return {
    customer: {
      findMany: async () => mockData.customers,
      findUnique: async ({ where }: any) => 
        mockData.customers.find((c: any) => c.id === where.id),
      create: async ({ data }: any) => {
        const newCustomer = { ...data, id: Date.now().toString(), createdAt: new Date(), updatedAt: new Date() }
        mockData.customers.push(newCustomer)
        return newCustomer
      },
      update: async ({ where, data }: any) => {
        const index = mockData.customers.findIndex((c: any) => c.id === where.id)
        if (index !== -1) {
          mockData.customers[index] = { ...mockData.customers[index], ...data, updatedAt: new Date() }
          return mockData.customers[index]
        }
        throw new Error('Customer not found')
      },
      delete: async ({ where }: any) => {
        const index = mockData.customers.findIndex((c: any) => c.id === where.id)
        if (index !== -1) {
          mockData.customers.splice(index, 1)
          return { id: where.id }
        }
        throw new Error('Customer not found')
      },
      count: async () => mockData.customers.length
    },
    payment: {
      findMany: async () => mockData.payments,
      create: async ({ data }: any) => {
        const newPayment = { ...data, id: Date.now().toString(), createdAt: new Date(), updatedAt: new Date() }
        mockData.payments.push(newPayment)
        return newPayment
      },
      findFirst: async ({ where }: any) => 
        mockData.payments.find((p: any) => 
          where.customerId === p.customerId && 
          where.month === p.month && 
          where.year === p.year
        )
    },
    voucherSale: {
      findMany: async () => mockData.vouchers,
      create: async ({ data }: any) => {
        const newVoucher = { ...data, id: Date.now().toString(), createdAt: new Date(), updatedAt: new Date() }
        mockData.vouchers.push(newVoucher)
        return newVoucher
      },
      delete: async ({ where }: any) => {
        const index = mockData.vouchers.findIndex((v: any) => v.id === where.id)
        if (index !== -1) {
          mockData.vouchers.splice(index, 1)
          return { id: where.id }
        }
        throw new Error('Voucher not found')
      },
      count: async () => mockData.vouchers.length
    },
    notification: {
      findMany: async () => mockData.notifications,
      create: async ({ data }: any) => {
        const newNotification = { ...data, id: Date.now().toString(), createdAt: new Date() }
        mockData.notifications.push(newNotification)
        return newNotification
      },
      update: async ({ where, data }: any) => {
        const index = mockData.notifications.findIndex((n: any) => n.id === where.id)
        if (index !== -1) {
          mockData.notifications[index] = { ...mockData.notifications[index], ...data }
          return mockData.notifications[index]
        }
        throw new Error('Notification not found')
      }
    },
    user: {
      findUnique: async ({ where }: any) => null
    }
  }
}

if (process.env.NODE_ENV !== 'production' && hasMongoDB) {
  globalForPrisma.prisma = new PrismaClient({
    log: ['query'],
  })
}