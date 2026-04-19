const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { auth, isManagement } = require('../middleware/auth');

// POST new order
router.post('/', auth, async (req, res) => {
  try {
    const { items, total, specialInstructions } = req.body;

    if (!items || items.length === 0 || !total) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const order = new Order({
      userId: req.userId,
      items,
      total,
      specialInstructions: specialInstructions || '',
      status: 'Pending'
    });

    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order', message: error.message });
  }
});

// GET all orders (Management only) or user's orders (Students)
router.get('/', auth, async (req, res) => {
  try {
    let orders;
    
    if (req.userRole === 'management') {
      // Management can see all orders
      orders = await Order.find().populate('items.foodItemId').sort({ createdAt: -1 });
    } else {
      // Students can see only their orders
      orders = await Order.find({ userId: req.userId }).populate('items.foodItemId').sort({ createdAt: -1 });
    }
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders', message: error.message });
  }
});

// GET single order
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.foodItemId');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization: only management or the order owner can view
    if (req.userRole !== 'management' && order.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to view this order' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order', message: error.message });
  }
});

// PUT update order status (Management only)
router.put('/:id/status', auth, isManagement, async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const validStatuses = ['Pending', 'Confirmed', 'Preparing', 'Ready', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: new Date() },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order', message: error.message });
  }
});

// DELETE order
router.delete('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    // Check authorization: only management or the order owner can delete
    if (req.userRole !== 'management' && order.userId.toString() !== req.userId) {
      return res.status(403).json({ error: 'Not authorized to delete this order' });
    }

    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    res.json({ message: 'Order deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete order', message: error.message });
  }
});

module.exports = router;
