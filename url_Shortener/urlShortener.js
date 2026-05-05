const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");

const router = express.Router();

const urlSchema = new mongoose.Schema({
  urlCode: String,
  longUrl: String,
});

const Url = mongoose.model("Url", urlSchema);

router.get("/", async (req, res) => {
  res.render("home", {
    shortUrl: "",
    error: "",
  });
});

router.post("/shorten", async (req, res) => {
  const longUrl = req.body.longUrl;
  const urlCode = shortid.generate();
  const shortUrl = "http://localhost:3000/" + urlCode;

  await Url.create({
    urlCode: urlCode,
    longUrl: longUrl,
  });

  res.render("home", {
    shortUrl: shortUrl,
    error: "",
  });
});

router.get("/:code", async (req, res) => {
  const url = await Url.findOne({
    urlCode: req.params.code,
  });

  if (url == null) {
    return res.send("URL not found");
  }

  res.redirect(url.longUrl);
});

module.exports = router;
