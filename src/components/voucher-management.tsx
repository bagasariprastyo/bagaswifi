'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Plus, Trash2, Calendar } from 'lucide-react'

interface VoucherSale {
  id: string
  voucherType: string
  price: number
  saleDate: string
  customerName?: string
  notes?: string
  createdAt: string
}

export function VoucherManagement() {
  const [vouchers, setVouchers] = useState<VoucherSale[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [formData, setFormData] = useState({
    voucherType: '',
    price: '',
    customerName: '',
    notes: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchVouchers()
  }, [])

  const fetchVouchers = async () => {
    try {
      const response = await fetch('/api/vouchers')
      if (response.ok) {
        const data = await response.json()
        setVouchers(data)
      }
    } catch (error) {
      console.error('Failed to fetch vouchers:', error)
      setError('Gagal memuat data voucher')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const response = await fetch('/api/vouchers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          voucherType: formData.voucherType,
          price: parseInt(formData.price),
          customerName: formData.customerName || null,
          notes: formData.notes || null
        })
      })

      if (response.ok) {
        await fetchVouchers()
        setShowAddDialog(false)
        setFormData({
          voucherType: '',
          price: '',
          customerName: '',
          notes: ''
        })
      } else {
        setError('Gagal menyimpan data voucher')
      }
    } catch (error) {
      console.error('Error saving voucher:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus penjualan voucher ini?')) return

    try {
      const response = await fetch(`/api/vouchers/${id}`, {
        method: 'DELETE'
      })

      if (response.ok) {
        await fetchVouchers()
      } else {
        setError('Gagal menghapus voucher')
      }
    } catch (error) {
      console.error('Error deleting voucher:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }

  const voucherTypes = [
    'Harian - 24 Jam',
    'Mingguan - 7 Hari',
    '2 Minggu - 14 Hari',
    'Bulanan - 30 Hari'
  ]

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

      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogTrigger asChild>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Tambah Penjualan Voucher
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Tambah Penjualan Voucher</DialogTitle>
            <DialogDescription>
              Masukkan data penjualan voucher WiFi.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="voucherType">Tipe Voucher</Label>
              <select
                id="voucherType"
                value={formData.voucherType}
                onChange={(e) => setFormData({ ...formData, voucherType: e.target.value })}
                className="w-full p-2 border rounded-md"
                required
              >
                <option value="">Pilih tipe voucher</option>
                {voucherTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Harga (Rp)</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerName">Nama Pelanggan (Opsional)</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Catatan (Opsional)</Label>
              <Input
                id="notes"
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              />
            </div>
            <Button type="submit" className="w-full">
              Simpan
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tipe Voucher</TableHead>
                <TableHead>Harga</TableHead>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Tanggal Jual</TableHead>
                <TableHead>Catatan</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vouchers.map((voucher) => (
                <TableRow key={voucher.id}>
                  <TableCell className="font-medium">{voucher.voucherType}</TableCell>
                  <TableCell>Rp {voucher.price.toLocaleString()}</TableCell>
                  <TableCell>{voucher.customerName || '-'}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(voucher.saleDate).toLocaleDateString('id-ID')}
                    </div>
                  </TableCell>
                  <TableCell>{voucher.notes || '-'}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(voucher.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {vouchers.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Belum ada data penjualan voucher
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}