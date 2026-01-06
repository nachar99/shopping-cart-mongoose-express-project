const mongoose = require("mongoose");

// Users Collection:
// - name (String, required, 2-50 characters)
// - email (String, required, unique, lowercase)
// - address (String, optional, max 200 characters)
// - createdAt, updatedAt (timestamps)

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required..."],
      minlength: 2,
      maxlength: 50,
    },
    email: {
      type: String,
      required: [true, "Email is required..."],
      unique: true,
      lowercase: true,
    },
    address: {
      type: String,
      maxlength: 200,
    },
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model("Users", userSchema);
module.exports = User;
