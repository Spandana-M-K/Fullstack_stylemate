
const express = require("express");
const router = express.Router();

const {
  addItem,
  getItems,
  updateItem,
  deleteItem,
} = require("../controllers/wardrobeController");

const authmiddleware = require("../middleware/authmiddleware");
const upload = require("../middleware/uploadmiddleware");

// Add wardrobe item with image
router.post("/", authmiddleware, upload.single("image"), addItem);

// Other wardrobe operations
router.get("/", authmiddleware, getItems);
router.put("/:id", authmiddleware, upload.single("image"), updateItem);
router.delete("/:id", authmiddleware, deleteItem);

module.exports = router;
