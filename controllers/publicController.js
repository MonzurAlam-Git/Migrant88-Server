const Podcast = require("../models/Podcast");

async function getPodcasts(req, res) {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const podcasts = await Podcast.find({ status: "published" })
    .skip(skip)
    .limit(limit);
  res.json({ page, limit, data: podcasts });
}

module.exports = { getPodcasts };
