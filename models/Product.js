const mongoose = require("mongoose");

// Products Collection:
// - name (String, required, 3-100 characters)
// - description (String, required, min 10 characters)
// - price (Number, required, min 0)
// - category (String, enum: Electronics, Clothing, Books, Home, Sports)
// - inStock (Boolean, default true)
// - createdAt, updatedAt (timestamps)

const ProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required..."],
      minlength: 3,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, "Product description is required..."],
      minlength: 10,
    },
    price: {
      type: Number,
      required: [true, "Product price is required..."],
      min: [0, "Price can't be negative..."],
    },
    category: {
      type: String,
      enum: ["Electronics", "Clothing", "Books", "Home", "Sports"],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Products", ProductSchema);
module.exports = Product;
