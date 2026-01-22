const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.STRING, // e.g., ORD-001
        primaryKey: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('Pending', 'Paid', 'Shipped', 'Cancelled'),
        defaultValue: 'Pending'
    },
    shippingAddress: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    trackingNumber: {
        type: DataTypes.STRING,
        allowNull: true
    },
    orderDate: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    timestamps: true
});

module.exports = Order;
