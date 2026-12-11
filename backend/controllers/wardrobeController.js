
const Wardrobe = require("../models/wardrobe");

// Add wardrobe item
exports.addItem = async (req, res) => {
  try {
    const item = await Wardrobe.create({
      ...req.body,
      image: req.file
        ? `/uploads/${req.file.filename}`
        : "",
      userId: req.user.id,
    });

    res.status(201).json({
      message: "Wardrobe item added successfully",
      item,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get wardrobe items
exports.getItems = async (req, res) => {
  try {
    const items = await Wardrobe.find({
      userId: req.user.id,
    });

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update wardrobe item
exports.updateItem = async (req, res) => {
  try {
    const { userId, ...updates } = req.body;

    if (req.file) {
      updates.image = `/uploads/${req.file.filename}`;
    }

    const item = await Wardrobe.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      updates,
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete wardrobe item
exports.deleteItem = async (req, res) => {
  try {
    const item = await Wardrobe.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    res.status(200).json({
      message: "Item deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
