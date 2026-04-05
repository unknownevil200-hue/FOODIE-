/**
 * Order Controller
 * Handles all order-related operations including invoice generation and email notifications
 */

const orderModel = require('../models/orderModel');
const userModel = require('../models/userModel');
const { generateInvoicePDF } = require('../services/pdfService');
const { sendOrderConfirmationEmail, sendOrderStatusEmail } = require('../services/emailService');

// Helper for automatic status updates (Simulation for customers)
const autoUpdateStatus = async (orderId, newStatus) => {
  try {
    const updateQuery = { status: newStatus };
    if (newStatus === 'Delivered') {
      updateQuery.deliveredAt = new Date();
    }
    const order = await orderModel.findByIdAndUpdate(orderId, updateQuery, { new: true });
    if (order) {
      const user = await userModel.findById(order.userId);
      if (user && user.email) {
        sendOrderStatusEmail(user.email, order).catch(err => console.error('Failed to send status email:', err));
      }
    }
  } catch (err) {
    console.error('Error in autoUpdateStatus:', err);
  }
};

/**
 * Place Order
 * POST /api/order/place
 */
const placeOrder = async (req, res) => {
  const { items, amount, address, paymentMethod } = req.body;

  // Determine if payment is needed based on payment method
  const paymentRequired = paymentMethod !== 'cash';

  const orderData = {
    userId: req.body.userId,
    items,
    amount,
    address,
    paymentMethod: paymentMethod || 'cash',
    payment: paymentRequired,
    status: 'Food Processing'
  };

  try {
    const order = new orderModel(orderData);
    await order.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });

    // Send order confirmation email (async, don't block response)
    const user = await userModel.findById(req.body.userId);
    if (user && user.email) {
      sendOrderConfirmationEmail(user.email, order).catch((err) => {
        console.error('Failed to send confirmation email:', err);
      });
    }

    res.json({
      success: true,
      message: paymentRequired ? 'Order Placed - Awaiting Payment' : 'Order Placed Successfully',
      orderId: order._id,
      needsPayment: paymentRequired,
      paymentMethod: paymentMethod
    });

    // Simulate order progression automatically
    setTimeout(() => autoUpdateStatus(order._id, 'Food Preparing'), 15000); // 15 seconds
    setTimeout(() => autoUpdateStatus(order._id, 'Out for Delivery'), 30000); // 30 seconds
    setTimeout(() => autoUpdateStatus(order._id, 'Delivered'), 45000); // 45 seconds

  } catch (error) {
    console.error('Error placing order:', error);
    res.json({ success: false, message: 'Error placing order' });
  }
};

/**
 * Get User Orders
 * POST /api/order/userorders
 */
const getUserOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({ userId: req.body.userId });
    res.json({ success: true, data: orders });
  } catch (error) {
    res.json({ success: false, message: 'Error fetching orders' });
  }
};

/**
 * Get Order by ID
 * GET /api/order/:orderId
 */
const getOrderById = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.orderId);
    if (!order) {
      return res.json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    res.json({ success: false, message: 'Error fetching order' });
  }
};

/**
 * Get All Orders (Admin)
 * GET /api/order/list
 */
const getAllOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, data: orders });
  } catch (error) {
    res.json({ success: false, message: 'Error fetching orders' });
  }
};

/**
 * Update Order Status
 * POST /api/order/status
 */
const updateOrderStatus = async (req, res) => {
  try {
    const updateQuery = { status: req.body.status };
    if (req.body.status === 'Delivered') {
      updateQuery.deliveredAt = new Date();
    }
    const order = await orderModel.findByIdAndUpdate(req.body.orderId, updateQuery, { new: true });

    // Send status update email
    const user = await userModel.findById(order.userId);
    if (user && user.email) {
      sendOrderStatusEmail(user.email, order).catch((err) => {
        console.error('Failed to send status email:', err);
      });
    }

    res.json({ success: true, message: 'Status Updated', order });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.json({ success: false, message: 'Error updating status' });
  }
};

/**
 * Download Invoice PDF
 * GET /api/order/:orderId/invoice
 */
const downloadInvoice = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Verify user authority (user can only download their own invoice)
    if (order.userId.toString() !== req.user?.id && req.user?.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    const user = await userModel.findById(order.userId);

    // Generate PDF
    const pdfBuffer = await generateInvoicePDF(order, user);

    // Set response headers for PDF download
    const invoiceNumber = `INV-${order._id.toString().slice(-8).toUpperCase()}`;
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${invoiceNumber}.pdf"`);
    res.setHeader('Content-Length', pdfBuffer.length);

    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating invoice:', error);
    res.status(500).json({ success: false, message: 'Error generating invoice' });
  }
};

/**
 * View Invoice (Display in browser)
 * GET /api/order/:orderId/invoice-view
 */
const viewInvoice = async (req, res) => {
  try {
    const order = await orderModel.findById(req.params.orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const user = await userModel.findById(order.userId);

    // Generate PDF
    const pdfBuffer = await generateInvoicePDF(order, user);

    // Set response headers for inline display
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline');

    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating invoice:', error);
    res.status(500).json({ success: false, message: 'Error generating invoice' });
  }
};

module.exports = {
  placeOrder,
  getUserOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  downloadInvoice,
  viewInvoice
};
