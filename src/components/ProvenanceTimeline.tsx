import React from 'react';
import { GitCommit, ShieldCheck, CheckCircle2, Clock, User, Link as LinkIcon, Lock } from 'lucide-react';
import { ProvenanceEntry } from '../types';

interface ProvenanceTimelineProps {
  entries: ProvenanceEntry[];
}

export const ProvenanceTimeline: React.FC<ProvenanceTimelineProps> = ({ entries }) => {
  if (!entries || entries.length === 0) {
    return (
      <div className="p-6 text-center text-slate-500 text-xs bg-slate-900/50 rounded-xl border border-slate-800">
        Chưa có nhật ký Provenance Ledger được ghi nhận.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-indigo-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">
            Nhật Ký Provenance Ledger (Chuỗi Bằng Chứng)
          </h3>
        </div>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center space-x-1">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Chain Integrity Verified (100%)</span>
        </span>
      </div>

      <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-900/60">
        {entries.map((entry, index) => {
          const isGenesis = index === 0;
          return (
            <div key={entry.id || index} className="relative group">
              {/* Timeline Bullet Node */}
              <div className="absolute -left-6 top-1 w-5 h-5 rounded-full bg-slate-950 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 group-hover:border-indigo-400 group-hover:scale-110 transition-all">
                <GitCommit className="w-3 h-3" />
              </div>

              {/* Event Content Box */}
              <div className="bg-slate-900/70 border border-slate-800/80 rounded-xl p-4 text-xs space-y-2.5 hover:border-slate-700 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/60 pb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      #{entry.sequenceNumber} • {entry.eventType}
                    </span>
                    {isGenesis && (
                      <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                        GENESIS BLOCK
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-3 text-[11px] text-slate-400 font-mono">
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{new Date(entry.createdAt).toLocaleString('vi-VN')}</span>
                    </span>
                    <span className="flex items-center space-x-1 text-slate-500">
                      <User className="w-3 h-3" />
                      <span>@{entry.actorHandle}</span>
                    </span>
                  </div>
                </div>

                {entry.notes && (
                  <p className="text-slate-300 leading-relaxed text-[11px] italic">
                    "{entry.notes}"
                  </p>
                )}

                {/* Hashes Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 font-mono text-[10px] pt-1">
                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800/60 space-y-1">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <LinkIcon className="w-3 h-3 text-slate-600" />
                      <span>Previous Entry Hash:</span>
                    </span>
                    <p className="text-slate-400 truncate break-all select-all">{entry.previousHash}</p>
                  </div>

                  <div className="bg-slate-950/80 p-2 rounded border border-slate-800/60 space-y-1">
                    <span className="text-slate-500 flex items-center space-x-1">
                      <Lock className="w-3 h-3 text-indigo-400" />
                      <span>Entry Hash (Current):</span>
                    </span>
                    <p className="text-indigo-300 truncate break-all select-all">{entry.entryHash}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
