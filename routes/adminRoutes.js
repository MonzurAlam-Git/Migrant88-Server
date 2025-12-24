const express = require("express");
const router = express.Router();
const {
  createPodcast,
  updatePodcast,
  deletePodcast,
} = require("../controllers/adminController");
const firebaseAuth = require("../middlewares/firebaseAuth");
const jwtAuth = require("../middlewares/jwtAuth");
const adminGuard = require("../middlewares/adminGuard");

router.post("/podcast", firebaseAuth, jwtAuth, adminGuard, createPodcast);
router.put("/podcast/:id", firebaseAuth, jwtAuth, adminGuard, updatePodcast);
router.delete("/podcast/:id", firebaseAuth, jwtAuth, adminGuard, deletePodcast);

module.exports = router;
