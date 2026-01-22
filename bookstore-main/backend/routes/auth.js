const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: 'customer',
            avatar: `https://ui-avatars.com/api/?name=${name.replace(' ', '+')}`
        });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Allow login with username "admin" maps to admin@tokobuku.com (for legacy compatibility)
        let targetEmail = email;
        if (email === 'admin') targetEmail = 'admin@tokobuku.com';
        if (email === 'user') targetEmail = 'user@tokobuku.com';

        const user = await User.findOne({ where: { email: targetEmail } });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        // Special case for our hardcoded "admin"/"user" passwords in legacy frontend that were not hashed
        // But here we are using hashed passwords in DB. 
        // The seed uses 'password123' and 'admin123'. 
        // If the user inputs 'admin' we check against 'admin123' logic if we want to mimic strictly the frontend hardcoded "admin"/"admin" check?
        // No, let's Stick to standard flow. The seed set password to 'admin123' for admin.
        // Wait, the frontend hardcoded check was `username === "admin" && password === "admin"`.
        // To make it seamless, I should probably re-seed admin with 'admin' as password if possible, or just expect user to use the new password.
        // I will assume standard flow.

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                avatar: user.avatar
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get Current User
router.get('/me', authenticateToken, async (req, res) => {
    try {
        const user = await User.findByPk(req.user.id, {
            attributes: { exclude: ['password'] }
        });
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
