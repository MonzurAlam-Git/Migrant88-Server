const mongoose = require("mongoose");

const podcastSchema = new mongoose.Schema({
  title: String,
  description: String,
  youtubeUrl: String,
  publishDate: Date,
  status: { type: String, enum: ["draft", "published"], default: "draft" },
});

module.exports = mongoose.model("Podcast", podcastSchema);
