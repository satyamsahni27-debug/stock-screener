import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { FiTrendingUp, FiTrendingDown, FiTrash2, FiPlus } from 'react-icons/fi';
import { removeFromWatchlist } from '../redux/watchlistSlice';
import { Link } from 'react-router-dom';

const Watchlist = () => {
  // Redux store से वॉचलिस्ट का डेटा निकालें
  const { items: watchlist } = useSelector((state) => state.watchlist);
  const dispatch = useDispatch();

  const handleRemove = (symbol) => {
    dispatch(removeFromWatchlist(symbol));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">My Watchlist</h1>
          <p className="text-slate-400 text-sm mt-1">Track your favorite stocks in real-time.</p>
        </div>
        <Link to="/screener" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-500/20">
          <FiPlus /> Add Stock
        </Link>
      </div>

      {/* Watchlist Grid */}
      {watchlist.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map((stock) => {
            const isPositive = String(stock.change).includes('+');
            return (
              <div key={stock.symbol} className="glass-panel p-5 relative group hover:border-blue-500/30 transition-all duration-300">
                <button 
                  onClick={() => handleRemove(stock.symbol)}
                  className="absolute top-4 right-4 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove from Watchlist"
                >
                  <FiTrash2 size={18} />
                </button>
                
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-slate-200">{stock.symbol}</h3>
                  <p className="text-xs text-slate-400 truncate pr-6">{stock.name}</p>
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">CMP</p>
                    <p className="text-2xl font-bold text-white">₹{Number(stock.price).toFixed(2)}</p>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-md text-sm font-medium ${
                    isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {isPositive ? <FiTrendingUp size={16} /> : <FiTrendingDown size={16} />}
                    {stock.change}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel p-10 text-center flex flex-col items-center justify-center min-h-[400px]">
          <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4 text-slate-400">
            <FiPlus size={24} />
          </div>
          <h3 className="text-lg font-semibold text-slate-200">Your Watchlist is Empty</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-sm">
            Add stocks from the Screener to keep track of their performance here.
          </p>
          <Link to="/screener" className="mt-6 px-6 py-2 bg-slate-800 hover:bg-slate-700 text-blue-400 font-medium rounded-lg transition-colors border border-slate-700">
            Go to Screener
          </Link>
        </div>
      )}
    </div>
  );
};

export default Watchlist;