/**
 * PDF Invoice Generation Service
 * Generates professional PDF invoices for orders
 */

const PDFDocument = require('pdfkit');
const path = require('path');

/**
 * Generate Invoice PDF
 * @param {Object} order - Order document from MongoDB
 * @param {Object} user - User document from MongoDB
 * @returns {Promise<Buffer>} PDF buffer
 */
const generateInvoicePDF = (order, user) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        margin: 40,
        bufferPages: true,
        info: {
          Title: `Invoice ${order._id}`,
          Author: 'FoodDel',
          Subject: `Order Invoice #${order._id.toString().slice(-8).toUpperCase()}`
        }
      });

      const chunks = [];

      // Collect PDF data
      doc.on('data', (chunk) => {
        chunks.push(chunk);
      });

      doc.on('end', () => {
        resolve(Buffer.concat(chunks));
      });

      doc.on('error', (err) => {
        reject(err);
      });

      // === HEADER ===
      doc
        .fontSize(20)
        .font('Helvetica-Bold')
        .text('🍔 FoodDel', 50, 40);
      
      doc
        .fontSize(10)
        .font('Helvetica')
        .text('Delicious Food Delivery Service', 50, 65);

      // === INVOICE TITLE ===
      doc
        .fontSize(16)
        .font('Helvetica-Bold')
        .text('INVOICE', 450, 40, { align: 'right' });

      const invoiceNumber = `INV-${order._id.toString().slice(-8).toUpperCase()}`;
      doc
        .fontSize(10)
        .font('Helvetica')
        .text(invoiceNumber, 450, 65, { align: 'right' });

      // === INVOICE DETAILS ===
      doc.moveTo(50, 95).lineTo(550, 95).stroke();

      doc
        .fontSize(10)
        .font('Helvetica-Bold')
        .text('Invoice Date:', 50, 110)
        .font('Helvetica')
        .text(new Date(order.date).toLocaleDateString(), 150, 110);

      doc
        .font('Helvetica-Bold')
        .text('Order ID:', 50, 130)
        .font('Helvetica')
        .text(order._id.toString(), 150, 130);

      doc
        .font('Helvetica-Bold')
        .text('Status:', 50, 150)
        .font('Helvetica')
        .text(order.status, 150, 150);

      // === BILLING INFORMATION ===
      doc
        .fontSize(11)
        .font('Helvetica-Bold')
        .text('BILL TO:', 50, 190);

      doc
        .fontSize(10)
        .font('Helvetica')
        .text(`${order.address.firstName} ${order.address.lastName}`, 50, 210)
        .text(order.address.email, 50, 225)
        .text(order.address.phone, 50, 240);

      // === SHIPPING INFORMATION ===
      doc
        .fontSize(11)
        .font('Helvetica-Bold')
        .text('SHIP TO:', 300, 190);

      doc
        .fontSize(10)
        .font('Helvetica')
        .text(`${order.address.street}`, 300, 210)
        .text(`${order.address.city}, ${order.address.state} ${order.address.zipcode}`, 300, 225)
        .text(order.address.country, 300, 240);

      if (order.address.instructions) {
        doc
          .fontSize(9)
          .font('Helvetica-Oblique')
          .text(`Instructions: ${order.address.instructions}`, 300, 258);
      }

      // === ITEMS TABLE ===
      const tableTop = 310;
      const col1X = 50;
      const col2X = 300;
      const col3X = 400;
      const col4X = 500;

      // Table header
      doc
        .fontSize(11)
        .font('Helvetica-Bold')
        .text('ITEM', col1X, tableTop)
        .text('QUANTITY', col3X, tableTop, { align: 'right' })
        .text('PRICE', col4X, tableTop, { align: 'right' });

      // Table separator
      doc.moveTo(50, tableTop + 20).lineTo(550, tableTop + 20).stroke();

      let currentY = tableTop + 35;
      const rowHeight = 40;

      // Items
      order.items.forEach((item) => {
        doc
          .fontSize(10)
          .font('Helvetica')
          .text(item.name, col1X, currentY, { width: 200, height: rowHeight })
          .text(item.quantity, col3X, currentY, { align: 'center' })
          .text(`₹${item.price}`, col4X, currentY, { align: 'right' });

        currentY += rowHeight;
      });

      // Total separator
      doc.moveTo(50, currentY).lineTo(550, currentY).stroke();

      // Calculate amounts
      const subtotal = order.amount - 2;
      const deliveryFee = 2;
      const tax = 0;
      const total = order.amount;

      // Totals section
      currentY += 20;

      doc
        .fontSize(10)
        .font('Helvetica')
        .text('Subtotal:', col3X, currentY, { align: 'right' })
        .text(`₹${subtotal.toFixed(2)}`, col4X, currentY, { align: 'right' });

      currentY += 20;
      doc
        .text('Delivery Fee:', col3X, currentY, { align: 'right' })
        .text(`₹${deliveryFee}`, col4X, currentY, { align: 'right' });

      currentY += 20;
      doc
        .text('Taxes & Charges:', col3X, currentY, { align: 'right' })
        .text(`₹${tax}`, col4X, currentY, { align: 'right' });

      // Total with border
      currentY += 25;
      doc.moveTo(300, currentY).lineTo(550, currentY).stroke();

      doc
        .fontSize(12)
        .font('Helvetica-Bold')
        .text('TOTAL:', col3X, currentY + 10, { align: 'right' })
        .text(`₹${total.toFixed(2)}`, col4X, currentY + 10, { align: 'right' });

      // === PAYMENT INFORMATION ===
      currentY += 55;
      doc
        .fontSize(11)
        .font('Helvetica-Bold')
        .text('PAYMENT INFORMATION', 50, currentY);

      currentY += 25;
      doc
        .fontSize(10)
        .font('Helvetica')
        .text(`Payment Method: ${getPaymentMethodName(order.paymentMethod)}`, 50, currentY)
        .text(`Payment Status: ${order.payment ? '✓ Paid' : 'Pending'}`, 50, currentY + 20);

      // === FOOTER ===
      const footerY = doc.page.height - 80;
      doc.moveTo(50, footerY).lineTo(550, footerY).stroke();

      doc
        .fontSize(10)
        .font('Helvetica')
        .text('Thank you for your order!', 50, footerY + 15, { align: 'center' })
        .text('Your food will be delivered shortly.', 50, footerY + 30, { align: 'center' });

      doc
        .fontSize(9)
        .font('Helvetica-Oblique')
        .text('For support: contact@fooddel.com | +91-800-123-4567', 50, footerY + 50, { align: 'center' });

      // Finalize PDF
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

/**
 * Convert payment method to readable format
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
  generateInvoicePDF
};
