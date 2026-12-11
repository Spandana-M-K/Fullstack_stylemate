
const express = require("express");
const router = express.Router();

const {
  addItem,
  getItems,
  updateItem,
  deleteItem,
} = require("../controllers/wardrobecontroller");

const authMiddleware = require("../middleware/authmiddleware");
const upload = require("../middleware/uploadMiddleware");

// Add wardrobe item with image
router.post("/", authMiddleware, upload.single("image"), addItem);

// Other wardrobe operations
router.get("/", authMiddleware, getItems);
router.put("/:id", authMiddleware, upload.single("image"), updateItem);
router.delete("/:id", authMiddleware, deleteItem);

module.exports = router;
