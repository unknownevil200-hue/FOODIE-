# 🍔 Food Delivery App - Complete Setup Guide

## Features Implemented

1. **📄 PDF Invoice Download** - Generate and download invoices
2. **💬 Chat Support / Chatbot** - 24/7 customer support with AI-like responses
3. **🔔 Notifications System** - Toast + Email notifications
4. **📍 Real-Time Location Tracking** - Map-based delivery tracking

---

## 📋 Prerequisites

- **Node.js** v16+ and **npm**
- **MongoDB** (local or cloud - MongoDB Atlas)
- **Git**
- **Google Maps API Key** (free tier available)
- **Gmail Account** (for email notifications)

---

## 🚀 Step-by-Step Setup

### PART 1: BACKEND SETUP

#### 1.1 Install Backend Dependencies

```bash
cd backend
npm install pdfkit nodemailer
```

These commands are already included in updated `package.json`.

#### 1.2 Configure Environment Variables

Create/Update `.env` file in backend root:

```env
# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/food-delivery
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/food-delivery

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Server Configuration
PORT=4000

# Email Configuration (Gmail Example)
# IMPORTANT: Use App Password, not your main password!
# Steps to generate Gmail App Password:
# 1. Go to https://myaccount.google.com/apppasswords
# 2. Select "Mail" and "Windows Computer" (or your device)
# 3. Copy the generated 16-character password
# 4. Paste it below without spaces

EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx

# Google Maps API Key
REACT_APP_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# Stripe (for future use)
STRIPE_SECRET_KEY=sk_test_your_stripe_key_here

# Frontend URL
VITE_API_URL=https://your-backend.onrender.com

# Environment
NODE_ENV=development
```

#### 1.3 Verify Backend Files Created

Check if these files exist:
- ✅ `backend/services/pdfService.js` - PDF generation
- ✅ `backend/services/emailService.js` - Email notifications
- ✅ `backend/controllers/orderController.js` - Order logic
- ✅ `backend/.env` - Environment variables

#### 1.4 Update Server.js (if needed)

Make sure `server.js` has:
```javascript
require('dotenv').config(); // At the top
```

#### 1.5 Start Backend Server

```bash
cd backend
npm start
# or for development with auto-reload:
npm run dev
```

✅ Backend should be running on `${import.meta.env.VITE_API_URL}`

---

### PART 2: FRONTEND SETUP

#### 2.1 Install Frontend Dependencies

GoogleMaps is loaded via CDN, so no npm install needed for it.

#### 2.2 Configure Google Maps API

**Get Your Google Maps API Key:**

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable these APIs:
   - Maps JavaScript API
   - Places API
   - Geometry Library
4. Go to Credentials → Create API Key
5. Restrict to HTTP referrers: `localhost:5173` and your domain

**Update index.html:**

Open `frontend/index.html` and replace:
```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&libraries=places,geometry"></script>
```

with your actual API key.

#### 2.3 Verify Frontend Files Created

Check if these files exist:
- ✅ `frontend/src/components/ChatBot/ChatBot.jsx` - Chat component
- ✅ `frontend/src/components/ChatBot/ChatBot.css` - Chat styles
- ✅ `frontend/src/components/MapTracker/MapTracker.jsx` - Map component
- ✅ `frontend/src/components/MapTracker/MapTracker.css` - Map styles
- ✅ `frontend/src/components/Invoice/Invoice.jsx` - Invoice component
- ✅ `frontend/src/components/Toast/ToastProvider.jsx` - Toast provider

#### 2.4 Verify Component Integration

Check that `frontend/src/App.jsx` includes:

```javascript
import ChatBot from './components/ChatBot/ChatBot'
import MapTracker from './components/MapTracker/MapTracker'
import ToastProvider from './components/Toast/ToastProvider'

// Inside App component:
<ToastProvider>
  <AuthContextProvider>
    <StoreContextProvider>
      {/* routes */}
      <ChatBot /> {/* Floating chat button */}
    </StoreContextProvider>
  </AuthContextProvider>
</ToastProvider>
```

#### 2.5 Start Frontend Server

```bash
cd frontend
npm run dev
```

✅ Frontend should be running on `http://localhost:5173`

---

## ✨ FEATURES USAGE GUIDE

### 1️⃣ PDF Invoice Download

**How it works:**
1. User completes an order
2. Goes to Profile → View Order Details
3. Sees "📥 Download Invoice" button
4. Click to download invoice as PDF

