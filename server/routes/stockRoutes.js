import express from 'express';
import { getAllStocks, getStockBySymbol } from '../controllers/stockController.js';
import { protect } from '../controllers/authController.js';

const router = express.Router();

// GET /api/stocks -> सारे स्टॉक्स लाएगा
router.route('/').get(getAllStocks);

// GET /api/stocks/RELIANCE -> सिर्फ Reliance का डेटा लाएगा
// अगर आप चाहते हैं कि सिर्फ लॉग इन यूज़र ही इसे देख पाए, तो आप protect मिडलवेयर लगा सकते हैं:
// router.route('/:symbol').get(protect, getStockBySymbol);
router.route('/:symbol').get(getStockBySymbol); 

export default router;