import mongoose from 'mongoose';

const stockSchema = new mongoose.Schema(
  {
    symbol: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      index: true,
    },
    companyName: {
      type: String,
      required: true,
    },
    currentPrice: {
      type: Number,
      required: true,
    },
    sector: String,
    industry: String,
    marketCap: Number,
    peRatio: Number,
    roe: Number,
    dividendYield: Number,
    volume: Number,
    high52Week: Number,
    low52Week: Number,
    historicalData: [
      {
        date: Date,
        open: Number,
        high: Number,
        low: Number,
        close: Number,
        volume: Number,
      },
    ],
  },
  { timestamps: true }
);

const Stock = mongoose.model('Stock', stockSchema);
export default Stock;