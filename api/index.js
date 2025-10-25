require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/scraperdb');

const videoSchema = new mongoose.Schema({
  id: String,
  videoUrl: String,
  poster: String,
  title: String,
  page: String,
  provider: String,
  keywords: [String],
  origin: String
});

const Video = mongoose.model('Video', videoSchema);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/extract', async (req, res) => {
  const { videos } = req.body;
  const bulkOps = videos.map(v => ({
    updateOne: { filter: { id: v.id, provider: v.provider }, update: v, upsert: true }
  }));
  await Video.bulkWrite(bulkOps);
  res.json({ success: true });
});

app.post('/api/search', async (req, res) => {
  const { origin, provider, keywords, page } = req.body;
  const data = await Video.find({ origin, provider, keywords: { $all: keywords }, page });
  res.json({ data });
});

app.post('/api/videos', async (req, res) => {
  const { origin, provider, page } = req.body;
  const data = await Video.find({ origin, provider, page });
  res.json({ data });
});

app.post('/api/details', async (req, res) => {
  const { videoId, provider } = req.body;
  const data = await Video.findOne({ id: videoId, provider });
  res.json({ data });
});

app.post('/api/url', async (req, res) => {
  const { videoId, provider, videoUrl } = req.body;
  await Video.updateOne({ id: videoId, provider }, { videoUrl }, { upsert: true });
  res.json({ success: true });
});

app.post('/api/streams', async (req, res) => {
  const { videoId, provider } = req.body;
  const video = await Video.findOne({ id: videoId, provider, videoUrl: { $ne: null } });
  res.json({ data: video ? { url: video.videoUrl } : null });
});

app.listen(3001, () => console.log('Server on http://localhost:3001'));