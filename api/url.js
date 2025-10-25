const dbConnect = require('../lib/mongoose');
const Video = require('../models/Video');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const { videoId, provider, videoUrl } = req.body;

        const result = await Video.updateOne(
            { id: videoId, provider },
            { $set: { videoUrl } },
            { upsert: true }
        );

        res.status(200).json({ success: true, modified: result.modifiedCount });
    } catch (error) {
        console.error('URL error:', error);
        res.status(200).json({ success: false, error: error.message });
    }
};
