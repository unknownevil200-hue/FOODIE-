import React, { useContext, useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../context/AuthContext'
import { ToastContext } from '../../components/Toast/ToastProvider'
import axios from 'axios'
import OrderTracking from '../../components/OrderTracking/OrderTracking'
import MapTracker from '../../components/MapTracker/MapTracker'
import Invoice from '../../components/Invoice/Invoice'
import './OrderDetails.css'

const OrderDetails = () => {
  const { orderId } = useParams()
  const { token, user } = useContext(AuthContext)
  const { showSuccess, showError } = useContext(ToastContext)
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [downloadingInvoice, setDownloadingInvoice] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchOrderDetails()
  }, [user, orderId])

  const fetchOrderDetails = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/order/userorders`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      )
      if (response.data.success) {
        const foundOrder = response.data.data.find(o => o._id === orderId)
        setOrder(foundOrder)
      }
    } catch (error) {
      console.error('Error fetching order:', error)
      showError('Failed to load order details')
    } finally {
      setLoading(false)
    }
  }

  /**
   * Download Invoice PDF
   */
  const handleDownloadInvoice = async () => {
    if (!order) return

    setDownloadingInvoice(true)
    try {
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/order/${order._id}/invoice`,
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob'
        }
      )

      // Create blob URL and trigger download
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `Invoice-${order._id.slice(-8).toUpperCase()}.pdf`)
      document.body.appendChild(link)
      link.click()
      link.parentNode.removeChild(link)
      window.URL.revokeObjectURL(url)

      showSuccess('Invoice downloaded successfully!')
    } catch (error) {
      console.error('Error downloading invoice:', error)
      showError('Failed to download invoice. Please try again.')
    } finally {
      setDownloadingInvoice(false)
    }
  }

  if (loading) return <div className='order-details'><p>Loading...</p></div>
  if (!order) return <div className='order-details'><p>Order not found</p></div>

  return (
    <div className='order-details'>
      <div className="details-container">
        <div className="details-header">
          <h1>Order Details</h1>
          <p className="order-id">Order ID: {order._id?.slice(-6)}</p>
        </div>

        <OrderTracking status={order.status} />

        {/* Map Tracker - Show when order is out for delivery or delivered */}
        {(order.status === 'Out for Delivery' || order.status === 'Delivered') && (
          <MapTracker orderId={order._id} status={order.status} />
        )}

        <div className="details-content">
          <div className="details-section">
            <h2>Order Information</h2>
            <div className="info-grid">
              <div className="info-item">
                <p className="label">Order Date</p>
                <p className="value">{new Date(order.date).toLocaleDateString()} {new Date(order.date).toLocaleTimeString()}</p>
              </div>
              <div className="info-item">
                <p className="label">Order Status</p>
                <p className={`value status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>{order.status}</p>
              </div>
              <div className="info-item">
                <p className="label">Payment Status</p>
                <p className="value">{order.payment ? '✓ Paid' : 'Cash on Delivery'}</p>
              </div>
              <div className="info-item">
                <p className="label">Total Amount</p>
                <p className="value price">₹{order.amount}</p>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2>Items Ordered</h2>
            <div className="items-table">
              <div className="items-header">
                <p>Item Name</p>
                <p>Quantity</p>
                <p>Price</p>
                <p>Total</p>
              </div>
              {order.items.map((item, idx) => (
                <div key={idx} className="items-row">
                  <p>{item.name}</p>
                  <p>{item.quantity}</p>
                  <p>₹{item.price}</p>
                  <p>₹{item.price * item.quantity}</p>
                </div>
              ))}
              <div className="items-total">
                <p>Total Items: {order.items.length}</p>
                <p className="amount">Total: ₹{order.amount}</p>
              </div>
            </div>
          </div>

          <div className="details-section">
            <h2>Delivery Address</h2>
            <div className="address-box">
              <p className="name">{order.address.firstName} {order.address.lastName}</p>
              <p>{order.address.street}</p>
              <p>{order.address.city}, {order.address.state} {order.address.zipcode}</p>
              <p>{order.address.country}</p>
              <p className="phone">Phone: {order.address.phone}</p>
            </div>
          </div>

          <div className="details-section">
            <h2>Delivery Estimate</h2>
            <div className="estimate-box">
              {order.status === 'Delivered' ? (
                <p className="delivered">✓ Your order has been delivered!</p>
              ) : order.status === 'Out for Delivery' ? (
                <p className="in-progress">Your order is on the way. Expected delivery soon!</p>
              ) : order.status === 'Food Preparing' ? (
                <p className="preparing">Your order is being prepared. We'll ship it soon!</p>
              ) : (
                <p className="placed">Thank you for your order! We're processing it.</p>
              )}
            </div>
          </div>
        </div>

        <div className="invoice-section">
          <Invoice order={order} user={user} />
        </div>

        <div className="details-actions">
          <button 
            className='btn-download-invoice' 
            onClick={handleDownloadInvoice}
            disabled={downloadingInvoice}
            title="Download Invoice as PDF"
          >
            {downloadingInvoice ? '⏳ Downloading...' : '📥 Download Invoice'}
          </button>
          <button className='btn-back' onClick={() => navigate('/profile')}>← Back to Orders</button>
        </div>
      </div>
    </div>
  )
}

export default OrderDetails