**Technical Details:**
- API: `GET /api/order/:orderId/invoice`
- Uses PDFKit on backend
- Generates professional PDF with order details
- Downloads to user's device

**Files:**
- Backend: `services/pdfService.js`, `controllers/orderController.js`
- Frontend: `pages/OrderDetails/OrderDetails.jsx`

---

### 2️⃣ Chat Support / Chatbot

**How it works:**
1. Floating chat button appears in bottom-right (💬)
2. Click to open chat modal
3. Type message or click quick action buttons
4. Bot responds with helpful information

**Predefined Topics:**
- Order Status - Check delivery status
- Payment Issues - Refund & payment help
- Cancel Order - Order cancellation
- Contact Info - Support contact details
- Features - App features explanation

**Customization:**
Edit `ChatBot.jsx` `getBotResponse()` function:

```javascript
const responses = {
  'order status': {
    text: "Your custom response...",
    typing: 2000 // Response delay in ms
  },
  // Add more keywords...
};
```

**Files:**
- Frontend: `components/ChatBot/ChatBot.jsx`, `ChatBot.css`

---

### 3️⃣ Notification System

#### a) Toast Notifications (Frontend)

**Automatic Toast Triggers:**
- Account created ✅
- Login successful ✅
- Order placed ✅
- Error messages ❌

**How to Use Toast in Components:**

```javascript
import { useContext } from 'react';
import { ToastContext } from './components/Toast/ToastProvider';

function MyComponent() {
  const { showSuccess, showError, showWarning } = useContext(ToastContext);

  const handleAction = () => {
    showSuccess('Action completed!');
    // or
    showError('Something went wrong!');
    // or
    showWarning('Please be careful!');
  };

  return <button onClick={handleAction}>Do Action</button>;
}
```

**Files:**
- Frontend: `components/Toast/Toast.jsx`, `ToastProvider.jsx`, `Toast.css`

#### b) Email Notifications (Backend)

**Automatic Email Triggers:**
1. **Order Confirmation Email** - When order is placed
2. **Order Status Update Email** - When status changes (Food Processing, Out for Delivery, Delivered)

**Email Templates:**
- Professional HTML templates with order details
- Includes order breakdown, delivery address, payment info
- Status updates with custom messages

**Configuration:**

**Gmail Setup (Recommended):**
1. Enable 2-Factor Authentication on Gmail
2. Generate App Password:
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Windows Computer"
   - Copy the 16-character password
3. Add to `.env`:
   ```
   EMAIL_SERVICE=gmail
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
   ```

**Other Email Services (Outlook, Yahoo, etc):**
```env
# Outlook/Hotmail
EMAIL_SERVICE=outlook
EMAIL_USER=your_email@outlook.com
EMAIL_PASSWORD=your_app_password

# Custom Server
EMAIL_SERVICE=custom
EMAIL_HOST=smtp.yourdomain.com
EMAIL_PORT=587
EMAIL_USER=your_email@yourdomain.com
EMAIL_PASSWORD=your_password
```

**Testing Emails:**
Send a test by creating an order in development mode.

**Files:**
- Backend: `services/emailService.js`, `controllers/orderController.js`

---

### 4️⃣ Real-Time Location Tracking

**How it works:**
1. Order placed and shipped
2. When status = "Out for Delivery", map appears in order details
3. Shows:
   - User location (blue pin)
   - Delivery agent location (orange pin)
   - Route between them
   - Agent movement simulation
   - Estimated delivery time

**Features:**
- Real-time map powered by Google Maps API
- Agent location simulated (updates every 200ms)
- Pan and zoom controls
- Mobile responsive
- Fallback if Google Maps API not loaded

**Customization:**

Edit `MapTracker.jsx` to change:
- Starting location: `DEFAULT_USER_LAT`, `DEFAULT_USER_LNG`
- Restaurant location: `DEFAULT_RESTAURANT_LAT`, `DEFAULT_RESTAURANT_LNG`
- Agent movement speed: Change `200` in `setInterval()`

**Files:**
- Frontend: `components/MapTracker/MapTracker.jsx`, `MapTracker.css`

---

## 🔗 API ENDPOINTS

| Feature | Method | Endpoint | Auth | Description |
|---------|--------|----------|------|-------------|
| **Order** | POST | `/api/order/place` | ✅ | Place order + trigger emails |
| **Order** | POST | `/api/order/userorders` | ✅ | Get user's orders |
| **Order** | POST | `/api/order/status` | Admin | Update order status + trigger email |
| **Invoice** | GET | `/api/order/:id/invoice` | ✅ | Download invoice as PDF |
| **Invoice** | GET | `/api/order/:id/invoice-view` | ✅ | View invoice in browser |

