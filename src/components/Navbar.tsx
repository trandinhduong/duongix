import React, { useState } from 'react';
import { ShieldCheck, Search, PlusCircle, User, LogOut, Menu, X, Sparkles, Building2, Key, CheckCircle2 } from 'lucide-react';
import { UserAccount } from '../types';
import { DEMO_USERS } from '../utils/storage';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  currentUser: UserAccount | null;
  onLogout: () => void;
  onSwitchUser: (user: UserAccount) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  currentUser,
  onLogout,
  onSwitchUser
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate(`/explore?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { label: 'Chứng Thư Sơn Sài Gòn', path: '/saigonpaint-certificate' },
    { label: 'Khám Phá (Explore)', path: '/explore' },
    { label: 'Công Nghệ (Technology)', path: '/technology' },
    { label: 'Tuyên Ngôn (Manifesto)', path: '/manifesto' },
    { label: 'Bảng Giá (Pricing)', path: '/pricing' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-md border-b border-white/10 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('/')}>
            <div className="w-9 h-9 rounded bg-blue-600 border border-blue-400/50 shadow-lg shadow-blue-500/20 flex items-center justify-center font-black">
              <ShieldCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tighter text-white uppercase font-display">
                  SIGIL
                </span>
                <span className="text-[10px] font-mono tracking-widest px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/40 uppercase font-black">
                  V4.02
                </span>
              </div>
              <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase hidden sm:block">
                DIGITAL COPYRIGHT REGISTRY NODE
              </p>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearchSubmit} className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="SEARCH SHA-256 / SGL ID / CREATOR..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs bg-[#0d0d0f] border border-white/10 rounded-sm text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500 transition-all uppercase"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            </div>
          </form>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center space-x-6 text-xs font-bold tracking-wider uppercase font-mono">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <button
                  key={link.path}
                  onClick={() => onNavigate(link.path)}
                  className={`transition-colors py-1 ${
                    isActive
                      ? 'text-blue-400 border-b-2 border-blue-500'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Actions / User Menu */}
          <div className="flex items-center space-x-3">
            {currentUser ? (
              <>
                <button
                  onClick={() => onNavigate('/dashboard/works/new')}
                  className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-sm text-xs font-bold font-mono uppercase text-white bg-blue-600 hover:bg-blue-500 transition-all border border-blue-400/50 shadow-md shadow-blue-600/30 active:scale-95 tracking-wider"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>Đăng Tác Phẩm</span>
                </button>

                {/* User Avatar Menu */}
                <div className="relative">
                  <button
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center space-x-2 p-1 rounded-full hover:bg-slate-800 transition-colors border border-slate-800"
                  >
                    <img
                      src={currentUser.avatarUrl}
                      alt={currentUser.displayName}
                      className="w-7 h-7 rounded-full object-cover ring-2 ring-indigo-500/50"
                    />
                    <span className="text-xs font-medium text-slate-200 hidden xl:inline-block max-w-[100px] truncate">
                      {currentUser.displayName}
                    </span>
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl py-2 z-50 text-slate-200 text-xs divide-y divide-slate-800">
                      <div className="px-4 py-2">
                        <p className="font-semibold text-white truncate">{currentUser.displayName}</p>
                        <p className="text-slate-400 text-[11px] font-mono truncate">@{currentUser.handle}</p>
                        <div className="mt-1.5 inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-semibold border border-indigo-500/20">
                          <Sparkles className="w-3 h-3" />
                          <span>Gói {currentUser.plan}</span>
                        </div>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate(`/dashboard`);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-800 flex items-center space-x-2 text-slate-200"
                        >
                          <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Bảng Quản Trị (Dashboard)</span>
                        </button>
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate(`/@${currentUser.handle}`);
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-800 flex items-center space-x-2 text-slate-200"
                        >
                          <User className="w-3.5 h-3.5 text-purple-400" />
                          <span>Hồ Sơ Công Khai (/@{currentUser.handle})</span>
                        </button>
                        {currentUser.role === 'ADMIN' && (
                          <button
                            onClick={() => {
                              setUserDropdownOpen(false);
                              onNavigate('/admin');
                            }}
                            className="w-full text-left px-4 py-2 hover:bg-slate-800 flex items-center space-x-2 text-rose-400 font-semibold"
                          >
                            <Key className="w-3.5 h-3.5" />
                            <span>Quản Trị Hệ Thống (Admin)</span>
                          </button>
                        )}
                      </div>

                      {/* Demo Switch User Quick Selector */}
                      <div className="py-1.5 px-3 bg-slate-950/50">
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-1 font-semibold">
                          Chuyển Tài Khoản Demo:
                        </p>
                        <div className="space-y-1">
                          {DEMO_USERS.map((u) => (
                            <button
                              key={u.id}
                              onClick={() => {
                                onSwitchUser(u);
                                setUserDropdownOpen(false);
                              }}
                              className={`w-full text-left px-2 py-1 rounded text-[11px] flex items-center justify-between ${
                                currentUser.id === u.id ? 'bg-indigo-500/20 text-indigo-300 font-semibold' : 'hover:bg-slate-800 text-slate-400'
                              }`}
                            >
                              <span className="truncate">{u.displayName} ({u.role})</span>
                              {currentUser.id === u.id && <CheckCircle2 className="w-3 h-3 text-indigo-400" />}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onLogout();
                          }}
                          className="w-full text-left px-4 py-2 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center space-x-2"
                        >
                          <LogOut className="w-3.5 h-3.5" />
                          <span>Đăng Xuất</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onNavigate('/login')}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Đăng Nhập
                </button>
                <button
                  onClick={() => onNavigate('/register')}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-all shadow-sm shadow-indigo-600/30"
                >
                  Đăng Ký
                </button>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-3 space-y-3">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Tìm kiếm tác phẩm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </form>

          <div className="space-y-1 pt-1">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate(link.path);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium ${
                  currentPath === link.path ? 'bg-indigo-600/20 text-indigo-400 font-semibold' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
