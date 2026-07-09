import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiSearch, FiBell } from 'react-icons/fi';
import { logout } from '../../redux/authSlice';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass-panel border-x-0 border-t-0 rounded-none px-6 py-3 flex items-center justify-between">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg">
          S
        </div>
        <span className="text-xl font-bold tracking-tight text-white hidden sm:block">
          Screener<span className="text-blue-400">.pro</span>
        </span>
      </div>

      {/* Search Bar (Dummy for now) */}
      <div className="hidden md:flex items-center bg-slate-800/50 border border-slate-700 rounded-full px-4 py-2 w-1/3 max-w-md">
        <FiSearch className="text-slate-400 mr-2" />
        <input 
          type="text" 
          placeholder="Search stocks, ETFs..." 
          className="bg-transparent border-none outline-none text-sm text-slate-200 w-full placeholder-slate-500"
        />
      </div>

      {/* User Section */}
      <div className="flex items-center gap-6">
        <button className="text-slate-400 hover:text-white transition-colors relative">
          <FiBell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 border-l border-slate-700 pl-6">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-sm font-medium text-blue-300">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span className="text-sm font-medium text-slate-300 hidden sm:block">
            {user?.name?.split(' ')[0] || 'User'}
          </span>
          <button 
            onClick={handleLogout}
            className="text-slate-400 hover:text-red-400 ml-2 transition-colors"
            title="Logout"
          >
            <FiLogOut size={18} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;