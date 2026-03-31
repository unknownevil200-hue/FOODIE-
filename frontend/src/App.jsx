import React from 'react'
import Navbar from './components/Navbar/Navbar'
import ChatBot from './components/ChatBot/ChatBot'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Footer/Footer'
import Login from './pages/Login/Login'
import OrderSuccess from './pages/OrderSuccess/OrderSuccess'
import Profile from './pages/Profile/Profile'
import OrderDetails from './pages/OrderDetails/OrderDetails'
import StoreContextProvider from './context/StoreContext'
import AuthContextProvider from './context/AuthContext'
import ToastProvider from './components/Toast/ToastProvider'

const App = () => {
  return (
    <ToastProvider>
      <AuthContextProvider>
        <StoreContextProvider>
          <div className='app'>
            <Navbar />
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/cart' element={<Cart />} />
              <Route path='/order' element={<PlaceOrder />} />
              <Route path='/login' element={<Login />} />
              <Route path='/order-success' element={<OrderSuccess />} />
              <Route path='/profile' element={<Profile />} />
              <Route path='/order-details/:orderId' element={<OrderDetails />} />
            </Routes>
          </div>
          <Footer />
          
          {/* Global Chat Support */}
          <ChatBot />
        </StoreContextProvider>
      </AuthContextProvider>
    </ToastProvider>
  )
}

export default App
