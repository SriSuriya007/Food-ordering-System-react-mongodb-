const express = require('express');
const router = express.Router();
const FoodItem = require('../models/FoodItem');
const { auth, isManagement } = require('../middleware/auth');

// GET all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await FoodItem.find();
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch menu items', message: error.message });
  }
});

// GET menu items by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const menuItems = await FoodItem.find({ category });
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch menu items', message: error.message });
  }
});

// GET available menu items
router.get('/available', async (req, res) => {
  try {
    const menuItems = await FoodItem.find({ availability: true });
    res.json(menuItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch available items', message: error.message });
  }
});

// GET single menu item
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await FoodItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch menu item', message: error.message });
  }
});

// POST new menu item (Management only)
router.post('/', auth, isManagement, async (req, res) => {
  try {
    const { name, price, category, availability, description, image } = req.body;
    
    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const foodItem = new FoodItem({
      name,
      price,
      category,
      availability: availability !== undefined ? availability : true,
      description,
      image
    });

    const savedItem = await foodItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create menu item', message: error.message });
  }
});

// PUT update menu item (Management only)
router.put('/:id', auth, isManagement, async (req, res) => {
  try {
    const { name, price, category, availability, description, image } = req.body;
    
    const updatedItem = await FoodItem.findByIdAndUpdate(
      req.params.id,
      { name, price, category, availability, description, image },
      { new: true, runValidators: true }
    );

    if (!updatedItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update menu item', message: error.message });
  }
});

// DELETE menu item (Management only)
router.delete('/:id', auth, isManagement, async (req, res) => {
  try {
    const deletedItem = await FoodItem.findByIdAndDelete(req.params.id);
    
    if (!deletedItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete menu item', message: error.message });
  }
});

module.exports = router;
