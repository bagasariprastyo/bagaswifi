'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { CheckCircle, XCircle, Clock, MessageSquare } from 'lucide-react'

interface CustomerPayment {
  id: string
  name: string
  phone?: string
  monthlyFee: number
  dueDate: number
  isActive: boolean
  paymentStatus: 'paid' | 'unpaid' | 'overdue'
  paymentDate?: string
  daysOverdue?: number
}

export function PaymentTracking() {
  const [customers, setCustomers] = useState<CustomerPayment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [showNotificationDialog, setShowNotificationDialog] = useState(false)
  const [overdueCustomers, setOverdueCustomers] = useState<CustomerPayment[]>([])

  useEffect(() => {
    fetchPaymentStatus()
  }, [selectedMonth, selectedYear])

  const fetchPaymentStatus = async () => {
    try {
      const response = await fetch(`/api/payments/status?month=${selectedMonth}&year=${selectedYear}`)
      if (response.ok) {
        const data = await response.json()
        setCustomers(data)
        
        // Filter overdue customers for notifications
        const overdue = data.filter((customer: CustomerPayment) => 
          customer.isActive && customer.paymentStatus === 'overdue'
        )
        setOverdueCustomers(overdue)
      }
    } catch (error) {
      console.error('Failed to fetch payment status:', error)
      setError('Gagal memuat status pembayaran')
    } finally {
      setLoading(false)
    }
  }

  const markAsPaid = async (customerId: string) => {
    try {
      const response = await fetch(`/api/payments/mark-paid`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerId,
          month: selectedMonth,
          year: selectedYear
        })
      })

      if (response.ok) {
        await fetchPaymentStatus()
      } else {
        setError('Gagal menandai pembayaran')
      }
    } catch (error) {
      console.error('Error marking payment:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }

  const sendNotifications = async () => {
    try {
      const response = await fetch('/api/notifications/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customers: overdueCustomers.map(c => c.id),
          message: 'Wifi nggih'
        })
      })

      if (response.ok) {
        setShowNotificationDialog(false)
        // Show success message
      } else {
        setError('Gagal mengirim notifikasi')
      }
    } catch (error) {
      console.error('Error sending notifications:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-3 h-3 mr-1" />Lunas</Badge>
      case 'overdue':
        return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" />Terlambat</Badge>
      case 'unpaid':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />Belum Bayar</Badge>
      default:
        return <Badge variant="outline">Tidak Diketahui</Badge>
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div>
            <Label htmlFor="month">Bulan</Label>
            <select
              id="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
              className="ml-2 p-2 border rounded-md"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {new Date(2000, i, 1).toLocaleDateString('id-ID', { month: 'long' })}
                </option>
              ))}
            </select>
          </div>
          <div>
            <Label htmlFor="year">Tahun</Label>
            <select
              id="year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="ml-2 p-2 border rounded-md"
            >
              {Array.from({ length: 3 }, (_, i) => (
                <option key={i} value={new Date().getFullYear() - 1 + i}>
                  {new Date().getFullYear() - 1 + i}
                </option>
              ))}
            </select>
          </div>
        </div>
        
        {overdueCustomers.length > 0 && (
          <Dialog open={showNotificationDialog} onOpenChange={setShowNotificationDialog}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Kirim Notifikasi ({overdueCustomers.length})
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Kirim Notifikasi ke Pelanggan Terlambat</DialogTitle>
                <DialogDescription>
                  Kirim pesan "Wifi nggih" ke {overdueCustomers.length} pelanggan yang terlambat bayar.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {overdueCustomers.map((customer) => (
                    <div key={customer.id} className="flex items-center space-x-2">
                      <Checkbox checked disabled />
                      <Label>{customer.name} - {customer.daysOverdue} hari terlambat</Label>
                    </div>
                  ))}
                </div>
                <Button onClick={sendNotifications} className="w-full">
                  Kirim Notifikasi
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Pelanggan</TableHead>
                <TableHead>Biaya Bulanan</TableHead>
                <TableHead>Jatuh Tempo</TableHead>
                <TableHead>Status Pembayaran</TableHead>
                <TableHead>Tanggal Bayar</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">
                    <div>
                      {customer.name}
                      {!customer.isActive && (
                        <Badge variant="secondary" className="ml-2">Non-aktif</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>Rp {customer.monthlyFee.toLocaleString()}</TableCell>
                  <TableCell>Tanggal {customer.dueDate}</TableCell>
                  <TableCell>
                    {getStatusBadge(customer.paymentStatus)}
                    {customer.daysOverdue && customer.daysOverdue > 0 && (
                      <div className="text-xs text-red-600 mt-1">
                        {customer.daysOverdue} hari terlambat
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {customer.paymentDate 
                      ? new Date(customer.paymentDate).toLocaleDateString('id-ID')
                      : '-'
                    }
                  </TableCell>
                  <TableCell>
                    {customer.paymentStatus !== 'paid' && customer.isActive && (
                      <Button
                        size="sm"
                        onClick={() => markAsPaid(customer.id)}
                      >
                        Tandai Lunas
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {customers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Tidak ada data pelanggan untuk periode ini
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}