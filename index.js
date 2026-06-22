const express = require("express");

const app = express();

const db = require("./config/db");
db();

require("dotenv").config();
const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is listening to the port ${PORT}`);
});

const blog = require("./routes/auth");

app.use("/api/v1", blog);
