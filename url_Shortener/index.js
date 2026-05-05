const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const urlShortener = require("./urlShortener");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname));

mongoose
  .connect("mongodb://127.0.0.1:27017/urlshortener")
  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log(error));

app.use("/", urlShortener);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
