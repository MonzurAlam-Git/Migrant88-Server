const Podcast = require("../models/Podcast");

async function createPodcast(req, res) {
  const data = req.body;
  const podcast = await Podcast.create(data);
  res.json(podcast);
}

async function updatePodcast(req, res) {
  const podcast = await Podcast.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(podcast);
}

async function deletePodcast(req, res) {
  await Podcast.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
}

module.exports = { createPodcast, updatePodcast, deletePodcast };
