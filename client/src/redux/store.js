import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import watchlistReducer from './watchlistSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    watchlist: watchlistReducer, // यहाँ हमने वॉचलिस्ट को जोड़ दिया
  },
});

export default store;