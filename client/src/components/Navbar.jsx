import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Brain, Menu, X, User, LogOut, History, Home as HomeIcon } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: '/', label: '首页', icon: <HomeIcon size={18} /> },
    { to: '/mbti', label: 'MBTI测试', icon: <Brain size={18} /> },
    { to: '/depression', label: '抑郁自测', icon: <Brain size={18} /> },
    { to: '/about', label: '关于', icon: <Brain size={18} /> },
  ];

  if (user) {
    navLinks.push({ to: '/history', label: '历史记录', icon: <History size={18} /> });
  }

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 no-underline">
            <Brain className="text-accent" size={28} />
            <span className="text-xl font-bold text-primary">心理测试</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 no-underline ${
                  isActive(link.to)
                    ? 'bg-accent text-white'
                    : 'text-secondary hover:bg-gray-100'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-3">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-secondary flex items-center">
                  <User size={16} className="mr-1" />
                  {user.username}
                </span>
                <button
                  onClick={logout}
                  className="flex items-center space-x-1 text-sm text-secondary hover:text-red-500 transition-colors"
                >
                  <LogOut size={16} />
                  <span>退出</span>
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-5 py-2 text-sm font-medium text-primary no-underline hover:text-accent transition-colors">
                  登录
                </Link>
                <Link to="/register" className="btn-primary text-sm !px-5 !py-2 no-underline">
                  注册
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all no-underline ${
                  isActive(link.to)
                    ? 'bg-accent text-white'
                    : 'text-secondary hover:bg-gray-50'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            <div className="border-t border-gray-100 pt-3 mt-3">
              {user ? (
                <>
                  <div className="flex items-center space-x-2 px-4 py-2 text-sm text-secondary">
                    <User size={16} />
                    <span>{user.username}</span>
                  </div>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="flex items-center space-x-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl w-full transition-colors"
                  >
                    <LogOut size={16} />
                    <span>退出登录</span>
                  </button>
                </>
              ) : (
                <div className="flex space-x-3 px-4">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary text-sm !px-5 !py-2 flex-1 text-center no-underline"
                  >
                    登录
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary text-sm !px-5 !py-2 flex-1 text-center no-underline"
                  >
                    注册
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
