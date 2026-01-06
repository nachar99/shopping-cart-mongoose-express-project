const mongoose = require("mongoose");
require("dotenv").config();

function connectDatabase() {
  mongoose.connect(process.env.MONGODB_URI);
  console.log("connecting to database...");

  const database = mongoose.connection;

  database.on("error", (error) => {
    console.log("error failed to connect due to", error);
  });

  database.once("open", () => {
    console.log("successfully connected to", database.name);
  });

  database.on("disconnected", () => {
    console.log("disconnected...");
  });
}

module.exports = connectDatabase;
