import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, BarChart3 } from 'lucide-react';
import { useSilverRate } from '../context/SilverRateContext';

export default function Navbar() {
  const { silverRate, isAdmin, adminLogout } = useSilverRate();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    adminLogout();
    navigate('/');
  };

  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <nav className="bg-slate-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-lg sm:text-xl font-bold tracking-wide">💎 Archana Jewel Palace</span>
            <span className="hidden md:inline text-xs text-slate-400">POS System</span>
          </Link>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-slate-800 px-4 py-2 rounded-lg">
              <span className="text-slate-400 text-sm mr-2">Silver Rate:</span>
              <span className="text-emerald-400 font-semibold">₹{silverRate.toFixed(2)}/gm</span>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              {!isAdminRoute && (
                <Link
                  to="/"
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/' ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Billing
                </Link>
              )}

              {isAdmin && isAdminRoute ? (
                <>
                  <span className="text-emerald-400 text-sm font-semibold hidden sm:inline">Admin</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-1 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </>
              ) : (
                <Link
                  to="/admin/login"
                  className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === '/admin/login' ? 'bg-slate-700 text-white' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span className="hidden sm:inline">Admin</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden bg-slate-800 px-4 py-2 text-center text-xs">
        <span className="text-slate-400">Silver Rate: </span>
        <span className="text-emerald-400 font-semibold">₹{silverRate.toFixed(2)}/gm</span>
      </div>
    </nav>
  );
}