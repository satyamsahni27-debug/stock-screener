import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';
import AppError from '../utils/AppError.js';

// JWT टोकन बनाने का फंक्शन
const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

// टोकन बनाकर क्लाइंट को भेजने का रीयूज़ेबल फंक्शन
const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);

  // आउटपुट में पासवर्ड न भेजें (सिक्योरिटी के लिए)
  user.password = undefined;

  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user,
    },
  });
};

export const register = async (req, res, next) => {
  try {
    const newUser = await User.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    });

    createSendToken(newUser, 201, res);
  } catch (error) {
    next(error); // एरर को ग्लोबल एरर हैंडलर में भेजें
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. चेक करें कि ईमेल और पासवर्ड दिया गया है या नहीं
    if (!email || !password) {
      return next(new AppError('Please provide email and password!', 400));
    }

    // 2. चेक करें कि यूज़र मौजूद है और पासवर्ड सही है (चूँकि मॉडल में select: false है, हमें इसे अलग से मंगाना होगा)
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.correctPassword(password, user.password))) {
      return next(new AppError('Incorrect email or password', 401));
    }

    // 3. सब कुछ सही होने पर टोकन भेजें
    createSendToken(user, 200, res);
  } catch (error) {
    next(error);
  }
};

// Protected Routes के लिए मिडलवेयर (यह चेक करेगा कि यूज़र लॉगिन है या नहीं)
export const protect = async (req, res, next) => {
  try {
    let token;
    
    // हेडर से टोकन निकालें
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return next(new AppError('You are not logged in! Please log in to get access.', 401));
    }

    // टोकन वेरीफाई करें
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // चेक करें कि यूज़र अभी भी मौजूद है या डिलीट हो गया है
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return next(new AppError('The user belonging to this token no longer exists.', 401));
    }

    // आगे के रूट्स के लिए यूज़र की डिटेल्स req ऑब्जेक्ट में डाल दें
    req.user = currentUser;
    next();
  } catch (error) {
    next(error);
  }
};