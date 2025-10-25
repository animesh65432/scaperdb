const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
    id: { type: String, required: true },
    videoUrl: { type: String, default: null },
    poster: String,
    title: String,
    page: String,
    provider: String,
    keywords: [String],
    origin: String,
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 604800
    }
}, {
    collection: 'videos',
    timestamps: true
});

videoSchema.index({ id: 1, provider: 1 }, { unique: true });
videoSchema.index({ origin: 1, provider: 1, page: 1 });
videoSchema.index({ keywords: 1, provider: 1, page: 1 });

module.exports = mongoose.models.Video || mongoose.model('Video', videoSchema);