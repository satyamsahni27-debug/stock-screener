import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST रिक्वेस्ट्स
router.post('/register', register);
router.post('/login', login);

export default router;