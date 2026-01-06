const CartItem = require("../models/CartItem");
//    - Create getAllItems function
//    - Create getItemById function
//    - Create createItem function
//    - Create updateItem function
//    - Create deleteItem function
//    - Add try/catch error handling

const getAllCartItems = async (req, res) => {
  try {
    const items = await CartItem.find()
      .populate("user", "name email")
      .populate("product", "name price");
    res.json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const getItemsByUserId = async (req, res) => {
  try {
    const userItems = await CartItem.find({ user: req.params.userId }).populate(
      "product",
      "name price category"
    );
    res.json(userItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const getCartItemsById = async (req, res) => {
  try {
    const item = await CartItem.findById(req.params.id)
      .populate("user", "name email")
      .populate("product", "name price");
    if (!item) {
      return res.status(404).json({
        error: "Cart Item not found...",
      });
    }
    res.json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
const createCartItem = async (req, res) => {
  try {
    const newItem = await CartItem.create(req.body);
    const populatedNewItem = await CartItem.findById(newItem._id)
      .populate("user", "name email")
      .populate("product", "name price");

    res.status(201).json(populatedNewItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
const updateCartItemById = async (req, res) => {
  try {
    const updatedItem = await CartItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate("user", "name email")
      .populate("product", "name price");
    if (!updatedItem) {
      return res.status(404).json({
        error: "Cart Item not found...",
      });
    }
    res.json(updatedItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
const deleteCartItemById = async (req, res) => {
  try {
    const deletedItem = await CartItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({
        error: "Cart Item not found...",
      });
    }
    res.json({ message: "Cart Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllCartItems,
  getItemsByUserId,
  getCartItemsById,
  createCartItem,
  updateCartItemById,
  deleteCartItemById,
};
