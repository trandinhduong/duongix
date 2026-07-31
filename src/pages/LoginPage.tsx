import React, { useState } from 'react';
import { ShieldCheck, Mail, Lock, LogIn, Sparkles, UserCheck } from 'lucide-react';
import { UserAccount } from '../types';
import { DEMO_USERS } from '../utils/storage';

interface LoginPageProps {
  onLoginSuccess: (user: UserAccount) => void;
  onNavigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigate }) => {
  const [email, setEmail] = useState('nguyenvana@gmail.com');
  const [password, setPassword] = useState('password123');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = DEMO_USERS.find(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (found) {
      onLoginSuccess(found);
    } else {
      // Create user session on the fly for demo testing
      const customUser: UserAccount = {
        id: `user-${Date.now()}`,
        email: email.trim(),
        handle: email.split('@')[0].toLowerCase(),
        displayName: email.split('@')[0],
        role: 'CREATOR',
        plan: 'MAKER',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
        createdAt: new Date().toISOString()
      };
      onLoginSuccess(customUser);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-white">Đăng Nhập SIGIL</h1>
          <p className="text-xs text-slate-400">Truy cập bảng quản trị tác phẩm và chứng nhận bản quyền số.</p>
        </div>

        {/* Demo Account Selector */}
        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
          <p className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-wider">
            ⚡ Chọn Nhanh Tài Khoản Demo:
          </p>
          <div className="space-y-1.5">
            {DEMO_USERS.map((user) => (
              <button
                key={user.id}
                onClick={() => onLoginSuccess(user)}
                className="w-full text-left p-2 rounded bg-slate-900 hover:bg-indigo-600/20 text-xs text-slate-200 border border-slate-800 hover:border-indigo-500/40 flex items-center justify-between transition-colors"
              >
                <div>
                  <span className="font-semibold block">{user.displayName}</span>
                  <span className="text-[10px] text-slate-500 font-mono">@{user.handle} • {user.role}</span>
                </div>
                <UserCheck className="w-4 h-4 text-indigo-400" />
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleCustomSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">Email đăng ký:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2"
          >
            <LogIn className="w-4 h-4" />
            <span>Đăng Nhập Hệ Thống</span>
          </button>
        </form>

        <p className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
          Chưa có tài khoản?{' '}
          <button onClick={() => onNavigate('/register')} className="text-indigo-400 hover:underline font-semibold">
            Đăng ký miễn phí
          </button>
        </p>
      </div>
    </div>
  );
};
