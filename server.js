// server.js

// Memuat variabel lingkungan dari file .env
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Import routes yang akan kita buat
const customerRoutes = require('./routes/customers');
const voucherRoutes = require('./routes/vouchers');

// Inisialisasi aplikasi Express
const app = express();
const PORT = process.env.PORT || 3000; // Gunakan port dari environment atau 3000

// --- Middleware ---
// cors: Mengizinkan aplikasi dari domain lain (frontend) untuk mengakses API ini
app.use(cors());
// express.json: Memungkinkan server membaca data JSON dari body request (misal dari form)
app.use(express.json());
// express.static: Menyajikan file statis (HTML, CSS, JS) dari folder 'public'
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---
// Semua request ke /api/customers akan diteruskan ke customerRoutes
app.use('/api/customers', customerRoutes);
// Semua request ke /api/vouchers akan diteruskan ke voucherRoutes
app.use('/api/vouchers', voucherRoutes);

// Route utama ('/') akan menampilkan file index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Koneksi ke MongoDB dan Menjalankan Server ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Terhubung ke MongoDB Atlas!');
        // Jalankan server HANYA setelah koneksi ke database berhasil
        app.listen(PORT, () => {
            console.log(`Server berjalan di http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Gagal terhubung ke MongoDB:', err);
    });