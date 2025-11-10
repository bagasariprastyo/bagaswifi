const mongoose = require('mongoose');

// Skema untuk data Pelanggan
const CustomerSchema = new mongoose.Schema({
    name: { type: String, required: true }, // Nama wajib diisi
    phone: { type: String, required: true }, // Nomor HP wajib diisi
    dueDate: { type: Number, required: true, min: 1, max: 31 }, // Tanggal jatuh tempo antara 1-31
    billAmount: { type: Number, required: true }, // Jumlah tagihan wajib diisi
    lastPaidDate: { type: Date, default: Date.now } // Tanggal terakhir bayar, default ke sekarang
});

// Mongoose akan membuat collection 'customers' (bentuk jamak dari 'Customer') di database
module.exports = mongoose.model('Customer', CustomerSchema);