# 🚀 Panduan Lengkap Deploy ke Vercel & MongoDB Atlas

## 📋 Daftar Isi
1. [Setup MongoDB Atlas](#1-setup-mongodb-atlas)
2. [Setup GitHub Repository](#2-setup-github-repository)
3. [Deploy ke Vercel](#3-deploy-ke-vercel)
4. [Testing & Troubleshooting](#4-testing--troubleshooting)

---

## 1️⃣ SETUP MONGODB ATLAS

### 🗃️ Langkah 1: Buat Account MongoDB Atlas

1. **Buka browser**: https://www.mongodb.com/atlas
2. **Klik "Try Free"** atau "Sign Up"
3. **Pilih sign up method**:
   - Google Account (recommended)
   - Email + Password
4. **Verifikasi email** (jika menggunakan email)

### 🏗️ Langkah 2: Create Cluster

1. **Setelah login**, klik **"Build a Database"**
2. **Pilih plan**: **M0 Sandbox** (FREE - 512MB)
3. **Cloud Provider**: **AWS** atau **Google Cloud**
4. **Region**: Pilih terdekat:
   - **Singapore** (recommended untuk Indonesia)
   - **Mumbai**
   - **Seoul**
5. **Cluster name**: `sha-wifi-cluster` (bisa diganti)
6. **Klik "Create Cluster"**
7. **Tunggu 2-5 menit** untuk provisioning

### 👤 Langkah 3: Create Database User

1. **Go to**: **Database Access** (menu kiri)
2. **Klik "Add New Database User"**
3. **Isi form**:
   - **Username**: `sha-wifi-user`
   - **Password**: Klik **"Autogenerate Secure Password"**
   - **Save password** di tempat aman (notepad/password manager)
4. **Permissions**: **Read and write to any database**
5. **Klik "Add User"**

### 🌐 Langkah 4: Configure Network Access

1. **Go to**: **Network Access** (menu kiri)
2. **Klik "Add IP Address"**
3. **Pilih**: **"ALLOW ACCESS FROM ANYWHERE"**
4. **IP Address**: `0.0.0.0/0`
5. **Klik "Confirm"**
6. **Catat**: Ini memungkinkan akses dari Vercel

### 🔗 Langkah 5: Get Connection String

1. **Go to**: **Database** (menu kiri)
2. **Klik "Connect"** pada cluster Anda
3. **Pilih**: **"Drivers"**
4. **Copy connection string** yang muncul
5. **Format connection string**:
   ```
   mongodb+srv://sha-wifi-user:<password>@sha-wifi-cluster.xxxxx.mongodb.net/sha-wifi?retryWrites=true&w=majority
   ```
6. **Ganti** `<password>` dengan password yang di-generate tadi

### 🗄️ Langkah 6: Create Database

1. **Go to**: **Database** → **Browse Collections**
2. **Klik "Add My Own Data"**
3. **Database Name**: `sha-wifi`
4. **Collection Name**: `customers` (bisa apa saja)
5. **Klik "Create"**

---

## 2️⃣ SETUP GITHUB REPOSITORY

### 📁 Langkah 1: Initialize Git

```bash
# Di folder project sha-wifi
git init
git add .
git commit -m "Initial commit - Sha WiFi Application"
```

### 🐙 Langkah 2: Create GitHub Repository

1. **Buka**: https://github.com
2. **Login** dengan GitHub account
3. **Klik "New"** (atau + icon)
4. **Repository name**: `sha-wifi`
5. **Description**: `Aplikasi manajemen pelanggan WiFi`
6. **Visibility**: **Public** (recommended) atau **Private**
7. **Jangan centang** "Add a README file"
8. **Klik "Create repository"**

### 📤 Langkah 3: Push to GitHub

```bash
# Tambahkan remote origin
git remote add origin https://github.com/yourusername/sha-wifi.git

# Push ke GitHub
git branch -M main
git push -u origin main
```

### 📝 Langkah 4: Update .env untuk Production

Edit file `.env`:
```env
# Ganti dengan connection string dari MongoDB Atlas
DATABASE_URL="mongodb+srv://sha-wifi-user:yourpassword@sha-wifi-cluster.xxxxx.mongodb.net/sha-wifi?retryWrites=true&w=majority"

# Akan di-update setelah deploy
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=sha-wifi-secret-key-2024
NODE_ENV=development
```

---

## 3️⃣ DEPLOY KE VERCEL

### 🌐 Langkah 1: Signup Vercel

1. **Buka**: https://vercel.com
2. **Klik "Sign Up"**
3. **Pilih**: **Continue with GitHub**
4. **Authorize** Vercel untuk akses GitHub
5. **Install** Vercel GitHub app (jika diminta)

### 📦 Langkah 2: Import Project

1. **Dashboard Vercel**, klik **"Add New..."** → **"Project"**
2. **Find repository**: `sha-wifi`
3. **Klik "Import"**
4. **Vercel akan otomatis detect** Next.js project

### ⚙️ Langkah 3: Configure Environment Variables

Di halaman deploy configuration, tambahkan environment variables:

1. **DATABASE_URL**:
   ```
   mongodb+srv://sha-wifi-user:yourpassword@sha-wifi-cluster.xxxxx.mongodb.net/sha-wifi?retryWrites=true&w=majority
   ```

2. **NEXTAUTH_URL**:
   ```
   https://sha-wifi-yourusername.vercel.app
   ```
   *(Catat: URL ini akan muncul setelah deploy pertama)*

3. **NEXTAUTH_SECRET**:
   - **Generate random secret**: https://generate-secret.vercel.app/
   - **Copy** dan paste hasilnya
   - Example: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6`

4. **NODE_ENV**:
   ```
   production
   ```

### 🚀 Langkah 4: Deploy

1. **Klik "Deploy"**
2. **Tunggu proses build** (1-3 menit)
3. **Jika berhasil**, akan dapat URL seperti:
   ```
   https://sha-wifi-yourusername.vercel.app
   ```

### 🔄 Langkah 5: Update NEXTAUTH_URL

Setelah deploy pertama:

1. **Copy production URL** dari Vercel
2. **Go to**: **Project Settings** → **Environment Variables**
3. **Update** `NEXTAUTH_URL` dengan production URL
4. **Redeploy** dengan klik **"Redeploy"**

---

## 4️⃣ TESTING & TROUBLESHOOTING

### ✅ Langkah 1: Test Production App

1. **Buka**: Production URL Anda
2. **Test login**:
   - Username: `bagas`
   - Password: `24Maret@97`
3. **Test features**:
   - Tambah pelanggan baru
   - Cek dashboard stats
   - Test penjualan voucher

### 🐛 Common Issues & Solutions

#### ❌ Issue: "MongoDB Connection Failed"
**Symptoms**: Error saat akses aplikasi
**Causes**: 
- Connection string salah
- IP whitelist tidak termasuk Vercel
- Database user tidak ada

**Solutions**:
```bash
# 1. Check connection string format
mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority

# 2. Verify IP whitelist
# Di MongoDB Atlas: Network Access → 0.0.0.0/0

# 3. Test connection string
# Di MongoDB Atlas: Database → Connect → Drivers
```

#### ❌ Issue: "NEXTAUTH_URL Mismatch"
**Symptoms**: Login tidak berfungsi
**Causes**: NEXTAUTH_URL tidak sama dengan production URL

**Solutions**:
```bash
# 1. Check current URL
https://sha-wifi-yourusername.vercel.app

# 2. Update environment variable
NEXTAUTH_URL=https://sha-wifi-yourusername.vercel.app

# 3. Redeploy
```

#### ❌ Issue: "Build Failed"
**Symptoms**: Deploy gagal
**Causes**: 
- Syntax error
- Missing dependencies
- Environment variable issues

**Solutions**:
```bash
# 1. Check locally
npm run lint
npm run build

# 2. Check package.json dependencies
npm install

# 3. Verify .env variables
```

#### ❌ Issue: "Page Not Found"
**Symptoms**: 404 error
**Causes**: 
- Repository structure salah
- Build output tidak benar

**Solutions**:
```bash
# 1. Verify file structure
src/app/page.tsx harus ada
package.json harus ada

# 2. Check vercel.json configuration
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ]
}
```

### 📊 Langkah 2: Monitor Production

#### Vercel Analytics
1. **Go to**: **Project** → **Analytics**
2. **Monitor**: Page views, performance, errors

#### MongoDB Atlas Monitoring
1. **Go to**: **Cluster** → **Metrics**
2. **Monitor**: 
   - Connection count
   - Query performance
   - Storage usage

### 🔧 Langkah 3: Maintenance

#### Update Application
```bash
# 1. Make changes locally
git add .
git commit -m "Update features"
git push origin main

# 2. Vercel auto-deploy
# Tunggu beberapa menit untuk deploy otomatis
```

#### Backup Database
```bash
# 1. MongoDB Atlas automatic backup
# Go to: Cluster → Backup

# 2. Manual backup
# Go to: Database → Export Data
```

---

## 🎉 SUCCESS CHECKLIST

### ✅ MongoDB Atlas Setup
- [ ] Cluster M0 created
- [ ] Database user created
- [ ] IP whitelist configured (0.0.0.0/0)
- [ ] Connection string copied
- [ ] Database `sha-wifi` created

### ✅ GitHub Setup
- [ ] Repository created
- [ ] Code pushed to main branch
- [ ] .gitignore configured
- [ ] README.md updated

### ✅ Vercel Deployment
- [ ] Project imported from GitHub
- [ ] Environment variables configured
- [ ] First deployment successful
- [ ] Custom domain (optional)
- [ ] SSL certificate active

### ✅ Testing
- [ ] Login functionality works
- [ ] Customer CRUD works
- [ ] Payment tracking works
- [ ] Voucher sales work
- [ ] Notifications work

---

## 📞 SUPPORT & RESOURCES

### 📚 Documentation
- **Vercel Docs**: https://vercel.com/docs
- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com
- **Next.js Deployment**: https://nextjs.org/docs/deployment

### 🆘 Get Help
- **Vercel Support**: support@vercel.com
- **MongoDB Community**: https://community.mongodb.com
- **GitHub Issues**: Create issue di repository

### 🎯 Pro Tips
1. **Always test locally** sebelum deploy
2. **Use environment variables** untuk sensitive data
3. **Monitor analytics** secara regular
4. **Keep dependencies updated**
5. **Use custom domain** untuk branding

---

**🎊 SELAMAT! Aplikasi Sha WiFi Anda sudah live di internet!**

Anda sekarang bisa mengakses aplikasi dari mana saja dan mengelola bisnis WiFi dengan lebih profesional.