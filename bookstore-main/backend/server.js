const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const sequelize = require('./config/database.js');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: 'http://localhost:5173', // Vite default port
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const metadataRoutes = require('./routes/metadata');
const userRoutes = require('./routes/users');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api', metadataRoutes); // /api/vouchers, /api/testimonials
app.use('/api/users', userRoutes);

// Database Sync and Server Start
const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected...');

        // Sync models
        // await sequelize.sync({ force: false });

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', (e) => {
            if (e.code === 'EADDRINUSE') {
                console.error(`\nFATAL ERROR: Port ${PORT} is already in use!`);
                console.error('Please close the other terminal where the server is running, or run the following command to kill manually:');
                console.error(`npx kill-port ${PORT}\n`);
                process.exit(1);
            } else {
                console.error("Server error:", e);
            }
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
        console.log('---------------------------------------------------');
        console.log('JANGAN TUTUP WINDOW INI. ERROR TERLIHAT DI ATAS.');
        console.log('Kemungkinan masalah:');
        console.log('1. XAMPP (MySQL) belum dinyalakan.');
        console.log('2. Database "tokobuku_db" belum dibuat di localhost/phpmyadmin.');
        console.log('3. Password root MySQL salah (default biasanya kosong).');
        console.log('---------------------------------------------------');
        // Keep process alive for debugging
        setInterval(() => { }, 60000);
    }
};

startServer();
