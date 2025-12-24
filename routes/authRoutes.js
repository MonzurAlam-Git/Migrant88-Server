const express = require("express");
const router = express.Router();
const { login, me } = require("../controllers/authController");
const firebaseAuth = require("../middlewares/firebaseAuth");

router.post("/login", firebaseAuth, login);
router.get("/me", firebaseAuth, me);

module.exports = router;
