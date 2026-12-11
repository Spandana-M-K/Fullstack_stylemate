
const express = require("express");
const router = express.Router();

const {
  createOutfit,
  getOutfits,
  getOutfitById,
  updateOutfit,
  deleteOutfit,
} = require("../controllers/outfitController");

const authMiddleware = require("../middleware/authmiddleware");

router.post("/", authMiddleware, createOutfit);
router.get("/", authMiddleware, getOutfits);
router.get("/:id", authMiddleware, getOutfitById);
router.put("/:id", authMiddleware, updateOutfit);
router.delete("/:id", authMiddleware, deleteOutfit);

module.exports = router;