---

## 🧪 Testing Checklist

### Backend Testing

- [ ] Start MongoDB
- [ ] Start backend server (`npm start`)
- [ ] Check console for "Server running on port 4000"
- [ ] Test API endpoints with Postman/Insomnia

### Frontend Testing

- [ ] Frontend server running (`npm run dev`)
- [ ] Login/Register works
- [ ] Chat button appears (bottom-right)
- [ ] Chat opens and responds to messages
- [ ] Place order successfully
- [ ] Receive order confirmation email
- [ ] Order appears in Profile
- [ ] Map shows when status = "Out for Delivery"
- [ ] Download Invoice button works
- [ ] Toast notifications appear

### Email Testing

- [ ] Place test order
- [ ] Check email inbox for confirmation
- [ ] Manually update order status in MongoDB or admin panel
- [ ] Check email for status update

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "MONGO_URI is not defined"**
- Solution: Add `MONGO_URI` to `.env` file

**Error: "Cannot find module 'pdfkit'"**
- Solution: Run `npm install pdfkit nodemailer`

**Email not sending**
- Check `.env` credentials are correct
- Use Gmail App Password (not main password)
- Check if "Less secure apps" is enabled (for non-Gmail)
- Add email to spam whitelist

**Error: "listen EADDRINUSE ✗ 4000"**
- Solution: Port 4000 is occupied. Change PORT in `.env` or kill process

### Frontend Issues

**Google Maps not loading**
- Check API key in `index.html`
- Verify API is enabled in Google Cloud Console
- Check referrer restrictions (should include `localhost:5173`)
- Map will show fallback UI if API not loaded

**Chat button not appearing**
- Check `ChatBot.jsx` is imported in `App.jsx`
- Clear browser cache (Ctrl+Shift+Del)
- Check z-index in CSS (should be 99+)

**Invoice download fails**
- Check backend is running
- Verify auth token is valid
- Check Order ID is correct
- PDFKit should be installed

---

## 📚 File Structure Summary

```
backend/
├── services/
│   ├── pdfService.js          ← PDF Generation
│   └── emailService.js        ← Email Notifications
├── controllers/
│   └── orderController.js     ← Order Logic with PDFs & Emails
├── routes/
│   └── orderRoute.js          ← Routes using controllers
└── .env                       ← Configuration

frontend/src/
├── components/
│   ├── ChatBot/
│   │   ├── ChatBot.jsx        ← Chat Component
│   │   └── ChatBot.css
│   ├── MapTracker/
│   │   ├── MapTracker.jsx     ← Map Component
│   │   └── MapTracker.css
│   └── Invoice/
│       ├── Invoice.jsx        ← Invoice Display
│       └── Invoice.css
├── pages/
│   └── OrderDetails/
│       └── OrderDetails.jsx   ← Integrated with Map & Invoice
└── App.jsx                    ← Include ChatBot globally
```

---

## 🎯 Next Steps (Optional Enhancements)

1. **Real-Time Tracking** - Integrate with actual delivery GPS
2. **Payment Gateway** - Add Stripe/Razorpay for online payments
3. **Admin Dashboard** - Manage orders, view analytics
4. **AI Chatbot** - Replace keyword matching with actual AI
5. **SMS Notifications** - Add Twilio for SMS alerts
6. **Push Notifications** - Web/mobile push notifications
7. **Rating & Reviews** - Let users rate deliveries
8. **Advanced Analytics** - Track trends, popular items

---

## 🤝 Support

For issues or questions:
1. Check troubleshooting section above
2. Review code comments in each file
3. Visit GitHub issues (if repo exists)
4. Contact development team

---

## ✅ Completion Checklist

- [ ] Backend dependencies installed
- [ ] .env file configured
- [ ] Gmail App Password generated
- [ ] Google Maps API key obtained
- [ ] Frontend dependencies verified
- [ ] All files created
- [ ] App.jsx updated
- [ ] index.html updated
- [ ] Backend server running
- [ ] Frontend server running
- [ ] Database connected
- [ ] All features tested

**🎉 Congratulations! Your food delivery app is fully functional!**

---

## 📜 License & Credits

Built with ❤️ using React, Node.js, MongoDB, and Google Maps API.

Enjoy serving delicious food! 🍕🍔🍜
