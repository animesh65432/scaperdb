const dbConnect = require('../lib/mongoose');
const Video = require('../models/Video');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const { videoId, provider } = req.body;

        const data = await Video.findOne({
            id: videoId,
            provider
        }).lean();

        res.status(200).json({ data });
    } catch (error) {
        console.error('Details error:', error);
        res.status(200).json({ data: null });
    }
};