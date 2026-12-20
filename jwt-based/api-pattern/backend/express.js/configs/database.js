const mongoose = require("mongoose");

// keep mongoose 6 behaviour and silence the mongoose 7 warning
mongoose.set("strictQuery", true);

const connectDB = async (url) => {
  const conn = await mongoose.connect(url);
  console.log(`mongodb connected: ${conn.connection.host}`.cyan.underline);
  return conn;
};

module.exports = connectDB;
