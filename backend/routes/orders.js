const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('consumer'), async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod, upiTransactionId } = req.body;
    let totalAmount = 0;

    for (let item of items) {
      const product = await Product.findById(item.product);
      if (!product || product.quantity < item.quantity) {
        return res.status(400).json({ message: 'Product unavailable' });
      }
      totalAmount += product.price * item.quantity;
      product.quantity -= item.quantity;
      await product.save();
    }

    const order = await Order.create({
      consumer: req.user._id,
      items,
      totalAmount,
      deliveryAddress,
      paymentMethod: paymentMethod || 'cod',
      paymentStatus: ['upi', 'card', 'netbanking'].includes(paymentMethod) ? 'completed' : 'pending',
      upiTransactionId
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const query = req.user.role === 'consumer' ? { consumer: req.user._id } : {};
    const orders = await Order.find(query)
      .populate('consumer', 'name email phone')
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/farmer', protect, authorize('farmer'), async (req, res) => {
  try {
    const farmerProducts = await Product.find({ farmer: req.user._id }).select('_id');
    const productIds = farmerProducts.map(p => p._id);
    const orders = await Order.find({ 'items.product': { $in: productIds } })
      .populate('consumer', 'name email phone address')
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = req.body.status || order.status;
    order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
    await order.save();

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
