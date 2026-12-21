const express = require("express");
const dotenv = require("dotenv").config();
const colors = require("colors");
const cors = require("./configs/cors");
const database = require("./configs/database");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/api/user", require("./routes/user.route"));

// error middleware
app.use(require("./middlewares/notfound.middleware"));
app.use(require("./middlewares/error.middleware"));

const port = process.env.PORT || 5050;
const start = async () => {
  try {
    await database(process.env.MONGODB_URI);
    app.listen(port, () => {
      console.log(`server is listening on port ${port}...`.blue.underline);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
