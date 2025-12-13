const Sweet = require('../models/Sweet');

/**
 * Get all sweets with pagination
 */
async function getAllSweets(req, res) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const sweets = await Sweet.find()
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Sweet.countDocuments();

    return res.status(200).json({
      success: true,
      data: sweets,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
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
 * Search sweets by name, category, or price range
 */
async function searchSweets(req, res) {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const query = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    if (category) {
      query.category = category;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = parseFloat(minPrice);
      if (maxPrice) query.price.$lte = parseFloat(maxPrice);
    }

    const sweets = await Sweet.find(query).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: sweets.length,
      data: sweets,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Get a single sweet by ID
 */
async function getSweetById(req, res) {
  try {
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        message: 'Sweet not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: sweet,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Create a new sweet (Admin only)
 */
async function createSweet(req, res) {
  try {
    const { name, description, category, price, quantity, image, rating } = req.body;

    // Validation
    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: name, category, price, quantity',
      });
    }

    const sweet = new Sweet({
      name,
      description,
      category,
      price,
      quantity,
      image,
      rating,
    });

    await sweet.save();

    return res.status(201).json({
      success: true,
      message: 'Sweet created successfully',
      data: sweet,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Update a sweet by ID (Admin only)
 */
async function updateSweet(req, res) {
  try {
    const { name, description, category, price, quantity, image, rating } = req.body;

    let sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        message: 'Sweet not found',
      });
    }

    // Update fields if provided
    if (name !== undefined) sweet.name = name;
    if (description !== undefined) sweet.description = description;
    if (category !== undefined) sweet.category = category;
    if (price !== undefined) sweet.price = price;
    if (quantity !== undefined) sweet.quantity = quantity;
    if (image !== undefined) sweet.image = image;
    if (rating !== undefined) sweet.rating = rating;

    await sweet.save();

    return res.status(200).json({
      success: true,
      message: 'Sweet updated successfully',
      data: sweet,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

/**
 * Delete a sweet by ID (Admin only)
 */
async function deleteSweet(req, res) {
  try {
    const sweet = await Sweet.findByIdAndDelete(req.params.id);

    if (!sweet) {
      return res.status(404).json({
        success: false,
        message: 'Sweet not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Sweet deleted successfully',
      data: sweet,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  getAllSweets,
  searchSweets,
  getSweetById,
  createSweet,
  updateSweet,
  deleteSweet,
};
