# Sha WiFi - Manajemen Pelanggan WiFi

Aplikasi web untuk mengelola bisnis WiFi dengan fitur lengkap untuk tracking pelanggan, pembayaran bulanan, dan penjualan voucher.

## 🚀 Fitur

- **Manajemen Pelanggan**: Tambah, edit, hapus data pelanggan WiFi
- **Tracking Pembayaran**: Monitor pembayaran bulanan dengan status otomatis
- **Penjualan Voucher**: Input manual penjualan voucher WiFi
- **Notifikasi Otomatis**: Kirim reminder ke pelanggan telat bayar
- **Dashboard Analytics**: Overview statistik bisnis real-time

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: MongoDB
- **Authentication**: Custom auth system
- **Deployment**: Vercel/Netlify ready

## 📋 Prerequisites

- Node.js 18+
- MongoDB (local atau MongoDB Atlas)
- npm atau yarn

## 🚀 Setup Lokal

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd sha-wifi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file:
   ```env
   DATABASE_URL="mongodb://localhost:27017/sha-wifi"
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   ```

4. **Setup database**
   ```bash
   npm run db:generate
   npm run db:push
   ```

5. **Jalankan development server**
   ```bash
   npm run dev
   ```

6. **Buka browser**
   ```
   http://localhost:3000
   ```

## 🔐 Login Credentials

- **Username**: `bagas`
- **Password**: `24Maret@97`

## 📦 Deploy ke Production

### Vercel Deployment

1. Push ke GitHub repository
2. Connect repository ke Vercel
3. Setup environment variables di Vercel:
   - `DATABASE_URL`: MongoDB connection string
   - `NEXTAUTH_URL`: Production URL
   - `NEXTAUTH_SECRET`: Random secret key

### MongoDB Atlas Setup

1. Buat account di [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create cluster
3. Create database user
4. Get connection string
5. Add IP whitelist (0.0.0.0/0 untuk Vercel)

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── login/          # Login page
│   └── page.tsx        # Dashboard
├── components/          # React components
│   ├── ui/            # shadcn/ui components
│   └── *.tsx          # Feature components
├── lib/               # Utilities
│   ├── db.ts          # Prisma client
│   └── mongodb.ts     # MongoDB connection
└── types/             # TypeScript types
```

## 🎯 API Endpoints

- `POST /api/login-test` - User authentication
- `GET/POST /api/customers` - Customer CRUD
- `PUT/DELETE /api/customers/[id]` - Customer operations
- `GET /api/payments/status` - Payment tracking
- `POST /api/payments/mark-paid` - Mark payment as paid
- `GET/POST /api/vouchers` - Voucher sales
- `GET /api/notifications` - Notification history
- `POST /api/notifications/send` - Send notifications

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push ke branch
5. Create Pull Request

## 📄 License

MIT License

## 🆘 Troubleshooting

### Database Connection Issues
- Pastikan MongoDB running (untuk local)
- Check connection string di .env
- Verify IP whitelist (untuk MongoDB Atlas)

### Build Errors
- Run `npm run lint` untuk check code quality
- Pastikan semua dependencies terinstall
- Check TypeScript errors

### Authentication Issues
- Verify NEXTAUTH_URL sesuai dengan deployment URL
- Check NEXTAUTH_SECRET sudah di-set
- Clear browser cache/cookies