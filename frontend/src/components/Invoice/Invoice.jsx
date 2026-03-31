import React from 'react';
import './Invoice.css';

const Invoice = ({ order, user }) => {
  const orderDate = new Date(order.date);
  const invoiceNumber = `INV-${order._id.slice(-8).toUpperCase()}`;
  
  // Calculate subtotal
  const subtotal = order.amount - 2; // Remove delivery fee for calculation
  const deliveryFee = 2;
  const total = order.amount;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="invoice-container">
      <div className="invoice">
        {/* Header */}
        <div className="invoice-header">
          <div className="company-info">
            <h1 className="company-name">🍔 FoodDel</h1>
            <p className="company-desc">Delicious Food Delivery Service</p>
          </div>
          <div className="invoice-title">
            <h2>INVOICE</h2>
            <p className="invoice-number">{invoiceNumber}</p>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="invoice-details-grid">
          <div className="invoice-dates">
            <div className="detail-item">
              <span className="label">Invoice Date:</span>
              <span className="value">{orderDate.toLocaleDateString()}</span>
            </div>
            <div className="detail-item">
              <span className="label">Invoice Time:</span>
              <span className="value">{orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          </div>

          <div className="order-status">
            <div className="detail-item">
              <span className="label">Order ID:</span>
              <span className="value">{order._id}</span>
            </div>
            <div className="detail-item">
              <span className="label">Status:</span>
              <span className={`value status-${order.status.toLowerCase()}`}>{order.status}</span>
            </div>
          </div>
        </div>

        <hr className="divider" />

        {/* Billing & Shipping Info */}
        <div className="billing-shipping">
          <div className="billing-info">
            <h3>Bill To:</h3>
            <p className="recipient-name">{order.address.firstName} {order.address.lastName}</p>
            <p className="email">{order.address.email}</p>
            <p className="phone">{order.address.phone}</p>
          </div>

          <div className="shipping-info">
            <h3>Ship To:</h3>
            <p className="address">
              {order.address.street},<br />
              {order.address.city}, {order.address.state} {order.address.zipcode},<br />
              {order.address.country}
            </p>
            {order.address.instructions && (
              <p className="instructions"><strong>Special Instructions:</strong> {order.address.instructions}</p>
            )}
          </div>
        </div>

        <hr className="divider" />

        {/* Items Table */}
        <div className="items-section">
          <h3>Order Items</h3>
          <table className="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item, index) => (
                <tr key={index}>
                  <td className="item-name">
                    <div className="item-details">
                      {item.name}
                      {item.category && <span className="item-category">{item.category}</span>}
                    </div>
                  </td>
                  <td className="price">₹{item.price}</td>
                  <td className="quantity">{item.quantity}</td>
                  <td className="amount">₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <hr className="divider" />

        {/* Totals */}
        <div className="totals-section">
          <div className="totals-item">
            <span className="label">Subtotal:</span>
            <span className="value">₹{subtotal}</span>
          </div>
          <div className="totals-item">
            <span className="label">Delivery Fee:</span>
            <span className="value">₹{deliveryFee}</span>
          </div>
          <div className="totals-item">
            <span className="label">Taxes & Charges:</span>
            <span className="value">₹0.00</span>
          </div>
          <div className="totals-item total">
            <span className="label">Total Amount:</span>
            <span className="value">₹{total}</span>
          </div>
        </div>

        <hr className="divider" />

        {/* Payment Info */}
        <div className="payment-info">
          <div className="info-item">
            <span className="label">Payment Method:</span>
            <span className="value">
              {order.paymentMethod === 'cash' && '💵 Cash on Delivery'}
              {order.paymentMethod === 'card' && '💳 Card Payment'}
              {order.paymentMethod === 'upi' && '📱 UPI/Digital Wallet'}
            </span>
          </div>
          <div className="info-item">
            <span className="label">Payment Status:</span>
            <span className={`value ${order.payment ? 'paid' : 'pending'}`}>
              {order.payment ? '✓ Paid' : 'Pending'}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="invoice-footer">
          <p>Thank you for your order! Your food will be delivered shortly.</p>
          <p className="contact">For support: 📞 +91-800-123-4567 | 📧 support@fooddel.com</p>
        </div>
      </div>

      {/* Print Button */}
      <div className="invoice-actions">
        <button className="btn-print" onClick={handlePrint}>
          🖨️ Print Invoice
        </button>
        <button className="btn-download">
          📥 Download PDF
        </button>
      </div>

      {/* Print Styles */}
      <style jsx>{`
        @media print {
          .invoice-actions {
            display: none;
          }
          .invoice-container {
            padding: 0;
            background: white;
          }
          .invoice {
            box-shadow: none;
            max-width: 100%;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Invoice;
