import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar/Navbar';
import Sidebar from './components/Sidebar/Sidebar';
import Dashboard from './pages/Dashboard';
import Screener from './pages/Screener';
import Watchlist from './pages/Watchlist';
import Portfolio from './pages/Portfolio';

const NotFound = () => <div className="p-10 text-2xl font-bold text-center text-red-500">404 - Page Not Found</div>;

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans flex flex-col">
      {/* टॉप नेविगेशन */}
      {isAuthenticated && <Navbar />}
      
      <div className="flex flex-1">
        {/* साइडबार */}
        {isAuthenticated && <Sidebar />}

        {/* मेन कंटेंट एरिया */}
        <main className={`flex-1 overflow-y-auto ${isAuthenticated ? 'p-6 lg:p-8' : 'p-4 py-8'}`}>
          <div className="max-w-7xl mx-auto">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
              <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />
              
              {/* Protected Routes */}
              <Route 
                path="/" 
                element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/screener" 
                element={isAuthenticated ? <Screener /> : <Navigate to="/login" />} 
              />
              <Route 
                path="/watchlist" 
                element={isAuthenticated ? <Watchlist /> : <Navigate to="/login" />} 
              />
              {/* नया Portfolio रूट */}
              <Route 
                path="/portfolio" 
                element={isAuthenticated ? <Portfolio /> : <Navigate to="/login" />} 
              />
              
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;