const express = require('express');
const { Voucher } = require('../models');
const { authenticateToken, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Get Active Vouchers (Public or Auth?)
// Let's make it public for now to list available vouchers
router.get('/vouchers', async (req, res) => {
    try {
        const vouchers = await Voucher.findAll({
            where: { status: 'Active' }
        });
        res.json(vouchers);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Verify Voucher
router.post('/vouchers/verify', async (req, res) => {
    try {
        const { code, totalAmount } = req.body;
        const voucher = await Voucher.findOne({ where: { code } });

        if (!voucher) {
            return res.status(404).json({ message: 'Voucher not found' });
        }
        if (voucher.status !== 'Active') {
            return res.status(400).json({ message: 'Voucher is not active' });
        }
        if (voucher.minPurchase > totalAmount) {
            return res.status(400).json({ message: `Minimum purchase is ${voucher.minPurchase}` });
        }
        if (new Date(voucher.expiryDate) < new Date()) {
            return res.status(400).json({ message: 'Voucher expired' });
        }

        // Calculate discount
        let discountAmount = 0;
        if (voucher.type === 'Percentage') {
            discountAmount = (totalAmount * voucher.discount) / 100;
            if (voucher.maxDiscount) {
                discountAmount = Math.min(discountAmount, voucher.maxDiscount);
            }
        } else {
            discountAmount = voucher.discount;
        }

        res.json({
            valid: true,
            discount: discountAmount,
            voucher
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Create Voucher
router.post('/vouchers', authenticateToken, isAdmin, async (req, res) => {
    try {
        const voucher = await Voucher.create(req.body);
        res.status(201).json(voucher);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Testimonials (Mock for now, can be a model if we want to scale)
router.get('/testimonials', (req, res) => {
    const testimonials = [
        {
            name: "Budi Santoso",
            role: "Mahasiswa",
            text: "Belanja buku di Nalar sangat mudah dan cepat. Pengiriman tepat waktu dan pelayanan sangat memuaskan!",
            rating: 5,
            avatar: "https://i.pravatar.cc/150?img=12",
        },
        {
            name: "Siti Rahma",
            role: "Guru",
            text: "Koleksi bukunya lengkap dan harganya terjangkau. Sudah langganan di sini untuk kebutuhan mengajar.",
            rating: 5,
            avatar: "https://i.pravatar.cc/150?img=45",
        },
        // ... more can be added
    ];
    res.json(testimonials);
});

module.exports = router;
