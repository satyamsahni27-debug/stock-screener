import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  // अभी के लिए हम कुछ डिफ़ॉल्ट स्टॉक्स रख रहे हैं, बाद में ये डेटाबेस से आएंगे
  items: [
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2950.40, change: '+1.2%' },
    { symbol: 'TATAGOLD', name: 'Tata Gold ETF', price: 62.50, change: '+0.8%' },
  ],
};

const watchlistSlice = createSlice({
  name: 'watchlist',
  initialState,
  reducers: {
    addToWatchlist: (state, action) => {
      // चेक करें कि स्टॉक पहले से वॉचलिस्ट में है या नहीं
      const exists = state.items.find(item => item.symbol === action.payload.symbol);
      if (!exists) {
        state.items.push(action.payload);
      }
    },
    removeFromWatchlist: (state, action) => {
      // सिलेक्ट किए गए स्टॉक को लिस्ट से हटाएँ
      state.items = state.items.filter(item => item.symbol !== action.payload);
    },
  },
});

export const { addToWatchlist, removeFromWatchlist } = watchlistSlice.actions;
export default watchlistSlice.reducer;