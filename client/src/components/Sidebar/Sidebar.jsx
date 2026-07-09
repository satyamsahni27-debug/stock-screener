import { NavLink } from 'react-router-dom';
import { FiHome, FiTrendingUp, FiPieChart, FiStar } from 'react-icons/fi';

const Sidebar = () => {
  const menuItems = [
    { name: 'Dashboard', icon: <FiHome />, path: '/' },
    { name: 'Screener', icon: <FiTrendingUp />, path: '/screener' },
    { name: 'Watchlist', icon: <FiStar />, path: '/watchlist' },
    { name: 'Portfolio', icon: <FiPieChart />, path: '/portfolio' },
  ];

  return (
    <aside className="w-64 hidden lg:flex flex-col glass-panel border-y-0 border-l-0 rounded-none h-[calc(100vh-73px)] sticky top-[73px]">
      <div className="flex-1 py-8 px-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;