import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useTheme from '../context/Theme';
import useCart from '../context/CartContext';
import useAuth from '../context/AuthContext';
import 'material-symbols/outlined.css';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop?badge=New', label: 'New Arrivals' },
];

function Header() {
  const { theme, setTheme } = useTheme();
  const { totalItems } = useCart();
  const { user, isLoggedIn, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-lg border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-extrabold tracking-tight">
            TrendZone
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `transition-colors ${isActive ? 'text-amber-500 font-bold' : 'hover:text-primary/60 dark:hover:text-slate-400'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-3">
            <button
              className="relative p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              onClick={() => navigate('/cart')}
            >
              <span className="material-symbols-outlined">shopping_bag</span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </button>
            {isLoggedIn ? (
              <div className="relative hidden sm:block">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold">
                    {user.name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                  </div>
                  <span className="material-symbols-outlined text-base">expand_more</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-background-light dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-2 z-50">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800">
                      <p className="font-bold text-sm truncate">{user.name || 'User'}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{user.email}</p>
                    </div>
                    <button
                      onClick={() => { navigate('/cart'); setProfileOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center gap-3"
                    >
                      <span className="material-symbols-outlined text-base">shopping_bag</span>
                      My Cart
                    </button>
                    <button
                      onClick={() => { logout(); setProfileOpen(false); }}
                      className="w-full text-left px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors flex items-center gap-3"
                    >
                      <span className="material-symbols-outlined text-base">logout</span>
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="px-5 py-2 border border-primary dark:border-white rounded-full text-sm font-semibold hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-all hidden sm:block"
              >
                Sign In
              </Link>
            )}
            <button
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light'
                ? <span className="material-symbols-outlined">dark_mode</span>
                : <span className="material-symbols-outlined">light_mode</span>
              }
            </button>
            {/* Mobile hamburger */}
            <button
              className="p-2 md:hidden hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="material-symbols-outlined">{mobileOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-background-light dark:bg-background-dark">
            <nav className="flex flex-col px-6 py-4 space-y-3">
              {navLinks.map(link => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-base font-medium py-2 transition-colors ${isActive ? 'text-amber-500 font-bold' : 'hover:text-primary/60 dark:hover:text-slate-400'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink
                to="/cart"
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium py-2 hover:text-primary/60 dark:hover:text-slate-400 transition-colors"
              >
                Cart {totalItems > 0 && `(${totalItems})`}
              </NavLink>
              {isLoggedIn ? (
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="text-base font-medium py-2 text-red-500 text-left"
                >
                  Sign Out
                </button>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium py-2 hover:text-primary/60 dark:hover:text-slate-400 transition-colors"
                >
                  Sign In
                </NavLink>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

export default Header;
