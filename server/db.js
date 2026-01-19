const mongoose = require("mongoose");

const MONGODB_IP = "localhost";
const MONGODB_PORT = 27017;
const MONGODB_DBNAME = "temp";
const MONGODB_URI = `mongodb://${MONGODB_IP}:${MONGODB_PORT}/${MONGODB_DBNAME}`;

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
