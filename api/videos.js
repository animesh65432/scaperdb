const dbConnect = require('../lib/mongoose');
const Video = require('../models/Video');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        await dbConnect();
        const { origin, provider, page, keywords } = req.body;

        const query = { origin, provider, page };

        if (keywords && keywords.length > 0) {
            query.keywords = { $in: keywords };
        }

        const data = await Video.find(query)
            .select('id title poster')
            .limit(50)
            .lean();

        res.status(200).json({ data });
    } catch (error) {
        console.error('Videos error:', error);
        res.status(200).json({ data: [] });
    }
};