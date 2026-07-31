import React from 'react';
import { Work, UserAccount } from '../../types';
import { PlusCircle, ShieldCheck, FileCheck2, AlertTriangle, Eye, ArrowRight, ExternalLink, Award, Sparkles, Building2 } from 'lucide-react';

interface DashboardOverviewProps {
  currentUser: UserAccount;
  works: Work[];
  onNavigate: (path: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({ currentUser, works, onNavigate }) => {
  const userWorks = works.filter((w) => w.creatorHandle.toLowerCase() === currentUser.handle.toLowerCase());

  const totalVerifications = userWorks.reduce((acc, w) => acc + w.verificationsCount, 0);
  const totalViews = userWorks.reduce((acc, w) => acc + w.viewsCount, 0);

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-white">Xin chào, {currentUser.displayName}!</h1>
            <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold border border-indigo-500/30">
              Gói {currentUser.plan}
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Hồ sơ công khai: <code className="text-indigo-300">/@{currentUser.handle}</code> • Mã định danh hệ thống hoạt động bình thường.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('/dashboard/works/new')}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/30 transition-all flex items-center space-x-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Đăng Ký Tác Phẩm Mới</span>
          </button>

          <button
            onClick={() => onNavigate(`/@${currentUser.handle}`)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center space-x-1.5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Xem Trang Hồ Sơ</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Tác Phẩm Đã Đăng Ký</span>
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-bold text-white">{userWorks.length}</p>
          <span className="text-[10px] text-emerald-400 font-sans block">100% Đã Mã Hóa SHA-256</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Lượt Xác Minh Proof</span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400">{totalVerifications}</p>
          <span className="text-[10px] text-slate-500 font-sans block">Truy Cập Qua Mã QR/Link</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Lượt Xem Trang</span>
            <Eye className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-purple-400">{totalViews}</p>
          <span className="text-[10px] text-slate-500 font-sans block">Toàn Bộ Hồ Sơ Public</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Báo Cáo Vi Phạm</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-bold text-rose-400">0</p>
          <span className="text-[10px] text-slate-500 font-sans block">Không Có Cảnh Báo Tranh Chấp</span>
        </div>
      </div>

      {/* Quick Access Tools */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          onClick={() => onNavigate('/dashboard/watermarks')}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 cursor-pointer space-y-3 transition-all hover:shadow-lg hover:shadow-indigo-500/5"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Quản Lý Watermark Presets</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tạo mẫu dấu mờ chân trang, dấu mờ chéo chéo chống trích xuất AI tự động.
          </p>
        </div>

        <div
          onClick={() => onNavigate('/dashboard/reports')}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 cursor-pointer space-y-3 transition-all hover:shadow-lg hover:shadow-indigo-500/5"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Tạo Báo Cáo Vi Phạm DMCA</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Tự động tạo mẫu thông báo vi phạm gửi Facebook, Instagram, Google kèm chứng nhận SHA-256.
          </p>
        </div>

        <div
          onClick={() => onNavigate('/dashboard/ledger')}
          className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl p-6 cursor-pointer space-y-3 transition-all hover:shadow-lg hover:shadow-indigo-500/5"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
            <FileCheck2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-base">Kiểm Tra Provenance Ledger</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Xem nhật ký chuỗi mã hóa ghi nhận mốc thời gian đăng ký tác phẩm của bạn.
          </p>
        </div>
      </div>

      {/* User Registered Works Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden space-y-4 p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-base font-bold text-white">Danh Sách Tác Phẩm Của Bạn</h2>
          <button
            onClick={() => onNavigate('/dashboard/works/new')}
            className="text-xs font-semibold text-indigo-400 hover:underline flex items-center space-x-1"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Thêm Tác Phẩm</span>
          </button>
        </div>

        {userWorks.length === 0 ? (
          <div className="text-center py-12 space-y-3">
            <p className="text-xs text-slate-400">Bạn chưa đăng ký tác phẩm nào.</p>
            <button
              onClick={() => onNavigate('/dashboard/works/new')}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              Đăng Ký Tác Phẩm Đầu Tiên
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Tác Phẩm</th>
                  <th className="py-3 px-4">Mã Registry</th>
                  <th className="py-3 px-4">Giấy Phép</th>
                  <th className="py-3 px-4">Ngày Đăng Ký</th>
                  <th className="py-3 px-4 text-right">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300 font-sans">
                {userWorks.map((work) => (
                  <tr key={work.id} className="hover:bg-slate-950/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={work.watermarkedUrl || work.thumbnailUrl}
                          alt={work.title}
                          className="w-10 h-10 rounded-lg object-cover bg-slate-950 border border-slate-800"
                        />
                        <div>
                          <p className="font-bold text-white text-xs">{work.title}</p>
                          <span className="text-[10px] font-mono text-slate-500 uppercase">{work.workType}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-indigo-400 font-semibold">{work.registryNumber}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400">{work.license}</td>
                    <td className="py-3 px-4 font-mono text-slate-400">{new Date(work.registeredAt).toLocaleDateString('vi-VN')}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px]"
                      >
                        Trang Proof
                      </button>
                      <button
                        onClick={() => onNavigate(`/registry/${work.registryNumber}/certificate`)}
                        className="px-2.5 py-1 rounded bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 text-[11px]"
                      >
                        Chứng Nhận
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
