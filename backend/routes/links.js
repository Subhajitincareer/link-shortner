import express from 'express';
import { createLink, listLinks } from '../controllers/linkController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

// If you want to allow anonymous shortening, remove `protect` below
router.post('/', protect , createLink);
router.get('/',  protect ,listLinks);

export default router;


