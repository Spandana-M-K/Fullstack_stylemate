
const Outfit = require("../models/outfit");
const Wardrobe = require("../models/wardrobe");

// Create outfit
exports.createOutfit = async (req, res) => {
  try {
    const { items = [], ...outfitData } = req.body;

    const validItems = await Wardrobe.find({
      _id: { $in: items },
      userId: req.user.id,
    });

    if (validItems.length !== items.length) {
      return res.status(403).json({
        message: "Some wardrobe items do not belong to you",
      });
    }

    const outfit = await Outfit.create({
      ...outfitData,
      items,
      userId: req.user.id,
    });

    res.status(201).json({
      message: "Outfit created successfully",
      outfit,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all outfits
exports.getOutfits = async (req, res) => {
  try {
    const outfits = await Outfit.find({
      userId: req.user.id,
    }).populate("items");

    res.status(200).json(outfits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single outfit
exports.getOutfitById = async (req, res) => {
  try {
    const outfit = await Outfit.findOne({
      _id: req.params.id,
      userId: req.user.id,
    }).populate("items");

    if (!outfit) {
      return res.status(404).json({
        message: "Outfit not found",
      });
    }

    res.status(200).json(outfit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update outfit
exports.updateOutfit = async (req, res) => {
  try {
    const { userId, ...updates } = req.body;

    if (updates.items !== undefined) {
      if (!Array.isArray(updates.items)) {
        return res.status(400).json({
          message: "Items must be an array",
        });
      }

      const validItems = await Wardrobe.find({
        _id: { $in: updates.items },
        userId: req.user.id,
      });

      if (validItems.length !== updates.items.length) {
        return res.status(403).json({
          message: "Some wardrobe items do not belong to you",
        });
      }
    }

    const outfit = await Outfit.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.user.id,
      },
      updates,
      { new: true, runValidators: true }
    );

    if (!outfit) {
      return res.status(404).json({
        message: "Outfit not found",
      });
    }

    res.status(200).json(outfit);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete outfit
exports.deleteOutfit = async (req, res) => {
  try {
    const outfit = await Outfit.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!outfit) {
      return res.status(404).json({
        message: "Outfit not found",
      });
    }

    res.status(200).json({
      message: "Outfit deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
