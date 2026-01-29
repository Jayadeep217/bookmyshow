const mongoose = require("mongoose");

const MONGODB_URI = process.env.MONGODB_CONNECTION_URI;

async function dbConnect(params) {
  try {
    console.log("🔃 Connecting to DB...");
    await mongoose.connect(MONGODB_URI);
    console.log("✅ db connection successful");
  } catch (error) {
    const err = new Error("❌ DB Connection Error!\n" + error.message);
    err.original = error;
    throw err;
  }
}

module.exports = { dbConnect };
