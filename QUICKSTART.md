# Sha WiFi - Quick Start Guide

## 🚀 Super Quick Setup (5 Minutes)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd sha-wifi
npm install
```

### 2. Environment Setup
```bash
cp .env.example .env
```

Edit `.env`:
```env
# For development (mock database)
DATABASE_URL="mongodb://localhost:27017/sha-wifi"

# For production (MongoDB Atlas)
# DATABASE_URL="mongodb+srv://user:pass@cluster.mongodb.net/sha-wifi?retryWrites=true&w=majority"

NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=sha-wifi-secret-key-2024
```

### 3. Run Development
```bash
npm run dev
```

### 4. Open Browser
```
http://localhost:3000
```

**Login**: `bagas` / `24Maret@97`

---

## 🌐 Production Deploy (Vercel)

### 1. Push to GitHub
```bash
git add .
git commit -m "Ready for production"
git push origin main
```

### 2. Deploy to Vercel
1. Import repo ke [Vercel](https://vercel.com)
2. Set environment variables:
   - `DATABASE_URL`: MongoDB Atlas connection string
   - `NEXTAUTH_URL`: Production URL
   - `NEXTAUTH_SECRET`: Random secret
3. Click Deploy

### 3. MongoDB Atlas Setup
1. Create free cluster di [MongoDB Atlas](https://mongodb.com/atlas)
2. Add database user
3. Whitelist IP: `0.0.0.0/0`
4. Copy connection string

---

## 📱 Features Overview

| Feature | Description |
|---------|-------------|
| 👥 **Pelanggan** | Tambah, edit, hapus pelanggan WiFi |
| 💳 **Pembayaran** | Track pembayaran bulanan otomatis |
| 🎫 **Voucher** | Input penjualan voucher manual |
| 📱 **Notifikasi** | Kirim reminder ke pelanggan telat |
| 📊 **Dashboard** | Analytics dan overview bisnis |

---

## 🔧 Common Issues & Solutions

### ❌ "Server Error" pada Login
**Solution**: Aplikasi menggunakan mock database untuk development. Ini normal!

### ❌ "MongoDB Connection Failed"
**Solution**: Untuk development, abaikan error ini. Production memerlukan MongoDB Atlas.

### ❌ "Build Failed" pada Deploy
**Solution**: 
```bash
npm run lint
npm run build
```

---

## 🎯 Next Steps

1. **Customize** aplikasi dengan branding Anda
2. **Setup** MongoDB Atlas untuk production
3. **Deploy** ke Vercel/Netlify
4. **Monitor** dengan analytics tools
5. **Scale** dengan fitur tambahan

---

**Need Help?** 📧 Check `DEPLOYMENT.md` untuk detailed instructions.