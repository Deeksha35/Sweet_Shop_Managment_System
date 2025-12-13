const Sweet = require('../models/Sweet');

/**
 * Purchase a sweet (decrease quantity)
 */
async function purchaseSweet(req, res) {
  try {
    const { quantity = 1 } = req.body;
    const sweetId = req.params.id;

    // Validate quantity
    if (quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be greater than 0',
      });
    }

    const sweet = await Sweet.findById(sweetId);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        message: 'Sweet not found',
      });
    }

    // Check if sufficient quantity is available
    if (sweet.quantity < quantity) {
      return res.status(400).json({
        success: false,
        message: `Insufficient quantity. Available: ${sweet.quantity}, Requested: ${quantity}`,
      });
    }

    // Update quantity
    sweet.quantity -= quantity;
    await sweet.save();

    return res.status(200).json({
      success: true,
      message: `Successfully purchased ${quantity} ${sweet.name}(s)`,
      data: {
        sweetId: sweet._id,
        name: sweet.name,
        quantityPurchased: quantity,
        remainingQuantity: sweet.quantity,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Restock a sweet (increase quantity) - Admin only
 */
async function restockSweet(req, res) {
  try {
    const { quantity } = req.body;
    const sweetId = req.params.id;

    // Validate quantity
    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid quantity to restock',
      });
    }

    const sweet = await Sweet.findById(sweetId);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        message: 'Sweet not found',
      });
    }

    // Update quantity
    sweet.quantity += quantity;
    await sweet.save();

    return res.status(200).json({
      success: true,
      message: `Successfully restocked ${quantity} units`,
      data: {
        sweetId: sweet._id,
        name: sweet.name,
        quantityAdded: quantity,
        totalQuantity: sweet.quantity,
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = { purchaseSweet, restockSweet };
