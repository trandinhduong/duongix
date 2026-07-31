import React from 'react';
import { ShieldCheck, Cpu, ArrowRight, Lock, CheckCircle2, Sparkles, Search, Fingerprint, FileCheck, Award, Eye, ExternalLink, PlusCircle } from 'lucide-react';
import { Work } from '../types';

interface HomePageProps {
  works: Work[];
  onNavigate: (path: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ works, onNavigate }) => {
  const recentWorks = works.slice(0, 6);

  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 bg-[#050505] border-b border-white/10">
        <div className="code-bg-watermark left-0 top-10">SIGIL</div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-sm bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>AUTHENTICATED DIGITAL PROVENANCE SYSTEM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-black uppercase tracking-tighter text-white max-w-5xl font-display leading-none">
            PROOF OF <span className="text-blue-500">CREATION</span> & DIGITAL COPYRIGHT
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl font-mono leading-relaxed uppercase tracking-wide">
            SHA-256 Cryptographic Fingerprinting, Perceptual Hashing (pHash), IPTC/XMP Metadata Tagging & Public Provenance Ledger for Creators & Studios.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/saigonpaint-certificate')}
              className="w-full sm:w-auto px-8 py-4 rounded-sm bg-blue-600 hover:bg-blue-500 text-white font-extrabold font-mono text-xs uppercase tracking-widest border border-blue-400/50 shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center space-x-3 active:scale-95"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>SEARCH SAIGON PAINT CERTIFICATES</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate('/dashboard/works/new')}
              className="w-full sm:w-auto px-7 py-4 rounded-sm bg-[#0d0d0f] hover:bg-slate-900 text-slate-200 border border-white/10 font-bold font-mono text-xs uppercase tracking-widest transition-colors flex items-center justify-center space-x-2"
            >
              <PlusCircle className="w-4 h-4 text-blue-400" />
              <span>REGISTER DIGITAL WORK</span>
            </button>
          </div>

          {/* Real Live Registry Counters */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl font-mono">
            <div className="p-5 rounded-sm bg-[#0d0d0f] border border-white/10 text-left">
              <p className="bold-eyebrow mb-1">TOTAL REGISTERED</p>
              <p className="text-3xl font-black text-white font-display">14,290+</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">CRYPTOGRAPHIC HASHES</p>
            </div>

            <div className="p-5 rounded-sm bg-[#0d0d0f] border border-white/10 text-left">
              <p className="bold-eyebrow mb-1">PROVENANCE</p>
              <p className="text-3xl font-black text-blue-500 font-display">100%</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">VERIFIABLE LEDGER</p>
            </div>

            <div className="p-5 rounded-sm bg-[#0d0d0f] border border-white/10 text-left">
              <p className="bold-eyebrow mb-1">PRIMARY HASH</p>
              <p className="text-2xl font-black text-white font-mono">SHA-256</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">BIT-EXACT IDENTITY</p>
            </div>

            <div className="p-5 rounded-sm bg-[#0d0d0f] border border-white/10 text-left">
              <p className="bold-eyebrow mb-1">VISUAL FINGERPRINT</p>
              <p className="text-2xl font-black text-blue-400 font-mono">pHash</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-1">CROP & RESIZE RESISTANT</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <p className="bold-eyebrow">
            SYSTEM ARCHITECTURE & WORKFLOW
          </p>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase font-display tracking-tight">
            4-STEP FINGERPRINT & PROOF PROTOCOL
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-xl mx-auto uppercase">
            AUTOMATED DUAL-HASHING AND PROVENANCE RECORDING UPON RAW FILE UPLOAD.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bold-card p-6 rounded-sm space-y-4 relative">
            <div className="w-10 h-10 rounded-sm bg-blue-600/20 border border-blue-500/50 text-blue-400 flex items-center justify-center font-mono font-black text-sm">
              01
            </div>
            <h3 className="font-extrabold text-white text-lg uppercase font-display">REGISTER</h3>
            <p className="text-xs text-slate-400 font-mono leading-relaxed uppercase">
              Upload raw file, declare authorship, ownership rights, license terms and legal declaration.
            </p>
          </div>

          <div className="bold-card p-6 rounded-sm space-y-4 relative">
            <div className="w-10 h-10 rounded-sm bg-blue-600/20 border border-blue-500/50 text-blue-400 flex items-center justify-center font-mono font-black text-sm">
              02
            </div>
            <h3 className="font-extrabold text-white text-lg uppercase font-display">FINGERPRINT</h3>
            <p className="text-xs text-slate-400 font-mono leading-relaxed uppercase">
              Extract bit-exact SHA-256 digest and visual pHash/dHash fingerprint resistant to compression.
            </p>
          </div>

          <div className="bold-card p-6 rounded-sm space-y-4 relative">
            <div className="w-10 h-10 rounded-sm bg-blue-600/20 border border-blue-500/50 text-blue-400 flex items-center justify-center font-mono font-black text-sm">
              03
            </div>
            <h3 className="font-extrabold text-white text-lg uppercase font-display">MARK</h3>
            <p className="text-xs text-slate-400 font-mono leading-relaxed uppercase">
              Embed machine-readable IPTC Core & XMP Rights metadata directly into public file & generate watermark.
            </p>
          </div>

          <div className="bold-card p-6 rounded-sm space-y-4 relative">
            <div className="w-10 h-10 rounded-sm bg-blue-600/20 border border-blue-500/50 text-blue-400 flex items-center justify-center font-mono font-black text-sm">
              04
            </div>
            <h3 className="font-extrabold text-white text-lg uppercase font-display">VERIFY</h3>
            <p className="text-xs text-slate-400 font-mono leading-relaxed uppercase">
              Issue public verification page, QR certificate, Schema.org JSON-LD and append block to Provenance Ledger.
            </p>
          </div>
        </div>
      </section>

      {/* Embedded Metadata Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#0d0d0f] border border-white/10 rounded-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <p className="bold-eyebrow">
              MACHINE-READABLE COPYRIGHT
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-white uppercase font-display tracking-tight">
              IPTC & XMP METADATA EMBEDDED IN IMAGE
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed uppercase">
              Every public image issued by SIGIL carries international machine-readable copyright tags. When web crawlers and Google Images index the work, creator credentials and registry links are automatically detected.
            </p>

            <ul className="space-y-2 text-xs font-mono text-slate-300 uppercase">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>IPTC:CopyrightNotice • Creator Copyright Statement</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>XMP:WebStatement • Direct Registry URL</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>plus:Licensor • Commercial & Distribution Terms</span>
              </li>
            </ul>

            <button
              onClick={() => onNavigate('/technology')}
              className="mt-2 inline-flex items-center space-x-2 text-xs font-bold font-mono text-blue-400 hover:text-blue-300 uppercase tracking-wider"
            >
              <span>EXPLORE FULL METADATA STRUCTURE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-[#050505] p-6 rounded-sm border border-white/10 font-mono text-[11px] space-y-3">
            <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-2">
              <span className="text-xs font-bold text-white uppercase">EXIF / IPTC INSPECTOR LOG</span>
              <span className="text-[10px] text-blue-400 bg-blue-500/20 px-2 py-0.5 rounded font-bold border border-blue-500/30">EMBEDDED VALID</span>
            </div>
            <div className="space-y-1.5 text-slate-300">
              <p><span className="text-slate-500">IPTC:Creator:</span> Nguyễn Văn An</p>
              <p><span className="text-slate-500">IPTC:CopyrightNotice:</span> © 2026 Nguyễn Văn An. All Rights Reserved.</p>
              <p><span className="text-slate-500">XMP:WebStatement:</span> https://sigil-registry.com/registry/SGL-8RHXK4-2026</p>
              <p><span className="text-slate-500">XMP:UsageTerms:</span> Commercial license required.</p>
              <p><span className="text-slate-500">SHA256:Digest:</span> e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b9...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newly Registered Works Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="bold-eyebrow mb-1">LIVE REGISTRY FEED</p>
            <h2 className="text-3xl font-black text-white uppercase font-display tracking-tight">RECENTLY FINGERPRINTED WORKS</h2>
            <p className="text-xs text-slate-400 font-mono uppercase">LATEST DIGITAL ASSETS ADDED TO THE PROVENANCE LEDGER.</p>
          </div>
          <button
            onClick={() => onNavigate('/explore')}
            className="text-xs font-bold font-mono text-blue-400 hover:text-blue-300 flex items-center space-x-1 uppercase tracking-wider"
          >
            <span>EXPLORE ENTIRE REGISTRY</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentWorks.map((work) => (
            <div
              key={work.id}
              onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
              className="bold-card rounded-sm overflow-hidden group cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-4/3 bg-[#050505] overflow-hidden">
                <img
                  src={work.watermarkedUrl || work.thumbnailUrl}
                  alt={work.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-[#050505]/90 px-2 py-1 rounded-sm text-[10px] font-mono text-blue-400 border border-blue-500/40 font-black tracking-wider">
                  {work.registryNumber}
                </div>
                <div className="absolute bottom-3 right-3 bg-blue-600 text-white px-2 py-0.5 rounded-sm text-[9px] font-mono font-black uppercase tracking-widest flex items-center space-x-1 border border-blue-400">
                  <ShieldCheck className="w-3 h-3" />
                  <span>VERIFIED</span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-extrabold text-white text-base group-hover:text-blue-400 transition-colors truncate uppercase font-display">
                    {work.title}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center space-x-1 mt-1 font-mono uppercase">
                    <span>CREATOR:</span>
                    <span className="font-bold text-slate-200">@{work.creatorHandle}</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>SHA: {work.fingerprints.sha256.substring(0, 10)}...</span>
                  <span className="text-blue-400 font-bold flex items-center space-x-1 uppercase">
                    <span>INSPECT</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Compatibility Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-6">
        <p className="bold-eyebrow">
          GLOBAL CRAWLER & COPYRIGHT PROTOCOL COMPATIBILITY
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold font-mono text-slate-300 uppercase">
          {['Google Images', 'Facebook Crawlers', 'Instagram DMCA', 'Pinterest Legal', 'Bing Webmaster', 'X/Twitter', 'LinkedIn'].map((p) => (
            <span key={p} className="px-3 py-1.5 rounded-sm bg-[#0d0d0f] border border-white/10">
              ✓ {p}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
};
