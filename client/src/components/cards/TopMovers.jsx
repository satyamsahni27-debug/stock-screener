import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const TopMovers = () => {
  // डमी डेटा (बाद में हम इसे बैकएंड के API से रिप्लेस कर सकते हैं)
  const movers = [
    { symbol: 'TATASTEEL', price: 156.40, change: '+4.2%', isGainer: true },
    { symbol: 'HDFCBANK', price: 1642.10, change: '+2.8%', isGainer: true },
    { symbol: 'WIPRO', price: 485.20, change: '+1.5%', isGainer: true },
    { symbol: 'INFY', price: 1420.50, change: '-3.1%', isGainer: false },
    { symbol: 'ITC', price: 412.30, change: '-1.8%', isGainer: false },
  ];

  return (
    <div className="flex flex-col gap-3 h-full overflow-y-auto pr-2 custom-scrollbar">
      {movers.map((stock, index) => (
        <div 
          key={index} 
          className="flex items-center justify-between p-4 bg-slate-800/30 hover:bg-slate-800/60 rounded-xl transition-colors border border-slate-700/50 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            {/* Icon Box */}
            <div className={`p-2.5 rounded-lg ${
              stock.isGainer ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'
            }`}>
              {stock.isGainer ? <FiTrendingUp size={18} /> : <FiTrendingDown size={18} />}
            </div>
            
            {/* Stock Name */}
            <div>
              <h4 className="font-semibold text-slate-200">{stock.symbol}</h4>
              <p className="text-xs text-slate-500 font-medium tracking-wide">NSE</p>
            </div>
          </div>
          
          {/* Price & Change */}
          <div className="text-right">
            <p className="font-bold text-slate-200">₹{stock.price.toFixed(2)}</p>
            <p className={`text-sm font-medium ${
              stock.isGainer ? 'text-green-400' : 'text-red-400'
            }`}>
              {stock.change}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TopMovers;