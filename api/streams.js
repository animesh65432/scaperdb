const dbConnect = require('../lib/mongoose');
const Video = require('../models/Video');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const { videoId, provider } = req.body;

        const video = await Video.findOne({
            id: videoId,
            provider,
            videoUrl: { $ne: null, $exists: true }
        }).lean();

        res.status(200).json({
            data: video ? { url: video.videoUrl, title: video.title } : null
        });
    } catch (error) {
        console.error('Streams error:', error);
        res.status(200).json({ data: null });
    }
};

