const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer'); // Import model Customer

// --- ROUTE UNTUK SEMUA OPERASI CRUD PELANGGAN ---

// GET: Ambil semua pelanggan
router.get('/', async (req, res) => {
    try {
        const customers = await Customer.find().sort({ name: 1 }); // Urutkan berdasarkan nama
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Tambah pelanggan baru
router.post('/', async (req, res) => {
    const customer = new Customer({
        name: req.body.name,
        phone: req.body.phone,
        dueDate: req.body.dueDate,
        billAmount: req.body.billAmount
    });
    try {
        const newCustomer = await customer.save();
        res.status(201).json(newCustomer); // 201 = Created
    } catch (err) {
        res.status(400).json({ message: err.message }); // 400 = Bad Request
    }
});

// --- ROUTE UNTUK OPERASI PADA SATU PELANGGAN (berdasarkan ID) ---

// Middleware untuk mencari pelanggan berdasarkan ID, agar tidak diulang di PUT dan DELETE
async function getCustomer(req, res, next) {
    let customer;
    try {
        customer = await Customer.findById(req.params.id); // MongoDB menggunakan _id
        if (customer == null) {
            return res.status(404).json({ message: 'Tidak dapat menemukan pelanggan' });
        }
    } catch (err) {
        return res.status(500).json({ message: err.message });
    }
    res.customer = customer; // Simpan customer yang ditemukan ke object res
    next(); // Lanjut ke fungsi berikutnya
}

// PUT: Update pelanggan
router.put('/:id', getCustomer, async (req, res) => {
    if (req.body.name != null) res.customer.name = req.body.name;
    if (req.body.phone != null) res.customer.phone = req.body.phone;
    if (req.body.dueDate != null) res.customer.dueDate = req.body.dueDate;
    if (req.body.billAmount != null) res.customer.billAmount = req.body.billAmount;
    
    try {
        const updatedCustomer = await res.customer.save();
        res.json(updatedCustomer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Hapus pelanggan
router.delete('/:id', getCustomer, async (req, res) => {
    try {
        await res.customer.deleteOne(); // Hapus dokumen yang sudah ditemukan middleware
        res.json({ message: 'Pelanggan dihapus' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;