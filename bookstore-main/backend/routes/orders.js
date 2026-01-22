const express = require('express');
const { Order, OrderItem, Product, User } = require('../models');
const { authenticateToken, isAdmin } = require('../middleware/auth');
const router = express.Router();

// Get My Orders
router.get('/my-orders', authenticateToken, async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            include: [
                {
                    model: OrderItem,
                    include: [Product]
                }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Create Order (Checkout)
router.post('/', authenticateToken, async (req, res) => {
    try {
        const { items, totalAmount, shippingAddress } = req.body;
        // items: [{ id (productId), quantity, price }]

        const newOrder = await Order.create({
            id: `ORD-${Date.now()}`,
            userId: req.user.id,
            totalAmount,
            status: 'Pending',
            shippingAddress
        });

        for (const item of items) {
            await OrderItem.create({
                orderId: newOrder.id,
                productId: item.id,
                quantity: item.quantity,
                priceAtPurchase: item.price
            });
            // Optional: Reduce stock
        }

        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({ message: 'Order creation failed', error: error.message });
    }
});

// Admin: Get All Orders
router.get('/', authenticateToken, isAdmin, async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [
                { model: User, attributes: ['id', 'name', 'email'] },
                { model: OrderItem, include: [Product] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Admin: Update Order Status
router.put('/:id/status', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { status } = req.body; // Pending, Paid, Shipped, Cancelled
        const order = await Order.findByPk(req.params.id);
        if (!order) return res.status(404).json({ message: 'Order not found' });

        order.status = status;
        await order.save();
        res.json(order);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
