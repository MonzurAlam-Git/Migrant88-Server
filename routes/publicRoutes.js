const express = require("express");
const router = express.Router();
const { getPodcasts } = require("../controllers/publicController");

router.get("/", (req, res) => {
  res.json({ message: "Migrant88 Backend API is running" });
});

router.get("/podcasts", getPodcasts);

module.exports = router;
