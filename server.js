const connectDatabase = require("./config/database");
const express = require("express");
require("dotenv").config();
const cartItemController = require("./controllers/cartItemController");

// routes
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const cartItemRoutes = require("./routes/cartItemRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

connectDatabase();

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart-items", cartItemRoutes);

app.get("/api/users/:userId/cart-items", cartItemController.getItemsByUserId);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\nShopping Cart API Server`);
    console.log(`========================`);
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`\nAvailable Endpoints:`);
    console.log(`\nUsers:`);
    console.log(`  GET    /api/users`);
    console.log(`  GET    /api/users/:id`);
    console.log(`  POST   /api/users`);
    console.log(`  PUT    /api/users/:id`);
    console.log(`  DELETE /api/users/:id`);
    console.log(`\nProducts:`);
    console.log(`  GET    /api/products`);
    console.log(`  GET    /api/products/:id`);
    console.log(`  POST   /api/products`);
    console.log(`  PUT    /api/products/:id`);
    console.log(`  DELETE /api/products/:id`);
    console.log(`\nCart Items:`);
    console.log(`  GET    /api/cart-items`);
    console.log(`  GET    /api/users/:userId/cart-items`);
    console.log(`  GET    /api/cart-items/:id`);
    console.log(`  POST   /api/cart-items`);
    console.log(`  PUT    /api/cart-items/:id`);
    console.log(`  DELETE /api/cart-items/:id`);
    console.log(`\n========================\n`);
  });
}

module.exports = app;
