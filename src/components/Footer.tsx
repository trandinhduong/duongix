import React from 'react';
import { ShieldCheck, Lock, Cpu, FileCheck2, Rss, Globe, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 text-slate-400 text-xs py-12 font-mono uppercase">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('/')}>
              <div className="w-7 h-7 rounded bg-blue-600 flex items-center justify-center font-black text-white">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white uppercase font-display tracking-tight">SIGIL REGISTRY</span>
            </div>
            <p className="text-slate-400 text-[10px] leading-relaxed">
              CRYPTOGRAPHIC PROVENANCE PLATFORM WITH SHA-256 FINGERPRINTING, PHASH AND MACHINE-READABLE IPTC/XMP EMBEDDED METADATA.
            </p>
            <div className="flex items-center space-x-2 text-[10px] text-blue-400 font-bold pt-1">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
              <span>LEDGER NODE ONLINE • CONSENSUS ACTIVE</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="bold-eyebrow mb-3">PLATFORM</h4>
            <ul className="space-y-2 text-[11px] font-bold text-slate-300">
              <li>
                <button onClick={() => onNavigate('/technology')} className="hover:text-blue-400 transition-colors">
                  5 PROOF LAYERS
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/explore')} className="hover:text-blue-400 transition-colors">
                  EXPLORE REGISTRY
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/manifesto')} className="hover:text-blue-400 transition-colors">
                  MACHINE-READABLE MANIFESTO
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/pricing')} className="hover:text-blue-400 transition-colors">
                  PRICING & TIERS
                </button>
              </li>
            </ul>
          </div>

          {/* Standards & Specs */}
          <div>
            <h4 className="bold-eyebrow mb-3">STANDARDS</h4>
            <ul className="space-y-2 text-[11px] text-slate-300">
              <li className="flex items-center space-x-1.5">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                <span>SHA-256 BIT DIGEST</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Lock className="w-3.5 h-3.5 text-blue-400" />
                <span>PERCEPTUAL HASH (PHASH)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-blue-400" />
                <span>IPTC CORE & XMP RIGHTS</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>SCHEMA.ORG JSON-LD</span>
              </li>
            </ul>
          </div>

          {/* Legal & Machine Links */}
          <div>
            <h4 className="bold-eyebrow mb-3">LEGAL & BOT API</h4>
            <ul className="space-y-2 text-[11px] text-slate-300">
              <li>
                <button onClick={() => onNavigate('/manifesto')} className="hover:text-blue-400 transition-colors flex items-center space-x-1">
                  <span>TERMS OF SERVICE</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/dashboard/reports')} className="hover:text-blue-400 transition-colors flex items-center space-x-1">
                  <span>DMCA TAKEDOWN PROCEDURE</span>
                </button>
              </li>
              <li className="pt-2 flex items-center space-x-3 text-slate-500 text-[10px]">
                <span className="hover:text-slate-300 cursor-pointer">SITEMAP.XML</span>
                <span>•</span>
                <span className="hover:text-slate-300 cursor-pointer">ROBOTS.TXT</span>
                <span>•</span>
                <span className="hover:text-slate-300 cursor-pointer flex items-center space-x-1">
                  <Rss className="w-3 h-3 text-blue-400" />
                  <span>RSS</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 gap-4">
          <p>© 2026 SIGIL DIGITAL OWNERSHIP REGISTRY. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center space-x-4">
            <span className="px-2 py-0.5 rounded-sm bg-[#0d0d0f] border border-white/10 text-[10px] text-blue-400 font-bold">
              PROTOCOL V4.02-BUILD-2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
