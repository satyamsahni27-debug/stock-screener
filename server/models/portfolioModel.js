import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Portfolio must belong to a user'],
    },
    holdings: [
      {
        stock: {
          type: mongoose.Schema.ObjectId,
          ref: 'Stock',
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        averageBuyPrice: {
          type: Number,
          required: true,
        },
      },
    ],
  },
  { timestamps: true }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
export default Portfolio;