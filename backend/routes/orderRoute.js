/**
 * Order Routes
 * Handles all order-related API endpoints
 */

const express = require('express');
const authMiddleware = require('../middleware/auth');
const orderController = require('../controllers/orderController');

const router = express.Router();

// Place a new order (authenticated users only)
router.post('/place', authMiddleware, orderController.placeOrder);

// Get all orders for a user
router.post('/userorders', authMiddleware, orderController.getUserOrders);

// Get single order by ID
router.get('/:orderId', authMiddleware, orderController.getOrderById);

// Get all orders (admin only)
router.get('/list', orderController.getAllOrders);

// Update order status (admin only)
router.post('/status', orderController.updateOrderStatus);

// Download invoice as PDF
router.get('/:orderId/invoice', authMiddleware, orderController.downloadInvoice);

// View invoice in browser
router.get('/:orderId/invoice-view', authMiddleware, orderController.viewInvoice);

module.exports = router;