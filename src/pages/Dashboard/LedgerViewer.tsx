import React, { useState } from 'react';
import { ShieldCheck, GitCommit, Link as LinkIcon, CheckCircle2, Lock } from 'lucide-react';
import { Work, ProvenanceEntry } from '../../types';
import { getStoredLedger } from '../../utils/storage';
import { ProvenanceTimeline } from '../../components/ProvenanceTimeline';

interface LedgerViewerProps {
  works: Work[];
}

export const LedgerViewer: React.FC<LedgerViewerProps> = ({ works }) => {
  const ledgerMap = getStoredLedger();
  const [selectedWorkId, setSelectedWorkId] = useState<string>(works[0]?.id || '');

  const selectedWork = works.find(w => w.id === selectedWorkId) || works[0];
  const entries = selectedWork ? (ledgerMap[selectedWork.id] || []) : [];

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <span>Provenance Ledger (Chuỗi Bằng Chứng Không Thể Sửa)</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Kiểm tra tính toàn vẹn toán học của các block ghi nhận mốc thời gian đăng ký.
          </p>
        </div>

        {/* Work Picker */}
        <select
          value={selectedWorkId}
          onChange={(e) => setSelectedWorkId(e.target.value)}
          className="px-3.5 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
        >
          {works.map((w) => (
            <option key={w.id} value={w.id}>
              {w.title} ({w.registryNumber})
            </option>
          ))}
        </select>
      </div>

      {selectedWork && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono">
            <div>
              <span className="text-slate-500 block text-[10px]">Tác Phẩm Đang Kiểm Tra:</span>
              <span className="text-white font-bold text-sm font-sans">{selectedWork.title}</span>
              <p className="text-indigo-400 font-semibold">{selectedWork.registryNumber}</p>
            </div>
            <div className="text-right">
              <span className="text-slate-500 block text-[10px]">Tổng Số Event Nodes:</span>
              <span className="text-emerald-400 font-bold text-base">{entries.length} Blocks</span>
            </div>
          </div>

          <ProvenanceTimeline entries={entries} />
        </div>
      )}
    </div>
  );
};
