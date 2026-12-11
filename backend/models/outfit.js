
const mongoose = require("mongoose");

const outfitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    occasion: {
      type: String,
    },
    season: {
      type: String,
    },
    items: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Wardrobe",
      },
    ],
    image: {
      type: String,
      default: "",
    },
    userId: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Outfit", outfitSchema);
