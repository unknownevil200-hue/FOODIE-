/**
 * Email Notification Service
 * Sends email notifications for order-related events
 */

const nodemailer = require('nodemailer');

/**
 * Configure email transporter
 * Using Gmail as example, but can be configured for any email service
 */
const createTransporter = () => {
  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD
    }
  });
};

/**
 * Send order confirmation email
 * @param {string} email - User email
 * @param {Object} order - Order document
 * @returns {Promise}
 */
const sendOrderConfirmationEmail = async (email, order) => {
  try {
    const transporter = createTransporter();

    // Build items HTML
    let itemsHTML = order.items
      .map(
        (item) => `
      <tr>
        <td style="padding: 8px; border-bottom: 1px solid #ddd;">${item.name}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: center;">${item.quantity}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${item.price}</td>
        <td style="padding: 8px; border-bottom: 1px solid #ddd; text-align: right;">₹${item.price * item.quantity}</td>
      </tr>
    `
      )
      .join('');

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Order Confirmation - #${order._id.toString().slice(-8).toUpperCase()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px;">
          
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #ff6b35; margin: 0;">🍔 FoodDel</h1>
            <p style="color: #666; margin: 5px 0 0;">Delicious Food Delivery Service</p>
          </div>

          <!-- Main Content -->
          <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
            <h2 style="color: #333; margin-top: 0;">Order Confirmed!</h2>
            <p style="color: #666; font-size: 16px;">Thank you for your order. Your food is being prepared and will be delivered shortly.</p>

            <!-- Order Details -->
            <div style="background: #f0f0f0; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Order Details</h3>
              <p><strong>Order ID:</strong> ${order._id}</p>
              <p><strong>Order Date:</strong> ${new Date(order.date).toLocaleDateString()} ${new Date(order.date).toLocaleTimeString()}</p>
              <p><strong>Status:</strong> <span style="background: #ff9800; color: white; padding: 3px 8px; border-radius: 4px;">${order.status}</span></p>
              <p><strong>Payment Method:</strong> ${getPaymentMethodName(order.paymentMethod)}</p>
            </div>

            <!-- Items Table -->
            <h3 style="color: #333;">Items Ordered</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <thead>
                <tr style="background: #f0f0f0;">
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #ddd;">Item</th>
                  <th style="padding: 10px; text-align: center; border-bottom: 2px solid #ddd;">Qty</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">Price</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #ddd;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHTML}
              </tbody>
            </table>

            <!-- Totals -->
            <div style="text-align: right; margin: 20px 0; padding-top: 10px; border-top: 2px solid #ddd;">
              <p style="margin: 5px 0;"><strong>Subtotal:</strong> ₹${order.amount - 2}</p>
              <p style="margin: 5px 0;"><strong>Delivery Fee:</strong> ₹2</p>
              <p style="margin: 10px 0; font-size: 18px; color: #ff6b35;">
                <strong>Total: ₹${order.amount}</strong>
              </p>
            </div>

            <!-- Delivery Address -->
            <div style="background: #f0f0f0; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Delivery Address</h3>
              <p style="margin: 5px 0;">
                <strong>${order.address.firstName} ${order.address.lastName}</strong><br/>
                ${order.address.street}<br/>
                ${order.address.city}, ${order.address.state} ${order.address.zipcode}<br/>
                ${order.address.country}<br/>
                <strong>Phone:</strong> ${order.address.phone}
              </p>
              ${order.address.instructions ? `<p style="margin: 10px 0; color: #666; font-style: italic;"><strong>Special Instructions:</strong> ${order.address.instructions}</p>` : ''}
            </div>
          </div>

          <!-- Footer -->
          <div style="text-align: center; color: #666; font-size: 12px; border-top: 1px solid #ddd; padding-top: 20px;">
            <p>You can track your order status in your profile on the FoodDel website.</p>
            <p>For any issues, please reply to this email or contact us at support@fooddel.com</p>
            <p style="margin-top: 20px;">© 2026 FoodDel. All rights reserved.</p>
          </div>

        </div>
      `
    };

    return transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    throw error;
  }
};

/**
 * Send order status update email
 * @param {string} email - User email
 * @param {Object} order - Order document
 * @param {string} message - Custom message
 * @returns {Promise}
 */
const sendOrderStatusEmail = async (email, order, message) => {
  try {
    const transporter = createTransporter();

    const statusMessages = {
      'Food Processing': '👨‍🍳 Your order is being prepared with fresh ingredients!',
      'Out for Delivery': '🚚 Your order is on the way! Track it in real-time.',
      'Delivered': '✅ Your order has been delivered. Enjoy your meal!'
    };

    const statusMessage = statusMessages[order.status] || message || `Your order status has been updated to: ${order.status}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Order Status Update - #${order._id.toString().slice(-8).toUpperCase()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 20px; border-radius: 8px;">
          
          <!-- Header -->
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #ff6b35; margin: 0;">🍔 FoodDel</h1>
          </div>

          <!-- Main Content -->
          <div style="background: white; padding: 20px; border-radius: 8px;">
            <h2 style="color: #333; margin-top: 0;">Order Status Update</h2>
            <p style="font-size: 16px; color: #666; margin-bottom: 20px;">${statusMessage}</p>

            <!-- Status Badge -->
            <div style="text-align: center; margin: 30px 0;">
              <span style="background: #ff6b35; color: white; padding: 10px 20px; border-radius: 6px; font-size: 16px; font-weight: bold;">
                ${order.status}
              </span>
            </div>

            <!-- Order Info -->
            <div style="background: #f0f0f0; padding: 15px; border-radius: 6px; margin: 20px 0;">
              <p><strong>Order ID:</strong> ${order._id}</p>
              <p><strong>Total Amount:</strong> ₹${order.amount}</p>
            </div>

            <p style="color: #666; font-size: 14px;">
              You can track your order in real-time by visiting your profile on the FoodDel website.
            </p>
          </div>

          <!-- Footer -->
          <div style="text-align: center; color: #666; font-size: 12px; border-top: 1px solid #ddd; margin-top: 20px; padding-top: 20px;">
            <p>Need help? Contact us at support@fooddel.com</p>
            <p>© 2026 FoodDel. All rights reserved.</p>
          </div>

        </div>
      `
    };

    return transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending order status email:', error);
    throw error;
  }
};

/**
 * Helper function to get payment method name
 */
const getPaymentMethodName = (method) => {
  const methods = {
    cash: '💵 Cash on Delivery',
    card: '💳 Credit/Debit Card',
    upi: '📱 UPI/Digital Wallet'
  };
  return methods[method] || method;
};

module.exports = {
  sendOrderConfirmationEmail,
  sendOrderStatusEmail
};
