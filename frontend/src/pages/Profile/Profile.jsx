import React, { useContext, useState, useEffect } from 'react'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import OrderTracking from '../../components/OrderTracking/OrderTracking'
import './Profile.css'

const Profile = () => {
  const { user, userName, token, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedOrder, setExpandedOrder] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }
    fetchOrders()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user])

  const fetchOrders = async () => {
    try {
      const response = await axios.post('/api/order/userorders', {}, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (response.data.success) {
        setOrders(response.data.data)
      }
    } catch (error) {
      console.error('Error fetching orders:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const toggleOrderExpand = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId)
  }

  return (
    <div className='profile'>
      <div className="profile-container">
        <h1>My Profile</h1>
        
        <div className="profile-info">
          <h2>Welcome, {userName}!</h2>
          <button onClick={handleLogout} className='btn-logout'>Logout</button>
        </div>

        <div className="orders-section">
          <h2>My Orders</h2>
          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p>You haven't placed any orders yet.</p>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order._id} className="order-card">
                  <div className="order-header">
                    <div className="order-title">
                      <h3>Order #{order._id?.slice(-6)}</h3>
                      <span className="order-date">{new Date(order.date).toLocaleDateString()}</span>
                    </div>
                    <div className="order-actions">
                      <span className={`status ${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                        {order.status}
                      </span>
                      <button 
                        className='btn-details'
                        onClick={() => navigate(`/order-details/${order._id}`)}
                      >
                        View Details
                      </button>
                      <button 
                        className='btn-expand'
                        onClick={() => toggleOrderExpand(order._id)}
                      >
                        {expandedOrder === order._id ? '▼' : '▶'}
                      </button>
                    </div>
                  </div>

                  {expandedOrder === order._id && (
                    <div className="order-expanded">
                      <OrderTracking status={order.status} />

                      <div className="order-details">
                        <p><strong>Total Amount:</strong> ₹{order.amount}</p>
                        <p><strong>Items:</strong> {order.items.length}</p>
                      </div>

                      <div className="order-items">
                        <h4>Items in this order:</h4>
                        {order.items.map((item, idx) => (
                          <div key={idx} className="item-row">
                            <span>{item.name}</span>
                            <span>x{item.quantity}</span>
                            <span>₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>

                      <div className="order-address">
                        <h4>Delivery Address</h4>
                        <p>{order.address.firstName} {order.address.lastName}</p>
                        <p>{order.address.street}</p>
                        <p>{order.address.city}, {order.address.state} {order.address.zipcode}</p>
                        <p>{order.address.country}</p>
                        <p className="phone">Phone: {order.address.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile