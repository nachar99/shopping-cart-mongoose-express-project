const mongoose = require("mongoose");
const User = require("./User");
const Product = require("./Product");
// CartItems Collection:
// - user (ObjectId, ref: User, required)
// - product (ObjectId, ref: Product, required)
// - quantity (Number, required, min 1, max 99)
// - createdAt, updatedAt (timestamps)
// ```

const CartItemSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: User,
      required: [true, "User is required..."],
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: Product,
      required: [true, "Product is required..."],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required..."],
      min: 1,
      max: 99,
    },
  },
  {
    timestamps: true,
  }
);

const CartItems = mongoose.model("CartItems", CartItemSchema);
module.exports = CartItems;
