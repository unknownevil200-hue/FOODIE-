import React from 'react'
import './OrderTracking.css'

const OrderTracking = ({ status }) => {
  const statuses = [
    { id: 1, name: 'Order Placed', key: 'Food Processing' },
    { id: 2, name: 'Preparing', key: 'Food Preparing' },
    { id: 3, name: 'Out for Delivery', key: 'Out for Delivery' },
    { id: 4, name: 'Delivered', key: 'Delivered' }
  ]

  const getStatusIndex = () => {
    const statusMap = {
      'Food Processing': 0,
      'Food Preparing': 1,
      'Out for Delivery': 2,
      'Delivered': 3
    }
    return statusMap[status] !== undefined ? statusMap[status] : 0
  }

  const currentStatusIndex = getStatusIndex()

  return (
    <div className='order-tracking'>
      <div className="tracking-timeline">
        {statuses.map((item, index) => (
          <div key={item.id} className="tracking-step">
            <div className={`step-circle ${index <= currentStatusIndex ? 'active' : ''}`}>
              <div className="step-number">{index + 1}</div>
            </div>
            <p className={`step-name ${index <= currentStatusIndex ? 'active-text' : ''}`}>
              {item.name}
            </p>
            {index < statuses.length - 1 && (
              <div className={`step-line ${index < currentStatusIndex ? 'active-line' : ''}`}></div>
            )}
          </div>
        ))}
      </div>
      <div className="current-status">
        <h3>Current Status: <span className="status-badge">{status}</span></h3>
      </div>
    </div>
  )
}

export default OrderTracking