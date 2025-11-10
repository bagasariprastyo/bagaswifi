const mongoose = require('mongoose');

// Skema untuk data Voucher
const VoucherSchema = new mongoose.Schema({
    type: { type: String, required: true }, // Jenis voucher wajib diisi
    price: { type: Number, required: true }, // Harga wajib diisi
    date: { type: Date, required: true, default: Date.now } // Tanggal penjualan, default ke sekarang
});

// Mongoose akan membuat collection 'vouchers' di database
module.exports = mongoose.model('Voucher', VoucherSchema);