const mongoose = require("mongoose");
require("dotenv").config();
const db = () => {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log(`Server is conneted with database`))
    .catch((err) => {
      console.log(err);
      console.log(`Issue while connecting with db`);
      process.exit(1);
    });
};

module.exports = db;
