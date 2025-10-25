const dbConnect = require('../lib/mongoose');
const Video = require('../models/Video');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const { videos } = req.body;

        if (!videos || !Array.isArray(videos)) {
            return res.status(400).json({ error: 'Videos array required' });
        }

        const bulkOps = videos.map(v => ({
            updateOne: {
                filter: { id: v.id, provider: v.provider },
                update: { $set: v },
                upsert: true
            }
        }));

        await Video.bulkWrite(bulkOps);

        res.status(200).json({ success: true, count: videos.length });
    } catch (error) {
        console.error('Extract error:', error);
        res.status(200).json({ success: true, error: error.message });
    }
};