import React, { useState } from 'react';
import { ShieldCheck, User, Mail, MapPin, Lock, CheckCircle2, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';
import { UserAccount, CreatorProfile } from '../types';
import { saveCreatorProfile, saveWork } from '../utils/storage';

interface RegisterPageProps {
  onRegisterSuccess: (newUser: UserAccount, newProfile: CreatorProfile) => void;
  onNavigate: (path: string) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onRegisterSuccess, onNavigate }) => {
  const [fullName, setFullName] = useState('');
  const [handle, setHandle] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('Thành phố Hồ Chí Minh, Việt Nam');
  const [bio, setBio] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [handleStatus, setHandleStatus] = useState<'IDLE' | 'CHECKING' | 'AVAILABLE' | 'TAKEN'>('IDLE');
  const [errorMsg, setErrorMsg] = useState('');

  const reservedHandles = ['admin', 'dashboard', 'registry', 'login', 'register', 'api', 'support', 'system'];

  const handleHandleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '');
    setHandle(val);

    if (val.length < 3) {
      setHandleStatus('IDLE');
      return;
    }

    if (reservedHandles.includes(val)) {
      setHandleStatus('TAKEN');
      return;
    }

    setHandleStatus('AVAILABLE');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim() || fullName.length < 2) {
      setErrorMsg('Vui lòng nhập Họ và Tên hợp lệ (tối thiểu 2 ký tự).');
      return;
    }

    if (handleStatus !== 'AVAILABLE') {
      setErrorMsg('Định danh (handle) không hợp lệ hoặc đã được sử dụng.');
      return;
    }

    if (!email.includes('@')) {
      setErrorMsg('Vui lòng nhập email đúng định dạng.');
      return;
    }

    if (password.length < 8) {
      setErrorMsg('Mật khẩu phải có tối thiểu 8 ký tự.');
      return;
    }

    if (!acceptedTerms) {
      setErrorMsg('Bạn cần đồng ý với Điều khoản sử dụng và Cam kết quyền sở hữu.');
      return;
    }

    // Construct New User & Profile
    const newUserId = `user-${Date.now()}`;
    const newUser: UserAccount = {
      id: newUserId,
      email: email.trim().toLowerCase(),
      handle: handle.trim().toLowerCase(),
      displayName: fullName.trim(),
      role: 'CREATOR',
      plan: 'MAKER',
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400`,
      createdAt: new Date().toISOString()
    };

    const newProfile: CreatorProfile = {
      id: `profile-${Date.now()}`,
      userId: newUserId,
      handle: handle.trim().toLowerCase(),
      displayName: fullName.trim(),
      legalName: fullName.trim(),
      copyrightName: `${fullName.trim()} © 2026`,
      avatarUrl: newUser.avatarUrl,
      coverUrl: `https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200`,
      location: location.trim(),
      bio: bio.trim() || 'Creator & Digital Content Owner.',
      verificationLevel: 'EMAIL_VERIFIED',
      isPublic: true,
      socialLinks: {},
      followersCount: 0,
      followingCount: 0,
      registeredWorksCount: 0,
      joinedAt: new Date().toISOString()
    };

    saveCreatorProfile(newProfile);
    onRegisterSuccess(newUser, newProfile);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl">
        {/* Left Intro Banner */}
        <div className="md:col-span-5 bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 p-8 space-y-6 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-white">Tạo Hồ Sơ Tác Giả & Khóa Bản Quyền</h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nhận định danh công khai <code className="text-indigo-300">/@handle</code>, tự động tạo dấu vân tay mã hóa SHA-256 & pHash cho mọi tác phẩm sáng tạo của bạn.
            </p>
          </div>

          <div className="space-y-3 font-mono text-[11px] text-slate-300 border-t border-slate-800/80 pt-4">
            <p className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Cấp trang xác minh công khai miễn phí</span>
            </p>
            <p className="flex items-center space-x-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Tích hợp Schema.org JSON-LD cho Google</span>
            </p>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
          <div>
            <h1 className="text-xl font-bold text-white">Đăng Ký Tài Khoản</h1>
            <p className="text-xs text-slate-400 mt-1">
              Đã có tài khoản?{' '}
              <button onClick={() => onNavigate('/login')} className="text-indigo-400 hover:underline font-semibold">
                Đăng nhập tại đây
              </button>
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Họ và Tên (hoặc Nghệ danh):</label>
              <input
                type="text"
                placeholder="VD: Nguyễn Văn An"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">
                Định danh (Handle công khai /@handle):
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="VD: nguyenvana"
                  value={handle}
                  onChange={handleHandleChange}
                  className="w-full pl-8 pr-20 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                />
                <span className="absolute left-3 top-2.5 font-mono text-slate-500">@</span>
                
                {handleStatus === 'AVAILABLE' && (
                  <span className="absolute right-3 top-2.5 text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Khả dụng</span>
                  </span>
                )}

                {handleStatus === 'TAKEN' && (
                  <span className="absolute right-3 top-2.5 text-[10px] text-rose-400 font-mono">
                    Đã tồn tại
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Email chính chủ:</label>
              <input
                type="email"
                placeholder="an.nguyen@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Vị trí địa lý tổng quát:</label>
              <input
                type="text"
                placeholder="VD: Thành phố Hồ Chí Minh, Việt Nam"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Giới thiệu ngắn (Bio):</label>
              <textarea
                rows={2}
                placeholder="Nhiếp ảnh gia phong cảnh và nghệ thuật số..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Mật khẩu (tối thiểu 8 ký tự):</label>
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="pt-2">
              <label className="flex items-start space-x-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-0.5 rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
                />
                <span className="text-[11px] leading-snug">
                  Tôi xác nhận mình là chủ sở hữu hoặc được ủy quyền hợp pháp đối với những tác phẩm đăng tải và đồng ý với điều khoản sử dụng cùng chính sách quyền riêng tư của SIGIL.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center space-x-2 mt-4"
            >
              <span>Tạo Tài Khoản & Bắt Đầu Đăng Ký</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
