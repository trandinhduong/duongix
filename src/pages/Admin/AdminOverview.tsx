import React, { useState } from 'react';
import { ShieldCheck, Users, FileCheck2, AlertTriangle, Key, CheckCircle2, Lock, Eye, Ban, Search } from 'lucide-react';
import { Work, CreatorProfile, UserAccount } from '../../types';

interface AdminOverviewProps {
  works: Work[];
  creators: CreatorProfile[];
  onUpdateWorkStatus: (workId: string, status: Work['status']) => void;
  onNavigate: (path: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({
  works,
  creators,
  onUpdateWorkStatus,
  onNavigate
}) => {
  const [activeTab, setActiveTab] = useState<'WORKS' | 'USERS' | 'LEDGER'>('WORKS');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWorks = works.filter(
    (w) => w.title.toLowerCase().includes(searchTerm.toLowerCase()) || w.registryNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Key className="w-6 h-6 text-rose-400" />
            <h1 className="text-2xl font-bold text-white">Quản Trị Hệ Thống SIGIL (Admin Node)</h1>
          </div>
          <p className="text-xs text-slate-400">
            Giám sát toàn bộ hồ sơ tác phẩm, xác minh danh tính tác giả và kiểm tra tính nguyên vẹn của chuỗi Provenance Ledger.
          </p>
        </div>

        <div className="flex items-center space-x-2 font-mono text-xs bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>SYSTEM ONLINE • NODE 01</span>
        </div>
      </div>

      {/* Admin Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-xs">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <span className="text-slate-500 block text-[10px]">Tổng Số Tác Phẩm:</span>
          <p className="text-2xl font-bold text-white">{works.length}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <span className="text-slate-500 block text-[10px]">Tác Giả / Creators:</span>
          <p className="text-2xl font-bold text-indigo-400">{creators.length}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <span className="text-slate-500 block text-[10px]">Hồ Sơ Đang Verified:</span>
          <p className="text-2xl font-bold text-emerald-400">{works.filter(w => w.status === 'REGISTERED').length}</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-1">
          <span className="text-slate-500 block text-[10px]">Tranh Chấp Trạng Thái:</span>
          <p className="text-2xl font-bold text-rose-400">0</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center space-x-4 border-b border-slate-800 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('WORKS')}
          className={`py-2 px-1 border-b-2 transition-colors ${
            activeTab === 'WORKS' ? 'border-rose-500 text-rose-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Quản Lý Tác Phẩm ({works.length})
        </button>

        <button
          onClick={() => setActiveTab('USERS')}
          className={`py-2 px-1 border-b-2 transition-colors ${
            activeTab === 'USERS' ? 'border-rose-500 text-rose-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          Danh Sách Tác Giả ({creators.length})
        </button>
      </div>

      {/* Works Table Mod */}
      {activeTab === 'WORKS' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6 space-y-4">
          <div className="relative max-w-sm">
            <input
              type="text"
              placeholder="Tìm theo tên hoặc mã SGL..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Tác Phẩm</th>
                  <th className="py-3 px-4">Mã SGL</th>
                  <th className="py-3 px-4">Tác Giả</th>
                  <th className="py-3 px-4">Trạng Thái</th>
                  <th className="py-3 px-4 text-right">Điều Chỉnh Trạng Thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {filteredWorks.map((work) => (
                  <tr key={work.id} className="hover:bg-slate-950/50">
                    <td className="py-3 px-4 font-bold text-white">{work.title}</td>
                    <td className="py-3 px-4 font-mono text-indigo-400">{work.registryNumber}</td>
                    <td className="py-3 px-4 font-mono text-slate-400">@{work.creatorHandle}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400 font-bold">{work.status}</td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <button
                        onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px]"
                      >
                        Xem
                      </button>
                      <button
                        onClick={() => onUpdateWorkStatus(work.id, 'DISPUTED')}
                        className="px-2.5 py-1 rounded bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 text-[11px]"
                      >
                        Đánh Dấu Tranh Chấp
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Users Table Mod */}
      {activeTab === 'USERS' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden p-6">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[11px] uppercase border-b border-slate-800">
                <tr>
                  <th className="py-3 px-4">Hồ Sơ Creator</th>
                  <th className="py-3 px-4">Handle</th>
                  <th className="py-3 px-4">Xác Minh</th>
                  <th className="py-3 px-4">Số Tác Phẩm</th>
                  <th className="py-3 px-4 text-right">Hành Động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {creators.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-950/50">
                    <td className="py-3 px-4 font-bold text-white">{c.displayName}</td>
                    <td className="py-3 px-4 font-mono text-indigo-400">@{c.handle}</td>
                    <td className="py-3 px-4 font-mono text-emerald-400">{c.verificationLevel}</td>
                    <td className="py-3 px-4 font-mono">{c.registeredWorksCount}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => onNavigate(`/@${c.handle}`)}
                        className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px]"
                      >
                        Hồ Sơ
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
