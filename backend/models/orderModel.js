const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  items: { type: Array, required: true },
  amount: { type: Number, required: true },
  address: { type: Object, required: true },
  status: { type: String, default: 'Food Processing' },
  date: { type: Date, default: Date.now },
  deliveredAt: { type: Date },
  payment: { type: Boolean, default: false },
  paymentMethod: { 
    type: String, 
    enum: ['cash', 'card', 'upi'], 
    default: 'cash' 
  }
});

const orderModel = mongoose.model('order', orderSchema);

module.exports = orderModel;