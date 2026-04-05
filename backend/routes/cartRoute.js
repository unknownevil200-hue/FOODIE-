const express = require('express');
const userModel = require('../models/userModel');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Add to cart
router.post('/add', authMiddleware, async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    if (!userData) {
      return res.json({ success: false, message: 'User not found. Please log in again.' });
    }
    const currentItemsCount = Object.values(userData.cartData || {}).reduce((sum, q) => sum + q, 0);

    if (currentItemsCount >= 50) {
      return res.json({ success: false, message: 'Maximum 50 items allowed in cart' });
    }

    userData.cartData[req.body.itemId] = (userData.cartData[req.body.itemId] || 0) + 1;

    const updatedItemsCount = Object.values(userData.cartData).reduce((sum, q) => sum + q, 0);
    if (updatedItemsCount > 50) {
      return res.json({ success: false, message: 'Maximum 50 items allowed in cart' });
    }

    await userModel.findByIdAndUpdate(req.body.userId, { cartData: userData.cartData });
    res.json({ success: true, message: 'Added To Cart' });
  } catch (error) {
    console.log("Cart Add Error:", error);
    res.json({ success: false, message: 'Error: ' + error.message });
  }
});

// Remove from cart
router.post('/remove', authMiddleware, async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    if (!userData) {
      return res.json({ success: false, message: 'User not found. Please log in again.' });
    }
    if (userData.cartData && userData.cartData[req.body.itemId] > 0) {
      userData.cartData[req.body.itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: userData.cartData });
    res.json({ success: true, message: 'Removed From Cart' });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Get cart data
router.post('/get', authMiddleware, async (req, res) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    if (!userData) {
      return res.json({ success: false, message: 'User not found. Please log in again.' });
    }
    res.json({ success: true, cartData: userData.cartData || {} });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

module.exports = router;