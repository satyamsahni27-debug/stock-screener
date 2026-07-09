import React, { useState, useMemo } from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { FiFilter, FiSearch, FiStar } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { addToWatchlist, removeFromWatchlist } from '../redux/watchlistSlice';

// डमी डेटा
const defaultData = [
  { symbol: 'RELIANCE', name: 'Reliance Industries', sector: 'Energy', price: 2950.40, change: '+1.2%', pe: 28.5 },
  { symbol: 'TCS', name: 'Tata Consultancy Services', sector: 'IT', price: 3840.10, change: '-0.5%', pe: 31.2 },
  { symbol: 'HDFCBANK', name: 'HDFC Bank', sector: 'Finance', price: 1642.10, change: '+2.8%', pe: 16.4 },
  { symbol: 'INFY', name: 'Infosys', sector: 'IT', price: 1420.50, change: '-3.1%', pe: 24.1 },
  { symbol: 'TATAMOTORS', name: 'Tata Motors', sector: 'Automobile', price: 980.30, change: '+4.5%', pe: 18.9 },
];

const Screener = () => {
  const [sorting, setSorting] = useState([]);
  const [data] = useState(defaultData);

  // Redux Setup
  const dispatch = useDispatch();
  const { items: watchlist } = useSelector(state => state.watchlist);

  // Table Columns (इसे component के अंदर रखा ताकि dispatch का इस्तेमाल कर सकें)
  const columns = useMemo(() => {
    const columnHelper = createColumnHelper();
    return [
      columnHelper.accessor('symbol', {
        header: 'Symbol',
        cell: info => <span className="font-bold text-blue-400">{info.getValue()}</span>,
      }),
      columnHelper.accessor('name', {
        header: 'Company Name',
        cell: info => <span className="text-slate-300">{info.getValue()}</span>,
      }),
      columnHelper.accessor('sector', {
        header: 'Sector',
        cell: info => (
          <span className="px-2 py-1 text-xs font-medium bg-slate-700/50 text-slate-300 rounded-full">
            {info.getValue()}
          </span>
        ),
      }),
      columnHelper.accessor('price', {
        header: 'Price (₹)',
        cell: info => <span className="font-medium text-slate-200">{info.getValue().toFixed(2)}</span>,
      }),
      columnHelper.accessor('change', {
        header: 'Change',
        cell: info => {
          const val = info.getValue();
          const isPositive = val.includes('+');
          return (
            <span className={`font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {val}
            </span>
          );
        },
      }),
      columnHelper.display({
        id: 'actions',
        header: 'Action',
        cell: (info) => {
          const stock = info.row.original;
          // चेक करें कि स्टॉक पहले से वॉचलिस्ट में है या नहीं
          const isAdded = watchlist.find(item => item.symbol === stock.symbol);

          return (
            <button 
              onClick={() => {
                if (isAdded) {
                  dispatch(removeFromWatchlist(stock.symbol)); // अगर पहले से है, तो हटा दें
                } else {
                  dispatch(addToWatchlist(stock)); // अगर नहीं है, तो जोड़ दें
                }
              }}
              className={`transition-colors ${isAdded ? 'text-yellow-400' : 'text-slate-400 hover:text-yellow-400'}`} 
              title={isAdded ? "Remove from Watchlist" : "Add to Watchlist"}
            >
              {/* अगर ऐडेड है तो भरा हुआ स्टार (fill), वरना खाली स्टार */}
              <FiStar size={18} fill={isAdded ? "currentColor" : "none"} />
            </button>
          );
        },
      }),
    ];
  }, [dispatch, watchlist]);

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-100">Stock Screener</h1>
          <p className="text-slate-400 text-sm mt-1">Filter and find the best stocks for your portfolio.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search stocks..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg focus:outline-none focus:border-blue-500 text-slate-200 text-sm"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 hover:bg-slate-700/50 rounded-lg text-slate-300 text-sm font-medium transition-colors">
            <FiFilter /> Filters
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              {table.getHeaderGroups().map(headerGroup => (
                <tr key={headerGroup.id} className="border-b border-slate-700/50 bg-slate-800/20">
                  {headerGroup.headers.map(header => (
                    <th 
                      key={header.id} 
                      className="px-6 py-4 text-sm font-semibold text-slate-400 cursor-pointer hover:text-slate-200"
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {{
                        asc: ' ↑',
                        desc: ' ↓',
                      }[header.column.getIsSorted()] ?? null}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.map(row => (
                <tr key={row.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                  {row.getVisibleCells().map(cell => (
                    <td key={cell.id} className="px-6 py-4 text-sm">
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Screener;