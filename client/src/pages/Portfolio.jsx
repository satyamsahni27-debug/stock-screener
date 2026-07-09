import React from 'react';
import { FiBriefcase, FiTrendingUp, FiTrendingDown, FiPieChart } from 'react-icons/fi';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const Portfolio = () => {
  // डमी होल्डिंग्स डेटा 
  const holdings = [
    { symbol: 'RELIANCE', name: 'Reliance Industries', qty: 10, avgPrice: 2500.00, ltp: 2950.40 },
    { symbol: 'TATAGOLD', name: 'Tata Gold ETF', qty: 50, avgPrice: 50.00, ltp: 62.50 },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', qty: 25, avgPrice: 1600.00, ltp: 1642.10 },
    { symbol: 'TCS', name: 'Tata Consultancy Services', qty: 5, avgPrice: 4000.00, ltp: 3840.10 },
  ];

  // पोर्टफोलियो की कैलकुलेशन
  const totalInvested = holdings.reduce((acc, curr) => acc + (curr.qty * curr.avgPrice), 0);
  const currentValue = holdings.reduce((acc, curr) => acc + (curr.qty * curr.ltp), 0);
  const totalPnL = currentValue - totalInvested;
  const pnlPercentage = ((totalPnL / totalInvested) * 100).toFixed(2);
  const isProfit = totalPnL >= 0;

  // PDF Export Function
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("My Portfolio Report", 14, 15);
    doc.autoTable({
      head: [['Symbol', 'Qty', 'LTP', 'Value']],
      body: holdings.map(h => [h.symbol, h.qty, h.ltp.toFixed(2), (h.qty * h.ltp).toFixed(2)]),
    });
    doc.save('portfolio.pdf');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">My Portfolio</h1>
        <p className="text-slate-400 text-sm mt-1">Track your investments and overall returns.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex items-center gap-4 border-t-4 border-t-blue-500">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
            <FiBriefcase size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Total Investment</p>
            <h2 className="text-2xl font-bold text-slate-100">₹{totalInvested.toLocaleString('en-IN')}</h2>
          </div>
        </div>
        
        <div className="glass-panel p-6 flex items-center gap-4 border-t-4 border-t-purple-500">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
            <FiPieChart size={24} />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Current Value</p>
            <h2 className="text-2xl font-bold text-slate-100">₹{currentValue.toLocaleString('en-IN')}</h2>
          </div>
        </div>

        <div className={`glass-panel p-6 flex items-center gap-4 border-t-4 ${isProfit ? 'border-t-green-500' : 'border-t-red-500'}`}>
          <div className={`p-3 rounded-xl ${isProfit ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
            {isProfit ? <FiTrendingUp size={24} /> : <FiTrendingDown size={24} />}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-400">Overall P&L</p>
            <div className="flex items-baseline gap-2">
              <h2 className={`text-2xl font-bold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                {isProfit ? '+' : ''}₹{Math.abs(totalPnL).toLocaleString('en-IN')}
              </h2>
              <span className={`text-sm font-semibold ${isProfit ? 'text-green-400' : 'text-red-400'}`}>
                ({isProfit ? '+' : ''}{pnlPercentage}%)
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="glass-panel overflow-hidden mt-8">
        <div className="p-5 border-b border-slate-700/50 bg-slate-800/20 flex justify-between items-center">
          <h3 className="font-semibold text-slate-200">Your Holdings ({holdings.length})</h3>
          <button 
            onClick={exportPDF}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors"
          >
            Download PDF
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-700/50 bg-slate-800/10 text-slate-400 text-sm">
                <th className="px-6 py-4 font-semibold">Symbol</th>
                <th className="px-6 py-4 font-semibold text-right">Qty.</th>
                <th className="px-6 py-4 font-semibold text-right">Avg. Price</th>
                <th className="px-6 py-4 font-semibold text-right">LTP</th>
                <th className="px-6 py-4 font-semibold text-right">Current Val</th>
                <th className="px-6 py-4 font-semibold text-right">P&L</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((stock, index) => {
                const invested = stock.qty * stock.avgPrice;
                const current = stock.qty * stock.ltp;
                const pnl = current - invested;
                const pnlPercent = ((pnl / invested) * 100).toFixed(2);
                const stockIsProfit = pnl >= 0;

                return (
                  <tr key={index} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-blue-400">{stock.symbol}</p>
                      <p className="text-xs text-slate-500">{stock.name}</p>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-300">{stock.qty}</td>
                    <td className="px-6 py-4 text-right text-slate-300">₹{stock.avgPrice.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-medium text-slate-200">₹{stock.ltp.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right text-slate-200">₹{current.toLocaleString('en-IN')}</td>
                    <td className={`px-6 py-4 text-right font-medium ${stockIsProfit ? 'text-green-400' : 'text-red-400'}`}>
                      <p>{stockIsProfit ? '+' : ''}₹{Math.abs(pnl).toFixed(2)}</p>
                      <p className="text-xs">({stockIsProfit ? '+' : ''}{pnlPercent}%)</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;