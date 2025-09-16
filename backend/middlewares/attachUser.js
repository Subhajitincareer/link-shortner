import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Attaches req.user if a valid Bearer token is present. Does not block on failure.
export default async function attachUser(req, res, next) {
    try {
        const auth = req.headers.authorization || '';
        const hasBearer = auth.startsWith('Bearer ');
        if (!hasBearer) return next();

        const token = auth.split(' ')[1];
        if (!token) return next();

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded?.id) return next();

        const user = await User.findById(decoded.id).select('-password').lean();
        if (user) {
            req.user = user;
        }
    } catch (err) {
        // ignore invalid token and continue without user
    }
    return next();
}


