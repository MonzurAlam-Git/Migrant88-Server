const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ["country", "countryDossier", "sectorDossier"],
    required: true,
  },
  title: String,
  summary: String,
  countryOrSector: String,
  content: String,
  publishedAt: Date,
  status: { type: String, enum: ["draft", "published"], default: "draft" },
});

module.exports = mongoose.model("Report", reportSchema);
