const express = require('express');
const router = express.Router();
const { authenticateToken, isAdmin } = require('../middleware/auth');
const { purchaseSweet, restockSweet } = require('../controllers/inventoryController');

/**
 * @route   POST /api/inventory/:id/purchase
 * @desc    Purchase a sweet
 * @access  Private
 */
router.post('/:id/purchase', authenticateToken, purchaseSweet);

/**
 * @route   POST /api/inventory/:id/restock
 * @desc    Restock a sweet
 * @access  Private/Admin
 */
router.post('/:id/restock', authenticateToken, isAdmin, restockSweet);

module.exports = router;
