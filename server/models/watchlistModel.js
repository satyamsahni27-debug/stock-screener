import mongoose from 'mongoose';

const watchlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Watchlist must belong to a user'],
    },
    stocks: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Stock',
      },
    ],
  },
  { timestamps: true }
);

// जब भी वॉचलिस्ट मंगाए, तो स्टॉक्स की डिटेल्स भी साथ में लाए
watchlistSchema.pre(/^find/, function (next) {
  this.populate({
    path: 'stocks',
    select: 'symbol companyName currentPrice',
  });
  next();
});

const Watchlist = mongoose.model('Watchlist', watchlistSchema);
export default Watchlist;