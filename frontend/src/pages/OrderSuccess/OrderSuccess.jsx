import React from 'react'
import './OrderSuccess.css'

const OrderSuccess = () => {
  return (
    <div className='order-success'>
      <h1>Order Placed Successfully!</h1>
      <p>Thank you for your order. You will receive a confirmation email shortly.</p>
      <button onClick={() => window.location.href = '/'}>Continue Shopping</button>
    </div>
  )
}

export default OrderSuccess