import React from 'react';
import useSocket from '../hooks/useSocket';
import TradingChart from '../components/Charts/TradingChart';
import TopMovers from '../components/Cards/TopMovers';

const Dashboard = () => {
  // अपने बैकएंड के URL से सॉकेट कनेक्ट करें
  const { liveData } = useSocket('http://localhost:5000');

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Market Overview</h1>
        <p className="text-slate-400 text-sm mt-1">Live market simulation via WebSockets.</p>
      </div>

      {/* Top Stats Grid (Live Data) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {liveData.length > 0 ? (
          liveData.map((stock) => (
            <div key={stock.symbol} className="glass-panel p-5 transition-transform hover:-translate-y-1 duration-300">
              <h3 className="text-slate-400 text-sm font-medium">{stock.symbol}</h3>
              <div className="mt-2 flex flex-col gap-1">
                <span className="text-2xl font-bold text-white">₹{stock.price}</span>
                <span className={`text-sm font-medium px-2 py-0.5 rounded w-fit ${
                  Number(stock.change) >= 0 
                    ? 'text-green-400 bg-green-400/10' 
                    : 'text-red-400 bg-red-400/10'
                }`}>
                  {Number(stock.change) >= 0 ? '+' : ''}{stock.change}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-slate-500">Waiting for live market data...</div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart Section */}
        <div className="glass-panel p-5 lg:col-span-2 min-h-[420px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-200">RELIANCE - Market Trend</h3>
            <div className="flex gap-2">
              {['1D', '1W', '1M', '1Y'].map(tf => (
                <button key={tf} className="px-2 py-1 text-xs font-medium bg-slate-800/50 hover:bg-blue-500/20 text-slate-300 hover:text-blue-400 rounded transition-colors">
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <TradingChart />
          </div>
        </div>
        
        {/* Top Gainers/Losers Section */}
        <div className="glass-panel p-5 min-h-[420px] flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-slate-200">Top Movers</h3>
            <button className="text-xs font-medium text-blue-400 hover:text-blue-300">View All</button>
          </div>
          
          <div className="flex-1 w-full mt-2">
            <TopMovers />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;