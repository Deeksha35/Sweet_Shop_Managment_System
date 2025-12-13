const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const {
  getAllSweets,
  searchSweets,
  getSweetById,
  createSweet,
  updateSweet,
  deleteSweet,
} = require('../controllers/sweetsController');

/**
 * @route   GET /api/sweets
 * @desc    Get all sweets
 * @access  Public
 */
router.get('/', getAllSweets);

/**
 * @route   GET /api/sweets/search
 * @desc    Search sweets by name, category, or price range
 * @access  Public
 */
router.get('/search', searchSweets);

/**
 * @route   GET /api/sweets/:id
 * @desc    Get a single sweet by ID
 * @access  Public
 */
router.get('/:id', getSweetById);

/**
 * @route   POST /api/sweets
 * @desc    Create a new sweet
 * @access  Private/Admin
 */
router.post('/', authenticateToken, isAdmin, createSweet);

/**
 * @route   PUT /api/sweets/:id
 * @desc    Update a sweet
 * @access  Private/Admin
 */
router.put('/:id', authenticateToken, isAdmin, updateSweet);

/**
 * @route   DELETE /api/sweets/:id
 * @desc    Delete a sweet
 * @access  Private/Admin
 */
router.delete('/:id', authenticateToken, isAdmin, deleteSweet);

module.exports = router;
