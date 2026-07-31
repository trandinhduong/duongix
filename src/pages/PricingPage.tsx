import React from 'react';
import { Check, ShieldCheck, Sparkles, Zap, Building2, ArrowRight } from 'lucide-react';

interface PricingPageProps {
  onNavigate: (path: string) => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Minh Bạch & Không Chi Phí Ẩn</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Các Gói Dịch Vụ Đăng Ký Bản Quyền
        </h1>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Lựa chọn gói phù hợp với quy mô sáng tạo cá nhân, studio nghệ thuật hay agency truyền thông.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Maker Plan */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 relative flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Gói Cá Nhân</span>
              <h3 className="text-2xl font-bold text-white">MAKER</h3>
            </div>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">Miễn Phí</span>
              <span className="text-xs text-slate-400 font-mono">/ vĩnh viễn</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dành cho tác giả tự do, nhiếp ảnh gia cá nhân muốn bảo vệ các tác phẩm khởi đầu.
            </p>

            <ul className="space-y-3 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Đăng ký tối đa 20 tác phẩm/tháng</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Mã băm SHA-256 & Perceptual Hash</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Nhúng siêu dữ liệu IPTC/XMP</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Trang xác minh công khai & mã QR</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Xuất giấy chứng nhận điện tử PDF</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNavigate('/register')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors mt-6"
          >
            Đăng Ký Tài Khoản Maker
          </button>
        </div>

        {/* Studio Plan - Featured */}
        <div className="bg-gradient-to-b from-indigo-950/60 to-slate-900 border-2 border-indigo-500 rounded-2xl p-8 space-y-6 relative flex flex-col justify-between shadow-2xl shadow-indigo-500/10 scale-105">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
            Phổ Biến Nhất
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-indigo-400 uppercase">Gói Chuyên Nghiệp</span>
              <h3 className="text-2xl font-bold text-white">STUDIO</h3>
            </div>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">299,000₫</span>
              <span className="text-xs text-slate-400 font-mono">/ tháng</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dành cho xưởng sáng tạo, studio nhiếp ảnh chuyên nghiệp và artist thương mại.
            </p>

            <ul className="space-y-3 text-xs text-slate-200 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Đăng ký tối đa 500 tác phẩm/tháng</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Quản lý nhiều mẫu Watermark Presets</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Tự động xuất hồ sơ báo cáo vi phạm DMCA</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Xuất Provenance Ledger CSV/JSON</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Tùy chỉnh ngày hiển thị xuất bản</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNavigate('/register')}
            className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all mt-6"
          >
            Nâng Cấp Gói Studio
          </button>
        </div>

        {/* Atelier Plan */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6 relative flex flex-col justify-between">
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Gói Doanh Nghiệp</span>
              <h3 className="text-2xl font-bold text-white">ATELIER</h3>
            </div>
            <div className="flex items-baseline space-x-1">
              <span className="text-4xl font-extrabold text-white">990,000₫</span>
              <span className="text-xs text-slate-400 font-mono">/ tháng</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Dành cho Agency, bảo tàng nghệ thuật, gallery và tổ chức quản lý tập trung.
            </p>

            <ul className="space-y-3 text-xs text-slate-300 pt-4 border-t border-slate-800">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Không giới hạn số lượng đăng ký</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Đăng ký tác phẩm hàng loạt (Bulk Upload)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Phân quyền thành viên nhóm (Team & Roles)</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Truy cập API đăng ký tự động</span>
              </li>
            </ul>
          </div>

          <button
            onClick={() => onNavigate('/register')}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors mt-6"
          >
            Liên Hệ Dành Cho Atelier
          </button>
        </div>
      </div>
    </div>
  );
};
