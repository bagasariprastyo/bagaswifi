const express = require('express');
const router = express.Router();
const Voucher = require('../models/Voucher'); // Import model Voucher

// GET: Ambil semua voucher
router.get('/', async (req, res) => {
    try {
        const vouchers = await Voucher.find().sort({ date: -1 }); // Urutkan dari yang terbaru
        res.json(vouchers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST: Tambah voucher baru
router.post('/', async (req, res) => {
    const voucher = new Voucher({
        type: req.body.type,
        price: req.body.price,
        date: req.body.date
    });
    try {
        const newVoucher = await voucher.save();
        res.status(201).json(newVoucher);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE: Hapus voucher berdasarkan ID
router.delete('/:id', async (req, res) => {
    try {
        await Voucher.findByIdAndDelete(req.params.id);
        res.json({ message: 'Voucher dihapus' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;