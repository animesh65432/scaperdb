const dbConnect = require('../lib/mongoose');

module.exports = async (req, res) => {
    try {
        await dbConnect();
        res.status(200).json({
            status: 'ok',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            error: error.message
        });
    }
};
