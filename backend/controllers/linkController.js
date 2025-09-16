import crypto from 'crypto';
import asyncHandler from '../middlewares/asyncHandler.js';
import Link from '../models/Link.js';

const makeCode = (length = 6) => {
    return crypto.randomBytes(8).toString('base64url').slice(0, length);
};

// @desc    Create a shortened link
// @route   POST /api/links
// @access  Private (optionally public if no auth required)
export const createLink = asyncHandler(async (req, res) => {
    const { url } = req.body;
    if (!url) {
        return res.status(400).json({ success: false, message: 'URL is required' });
    }

    // Ensure absolute URL
    let originalUrl = url.trim();
    if (!/^https?:\/\//i.test(originalUrl)) {
        originalUrl = `https://${originalUrl}`;
    }

    // Generate unique code
    let code = makeCode();
    // Retry on collision (very unlikely)
    // eslint-disable-next-line no-constant-condition
    while (true) {
        // eslint-disable-next-line no-await-in-loop
        const exists = await Link.findOne({ code }).lean();
        if (!exists) break;
        code = makeCode();
    }

    const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    const shortUrl = `${base}/s/${code}`;

    const link = await Link.create({
        originalUrl,
        code,
        shortUrl,
        user: req.user?._id || req.user?.id,
    });

    res.status(201).json({ success: true, data: link });
});

// @desc    List links (most recent first)
// @route   GET /api/links
// @access  Public (restrict if needed)
export const listLinks = asyncHandler(async (req, res) => {
    const limit = Math.min(parseInt(req.query.limit || '20', 10), 100);
    const userId = req.user?._id || req.user?.id;
    const filter = userId ? { user: userId } : { user: null };
    const links = await Link.find(filter)
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();
    res.json({ success: true, data: links });
});

// @desc    Resolve a short code and redirect
// @route   GET /s/:code
// @access  Public
export const resolveCode = asyncHandler(async (req, res) => {
    const { code } = req.params;
    const link = await Link.findOneAndUpdate(
        { code },
        { $inc: { clicks: 1 } },
        { new: true }
    );

    if (!link) {
        return res.status(404).json({ success: false, message: 'Link not found' });
    }

    return res.redirect(link.originalUrl);
});


