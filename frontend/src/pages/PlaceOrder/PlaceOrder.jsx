import React, { useContext, useState } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../context/StoreContext'
import { ToastContext } from '../../components/Toast/ToastProvider'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems } = useContext(StoreContext)
  const { showSuccess, showError } = useContext(ToastContext)
  const navigate = useNavigate()

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
    instructions: ""
  })

  const [paymentMethod, setPaymentMethod] = useState('cash')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const onChangeHandler = (event) => {
    const name = event.target.name
    const value = event.target.value
    setData(data => ({ ...data, [name]: value }))

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!data.firstName.trim()) newErrors.firstName = 'First name is required'
    if (!data.lastName.trim()) newErrors.lastName = 'Last name is required'
    if (!data.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(data.email)) {
      newErrors.email = 'Email is invalid'
    }
    if (!data.street.trim()) newErrors.street = 'Street address is required'
    if (!data.city.trim()) newErrors.city = 'City is required'
    if (!data.state.trim()) newErrors.state = 'State is required'
    if (!data.zipcode.trim()) newErrors.zipcode = 'Zip code is required'
    if (!data.country.trim()) newErrors.country = 'Country is required'
    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\d{10,}$/.test(data.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be at least 10 digits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const placeOrder = async (event) => {
    event.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    let orderItems = []
    food_list.map((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = item
        itemInfo["quantity"] = cartItems[item._id]
        orderItems.push(itemInfo)
      }
    })

    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2,
      paymentMethod: paymentMethod,
      payment: paymentMethod !== 'cash'
    }

    try {
      let response = await axios.post(`${import.meta.env.VITE_API_URL}/api/order/place`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (response.data.success) {
        // Store payment method info
        localStorage.setItem('lastOrderPaymentMethod', paymentMethod)
        showSuccess('Order placed successfully!', 3000)
        setTimeout(() => navigate('/order-success'), 1500)
      } else {
        showError("Error placing order: " + response.data.message, 5000)
      }
    } catch (error) {
      console.error('Order placement error:', error)
      showError("Error placing order. Please try again.", 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={placeOrder} className='place-order'>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>

        {Object.keys(errors).length > 0 && (
          <div className="form-error">
            Please correct the errors below and try again.
          </div>
        )}

        <div className="multi-fields">
          <div>
            <input
              required
              name='firstName'
              onChange={onChangeHandler}
              value={data.firstName}
              type="text"
              placeholder='First name'
              className={errors.firstName ? 'error' : ''}
            />
            {errors.firstName && <span className="field-error">{errors.firstName}</span>}
          </div>
          <div>
            <input
              required
              name='lastName'
              onChange={onChangeHandler}
              value={data.lastName}
              type="text"
              placeholder='Last name'
              className={errors.lastName ? 'error' : ''}
            />
            {errors.lastName && <span className="field-error">{errors.lastName}</span>}
          </div>
        </div>

        <div>
          <input
            required
            name='email'
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder='Email address'
            className={errors.email ? 'error' : ''}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div>
          <input
            required
            name='street'
            onChange={onChangeHandler}
            value={data.street}
            type="text"
            placeholder='Street address'
            className={errors.street ? 'error' : ''}
          />
          {errors.street && <span className="field-error">{errors.street}</span>}
        </div>

        <div className="multi-fields">
          <div>
            <input
              required
              name='city'
              onChange={onChangeHandler}
              value={data.city}
              type="text"
              placeholder='City'
              className={errors.city ? 'error' : ''}
            />
            {errors.city && <span className="field-error">{errors.city}</span>}
          </div>
          <div>
            <input
              required
              name='state'
              onChange={onChangeHandler}
              value={data.state}
              type="text"
              placeholder='State'
              className={errors.state ? 'error' : ''}
            />
            {errors.state && <span className="field-error">{errors.state}</span>}
          </div>
        </div>

        <div className="multi-fields">
          <div>
            <input
              required
              name='zipcode'
              onChange={onChangeHandler}
              value={data.zipcode}
              type="text"
              placeholder='Zip code'
              className={errors.zipcode ? 'error' : ''}
            />
            {errors.zipcode && <span className="field-error">{errors.zipcode}</span>}
          </div>
          <div>
            <input
              required
              name='country'
              onChange={onChangeHandler}
              value={data.country}
              type="text"
              placeholder='Country'
              className={errors.country ? 'error' : ''}
            />
            {errors.country && <span className="field-error">{errors.country}</span>}
          </div>
        </div>

        <div>
          <input
            required
            name='phone'
            onChange={onChangeHandler}
            value={data.phone}
            type="tel"
            placeholder='Phone number'
            className={errors.phone ? 'error' : ''}
          />
          {errors.phone && <span className="field-error">{errors.phone}</span>}
        </div>

        <textarea
          name='instructions'
          onChange={onChangeHandler}
          value={data.instructions}
          placeholder='Delivery instructions (optional)'
          rows="3"
          style={{
            width: '100%',
            padding: '15px 20px',
            marginBottom: '15px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '16px',
            color: '#333',
            background: '#fff',
            resize: 'vertical',
            fontFamily: 'inherit'
          }}
        />
      </div>

      <div className="place-order-right">
        <div className="payment-section">
          <h2>Payment Method</h2>
          <div className="payment-options">
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="cash"
                checked={paymentMethod === 'cash'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-label">
                💵 Cash on Delivery
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-label">
                💳 Online Payment (Card)
              </span>
            </label>
            <label className="payment-option">
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              <span className="payment-label">
                📱 UPI / Digital Wallet
              </span>
            </label>
          </div>

          {paymentMethod !== 'cash' && (
            <div className="payment-info">
              <p className="info-text">
                You will be redirected to the payment gateway to complete your transaction securely.
              </p>
            </div>
          )}
        </div>

        <div className="cart-total">
          <h2>Order Summary</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>₹{2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>₹{getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button type='submit' disabled={loading}>
            {loading ? 'Processing...' : 'PLACE ORDER'}
          </button>
        </div>
      </div>
    </form>
  )
}

export default PlaceOrder
