import Stock from '../models/stockModel.js';
import AppError from '../utils/AppError.js';

export const getAllStocks = async (req, res, next) => {
  try {
    // 1A. Filtering (जैसे marketCap[gte]=1000)
    const queryObj = { ...req.query };
    const excludedFields = ['page', 'sort', 'limit', 'fields', 'search'];
    excludedFields.forEach((el) => delete queryObj[el]);

    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);

    let query = Stock.find(JSON.parse(queryStr));

    // 1B. Search Functionality (सिंबल या कंपनी के नाम से)
    if (req.query.search) {
      const searchRegex = new RegExp(req.query.search, 'i'); // 'i' मतलब case-insensitive
      query = query.find({
        $or: [{ symbol: searchRegex }, { companyName: searchRegex }],
      });
    }

    // 2. Sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-marketCap'); // Default: सबसे बड़ी कम्पनियाँ पहले
    }

    // 3. Pagination
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 20; // एक पेज पर 20 स्टॉक्स
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    // क्वेरी एग्जीक्यूट करें
    const stocks = await query;
    const total = await Stock.countDocuments(JSON.parse(queryStr)); // टोटल स्टॉक्स की गिनती

    res.status(200).json({
      status: 'success',
      results: stocks.length,
      total,
      data: {
        stocks,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getStockBySymbol = async (req, res, next) => {
  try {
    const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });

    if (!stock) {
      return next(new AppError('No stock found with that symbol', 404));
    }

    res.status(200).json({
      status: 'success',
      data: {
        stock,
      },
    });
  } catch (error) {
    next(error);
  }
};