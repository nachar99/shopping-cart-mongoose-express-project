const express = require("express");
const router = express.Router();
const cartItemController = require("../controllers/cartItemController");

router.get("/", cartItemController.getAllCartItems);
router.get("/:id", cartItemController.getCartItemsById);
router.post("/", cartItemController.createCartItem);
router.put("/:id", cartItemController.updateCartItemById);
router.delete("/:id", cartItemController.deleteCartItemById);

module.exports = router;
