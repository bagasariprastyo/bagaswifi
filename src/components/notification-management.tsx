'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { MessageSquare, Calendar, Check, X } from 'lucide-react'

interface Notification {
  id: string
  customerId: string
  customerName: string
  message: string
  sentDate: string
  isRead: boolean
}

export function NotificationManagement() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchNotifications()
  }, [])

  const fetchNotifications = async () => {
    try {
      const response = await fetch('/api/notifications')
      if (response.ok) {
        const data = await response.json()
        setNotifications(data)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
      setError('Gagal memuat data notifikasi')
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (id: string) => {
    try {
      const response = await fetch(`/api/notifications/${id}/read`, {
        method: 'PUT'
      })

      if (response.ok) {
        await fetchNotifications()
      } else {
        setError('Gagal menandai notifikasi sebagai dibaca')
      }
    } catch (error) {
      console.error('Error marking notification as read:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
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
        <h2 className="text-lg font-semibold">Riwayat Notifikasi</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline">
            Total: {notifications.length}
          </Badge>
          <Badge variant="secondary">
            Belum dibaca: {notifications.filter(n => !n.isRead).length}
          </Badge>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pelanggan</TableHead>
                <TableHead>Pesan</TableHead>
                <TableHead>Tanggal Kirim</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notifications.map((notification) => (
                <TableRow key={notification.id}>
                  <TableCell className="font-medium">{notification.customerName}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4 text-blue-500" />
                      {notification.message}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {new Date(notification.sentDate).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={notification.isRead ? "default" : "secondary"}>
                      {notification.isRead ? (
                        <>
                          <Check className="w-3 h-3 mr-1" />
                          Dibaca
                        </>
                      ) : (
                        <>
                          <X className="w-3 h-3 mr-1" />
                          Belum Dibaca
                        </>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {!notification.isRead && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Tandai Dibaca
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {notifications.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              Belum ada data notifikasi
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}