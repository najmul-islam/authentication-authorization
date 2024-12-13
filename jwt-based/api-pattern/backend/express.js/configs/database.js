const mongoose = require("mongoose");

const connectDB = (url) => {
  try {
    const conn = mongoose.connect(url, {
      useNewUrlParser: true,
    });
    console.log(`mongodb connected`.cyan.underline);
    return conn;
  } catch (error) {}
};
module.exports = connectDB;
