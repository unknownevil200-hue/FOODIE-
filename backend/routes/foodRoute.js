const express = require('express');
const foodModel = require('../models/foodModel');

const router = express.Router();

// Add food item
router.post('/add', async (req, res) => {
  const food = new foodModel(req.body);
  try {
    await food.save();
    res.json({ success: true, message: 'Food Added' });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Get all food items
router.get('/list', async (req, res) => {
  try {
    const foods = await foodModel.find({});
    res.json({ success: true, data: foods });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Remove food item
router.post('/remove', async (req, res) => {
  try {
    await foodModel.findByIdAndDelete(req.body.id);
    res.json({ success: true, message: 'Food Removed' });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Search food items
router.get('/search', async (req, res) => {
  const { query } = req.query;
  try {
    const foods = await foodModel.find({ name: { $regex: query, $options: 'i' } });
    res.json({ success: true, data: foods });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Filter food items
router.get('/filter', async (req, res) => {
  const { category, minPrice, maxPrice, rating } = req.query;
  let filter = {};
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = parseFloat(minPrice);
    if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
  }
  if (rating) filter.rating = { $gte: parseFloat(rating) };
  try {
    const foods = await foodModel.find(filter);
    res.json({ success: true, data: foods });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

// Add review
router.post('/review', async (req, res) => {
  const { id, user, rating, comment } = req.body;
  try {
    const food = await foodModel.findById(id);
    food.reviews.push({ user, rating, comment });
    food.rating = food.reviews.reduce((sum, r) => sum + r.rating, 0) / food.reviews.length;
    await food.save();
    res.json({ success: true, message: 'Review added' });
  } catch (error) {
    res.json({ success: false, message: 'Error' });
  }
});

module.exports = router;