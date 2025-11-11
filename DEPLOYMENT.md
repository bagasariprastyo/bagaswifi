# 🚀 Deployment Guide - Sha WiFi

## 📋 Prerequisites untuk Deployment

1. **GitHub Account** - Untuk hosting source code
2. **Vercel Account** - Untuk hosting aplikasi (recommended)
3. **MongoDB Atlas Account** - Untuk database production

## 🗃️ Setup MongoDB Atlas

### 1. Buat MongoDB Atlas Account
- Kunjungi [MongoDB Atlas](https://www.mongodb.com/atlas)
- Sign up untuk free account

### 2. Create Cluster
- Pilih **M0 Sandbox** (free tier)
- Pilih region terdekat (misal: Singapore)
- Klik **Create Cluster**

### 3. Create Database User
- Go to **Database Access** → **Add New Database User**
- Username: `sha-wifi-user`
- Password: Generate strong password
- Permissions: **Read and write to any database**

### 4. Configure Network Access
- Go to **Network Access** → **Add IP Address**
- Pilih **ALLOW ACCESS FROM ANYWHERE** (0.0.0.0/0)
- Klik **Confirm**

### 5. Get Connection String
- Go to **Database** → **Connect** → **Drivers**
- Copy connection string
- Ganti `<password>` dengan password yang dibuat
- Example: `mongodb+srv://sha-wifi-user:yourpassword@cluster.mongodb.net/sha-wifi?retryWrites=true&w=majority`

## 🐙 Setup GitHub Repository

### 1. Initialize Git
```bash
git init
git add .
git commit -m "Initial commit - Sha WiFi application"
```

### 2. Create GitHub Repository
- Login ke GitHub
- Create new repository: `sha-wifi`
- Copy repository URL

### 3. Push to GitHub
```bash
git remote add origin https://github.com/yourusername/sha-wifi.git
git branch -M main
git push -u origin main
```

## 🌐 Deploy ke Vercel

### 1. Connect Vercel ke GitHub
- Login ke [Vercel](https://vercel.com)
- Click **New Project**
- Import GitHub repository `sha-wifi`

### 2. Configure Environment Variables
Di Vercel dashboard, tambahkan environment variables:

```
DATABASE_URL=mongodb+srv://sha-wifi-user:yourpassword@cluster.mongodb.net/sha-wifi?retryWrites=true&w=majority
NEXTAUTH_URL=https://your-app-name.vercel.app
NEXTAUTH_SECRET=generate-random-secret-key-here
NODE_ENV=production
```

### 3. Generate NEXTAUTH_SECRET
```bash
# Generate random secret
openssl rand -base64 32
# Atau online: https://generate-secret.vercel.app/
```

### 4. Deploy
- Klik **Deploy**
- Tunggu proses deployment selesai
- Aplikasi akan available di `https://your-app-name.vercel.app`

## 🔧 Alternative Deployment Options

### Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build aplikasi
npm run build

# Deploy
netlify deploy --prod --dir=.next
```

### Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Deploy
railway up
```

### DigitalOcean App Platform
1. Connect GitHub repository
2. Set environment variables
3. Deploy dengan automatic builds

## 📝 Environment Variables Reference

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | MongoDB connection string | `mongodb+srv://...` |
| `NEXTAUTH_URL` | Production URL | `https://app.vercel.app` |
| `NEXTAUTH_SECRET` | Random secret key | `abc123...` |
| `NODE_ENV` | Environment | `production` |

## 🚨 Troubleshooting

### Database Connection Issues
- **Error**: `MongoNetworkError`
- **Solution**: Check IP whitelist di MongoDB Atlas

### Build Errors
- **Error**: `Module not found`
- **Solution**: Run `npm install` sebelum deploy

### Authentication Issues
- **Error**: `NEXTAUTH_URL mismatch`
- **Solution**: Pastikan NEXTAUTH_URL sama dengan deployment URL

### CORS Issues
- **Error**: `CORS policy error`
- **Solution**: Tambahkan domain ke trusted origins

## 🔄 CI/CD Setup

### GitHub Actions untuk Auto Deploy

Create file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm run lint
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📊 Monitoring & Analytics

### Vercel Analytics
- Auto-enabled untuk Pro plan
- Track page views, performance

### MongoDB Atlas Monitoring
- Real-time performance metrics
- Query optimization suggestions

### Error Tracking
- Consider Sentry atau LogRocket
- Monitor production errors

## 🔐 Security Best Practices

1. **Environment Variables**
   - Never commit `.env` file
   - Use strong passwords
   - Rotate secrets regularly

2. **Database Security**
   - Enable authentication
   - Use IP whitelisting
   - Enable encryption at rest

3. **Application Security**
   - Enable HTTPS
   - Use secure cookies
   - Implement rate limiting

## 📱 Custom Domain

### Setup Custom Domain di Vercel
1. Go to project settings → Domains
2. Add custom domain
3. Update DNS records
4. Enable SSL certificate

### DNS Configuration
```
A    @    76.76.19.19
CNAME www  cname.vercel-dns.com
```

## 🎉 Production Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Environment variables configured
- [ ] Custom domain setup (optional)
- [ ] SSL certificate enabled
- [ ] Error monitoring configured
- [ ] Backup strategy implemented
- [ ] Performance monitoring setup
- [ ] Security audit completed

---

**🎯 Selamat! Aplikasi Sha WiFi Anda siap untuk production!**

Untuk bantuan lebih lanjut, hubungi developer atau check dokumentasi:
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)
- [Next.js Deployment](https://nextjs.org/docs/deployment)