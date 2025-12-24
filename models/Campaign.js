const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
  title: String,
  description: String,
  status: { type: String, enum: ["active", "past"], default: "active" },
  countries: [String],
  tags: [String],
});

module.exports = mongoose.model("Campaign", campaignSchema);
