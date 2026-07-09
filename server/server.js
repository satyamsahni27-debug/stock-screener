import express from 'express';
import http from 'http';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import { initSocket } from './socket/socket.js';
import stockRoutes from './routes/stockRoutes.js';
import connectDB from './config/db.js';
import globalErrorHandler from './utils/errorHandler.js';
import AppError from './utils/AppError.js';

// Uncaught exceptions listener (अगर कोड में कोई सिंटैक्स एरर या क्रैश हो)
process.on('uncaughtException', (err) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down system safely...');
  console.error(err.name, err.message, err.stack);
  process.exit(1);
});

// .env फ़ाइल को लोड करें
dotenv.config();

const app = express();
const server = http.createServer(app);

// 1. GLOBAL SECURITY MIDDLEWARES
app.use(helmet()); // Secure HTTP headers

const limiter = rateLimit({
  max: 300, // एक IP से 15 मिनट में अधिकतम 300 रिक्वेस्ट
  windowMs: 15 * 60 * 1000, 
  message: 'Too many requests from this IP, please try again in 15 minutes!',
});
app.use('/api', limiter);

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json({ limit: '10kb' })); // Body parser (बड़े पेलोड से बचने के लिए 10kb की लिमिट)

// 2. DATABASE CONNECTION
connectDB();

// 3. HEALTH CHECK ROUTE (सर्वर चेक करने के लिए)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'success', message: 'Stock Screener API is running smoothly.' });
});

// ROUTES API MOUNTING
app.use('/api/auth', authRoutes);
app.use('/api/users', authRoutes);
app.use('/api/stocks', stockRoutes);
// 4. CATCH UNHANDLED ROUTES (अगर कोई गलत URL डाले)
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// 5. GLOBAL ERROR HANDLING MIDDLEWARE
app.use(globalErrorHandler);

// 6. SERVER RUNTIME & REJECTION HANDLER
const port = process.env.PORT || 5000;

initSocket(server);

const runningServer = server.listen(port, () => {
  console.log(`[Core] System listening on port ${port} in ${process.env.NODE_ENV} environment.`);
});

// Unhandled Promise Rejections (जैसे डेटाबेस पासवर्ड गलत हो जाए)
process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down system gracefully...');
  console.error(err.name, err.message);
  runningServer.close(() => {
    process.exit(1);
  });
});