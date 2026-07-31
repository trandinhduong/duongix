import React, { useState } from 'react';
import { Work, ProvenanceEntry } from '../types';
import { ShieldCheck, Copy, Check, Lock, Award, FileJson, ArrowLeft, ExternalLink, Eye, AlertTriangle, FileCheck2, Cpu, Maximize2, X } from 'lucide-react';
import { QRCodeSVG as QRComponent } from '../components/QRCodeSVG';
import { ProvenanceTimeline } from '../components/ProvenanceTimeline';
import { JSONLDViewer } from '../components/JSONLDViewer';

interface RegistryDetailPageProps {
  work: Work;
  ledgerEntries: ProvenanceEntry[];
  onNavigate: (path: string) => void;
}

export const RegistryDetailPage: React.FC<RegistryDetailPageProps> = ({ work, ledgerEntries, onNavigate }) => {
  const [showWatermark, setShowWatermark] = useState(true);
  const [activeTab, setActiveTab] = useState<'METADATA' | 'PROVENANCE' | 'JSONLD'>('METADATA');
  const [copiedSHA, setCopiedSHA] = useState(false);
  const [copiedReg, setCopiedReg] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const verificationUrl = `${window.location.origin}/registry/${work.registryNumber}`;

  const handleCopySHA = () => {
    navigator.clipboard.writeText(work.fingerprints.sha256);
    setCopiedSHA(true);
    setTimeout(() => setCopiedSHA(false), 2000);
  };

  const handleCopyReg = () => {
    navigator.clipboard.writeText(work.registryNumber);
    setCopiedReg(true);
    setTimeout(() => setCopiedReg(false), 2000);
  };

  const displayImageUrl = showWatermark ? (work.watermarkedUrl || work.thumbnailUrl) : work.originalUrl;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Navigation & Status Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <button
          onClick={() => onNavigate('/explore')}
          className="inline-flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Registry Explorer</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate(`/registry/${work.registryNumber}/certificate`)}
            className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all flex items-center space-x-1.5"
          >
            <Award className="w-3.5 h-3.5" />
            <span>View Certificate</span>
          </button>

          <button
            onClick={() => onNavigate(`/dashboard/reports?registryNumber=${work.registryNumber}`)}
            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-rose-400 border border-slate-800 text-xs font-medium transition-colors flex items-center space-x-1"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Report Infringement</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Work Visual Preview & Registry Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (7 cols): Image Preview & Watermark Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden p-4 relative flex flex-col items-center justify-center min-h-[380px] group">
            <img
              src={displayImageUrl}
              alt={work.title}
              referrerPolicy="no-referrer"
              onClick={() => setIsLightboxOpen(true)}
              className="max-h-[500px] w-auto object-contain rounded-lg shadow-2xl transition-all cursor-pointer group-hover:scale-[1.01]"
            />

            <div className="absolute top-6 left-6 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs flex items-center space-x-2 text-slate-200 cursor-pointer hover:bg-indigo-600 transition-colors" onClick={() => setIsLightboxOpen(true)}>
              <Maximize2 className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[11px] font-medium">Full High-Res View</span>
            </div>

            <div className="absolute top-6 right-6 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800 text-xs flex items-center space-x-2 text-slate-200">
              <span className="text-[11px] font-medium">Display Mode:</span>
              <button
                onClick={() => setShowWatermark(!showWatermark)}
                className={`px-2.5 py-0.5 rounded text-[11px] font-bold font-mono transition-colors ${
                  showWatermark ? 'bg-indigo-600 text-white' : 'bg-rose-600 text-white'
                }`}
              >
                {showWatermark ? 'Watermarked' : 'Original (Protected)'}
              </button>
            </div>
          </div>

          {/* Quick Technical Specs Pill Bar */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-400">
            <div>
              <span className="text-slate-500 block text-[10px]">Format & File Size:</span>
              <span className="text-slate-200 font-semibold">{work.fingerprints.mimeType} • {(work.fingerprints.fileSize / (1024 * 1024)).toFixed(2)} MB</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Dimensions:</span>
              <span className="text-slate-200 font-semibold">{work.fingerprints.dimensions?.width || 6000} x {work.fingerprints.dimensions?.height || 4000} px</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[10px]">Verifications:</span>
              <span className="text-emerald-400 font-bold">{work.verificationsCount} checks</span>
            </div>
          </div>
        </div>

        {/* Right Column (5 cols): Official Proof Card */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div className="space-y-2 border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>VALID REGISTRATION RECORD</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500">{new Date(work.registeredAt).toLocaleDateString('en-US')}</span>
            </div>

            <h1 className="text-2xl font-extrabold text-white">{work.title}</h1>

            <p className="text-xs text-slate-400 leading-relaxed">{work.description}</p>
          </div>

          {/* Registry Identifier */}
          <div className="space-y-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Registry Number:</span>
            <div className="flex items-center justify-between font-mono text-sm font-bold text-indigo-400">
              <span>{work.registryNumber}</span>
              <button
                onClick={handleCopyReg}
                className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              >
                {copiedReg ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Creator & Rights Holder Info */}
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block font-semibold">Creator:</span>
                <button
                  onClick={() => onNavigate(`/@${work.creatorHandle}`)}
                  className="font-bold text-indigo-300 hover:underline block text-sm"
                >
                  {work.creatorName}
                </button>
                <span className="text-[11px] font-mono text-slate-400">@{work.creatorHandle}</span>
              </div>

              <div>
                <span className="text-[10px] font-mono uppercase text-slate-500 block font-semibold">Copyright Holder:</span>
                <p className="font-bold text-slate-200 text-sm">{work.copyrightHolder}</p>
                <span className="text-[11px] font-mono text-slate-400">Year: {work.copyrightYear}</span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase text-slate-500 block font-semibold">License Terms:</span>
              <span className="font-mono text-emerald-400 font-bold">{work.license}</span>
            </div>
          </div>

          {/* SHA-256 Fingerprint */}
          <div className="space-y-1.5 bg-slate-950 p-3.5 rounded-xl border border-slate-800 font-mono text-xs">
            <span className="text-[10px] uppercase text-slate-500 font-bold block">SHA-256 Digest (Cryptographic Hash):</span>
            <p className="text-indigo-300 break-all select-all text-[11px] p-2 bg-slate-900 rounded border border-slate-800">
              {work.fingerprints.sha256}
            </p>
            <button
              onClick={handleCopySHA}
              className="mt-1 text-[10px] text-slate-400 hover:text-indigo-300 inline-flex items-center space-x-1"
            >
              {copiedSHA ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedSHA ? 'SHA-256 Copied' : 'Copy SHA-256 Digest'}</span>
            </button>
          </div>

          {/* QR Verification Box */}
          <div className="flex items-center space-x-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
            <QRComponent value={verificationUrl} size={80} />
            <div className="text-xs space-y-1">
              <span className="font-semibold text-white block">Scan QR Code to Verify</span>
              <p className="text-[10px] text-slate-400 leading-tight">
                Connects directly to the public registry verification server.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Tabs: Metadata Inspector / Provenance Ledger / Schema JSON-LD */}
      <div className="space-y-6 pt-6 border-t border-slate-800">
        <div className="flex items-center space-x-4 border-b border-slate-800 pb-2 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('METADATA')}
            className={`py-2 px-1 border-b-2 transition-colors ${
              activeTab === 'METADATA' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            IPTC & XMP Metadata
          </button>

          <button
            onClick={() => setActiveTab('PROVENANCE')}
            className={`py-2 px-1 border-b-2 transition-colors ${
              activeTab === 'PROVENANCE' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Provenance Ledger
          </button>

          <button
            onClick={() => setActiveTab('JSONLD')}
            className={`py-2 px-1 border-b-2 transition-colors ${
              activeTab === 'JSONLD' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
            }`}
          >
            Schema.org JSON-LD
          </button>
        </div>

        {/* Tab 1: IPTC & XMP */}
        {activeTab === 'METADATA' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 text-xs font-mono">
            <div className="space-y-3">
              <h3 className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2 flex items-center space-x-2">
                <FileCheck2 className="w-4 h-4 text-indigo-400" />
                <span>Embedded IPTC Core Tags</span>
              </h3>
              <div className="space-y-2 text-slate-300">
                <p><span className="text-slate-500">ObjectName:</span> {work.iptc.objectName}</p>
                <p><span className="text-slate-500">By-line (Creator):</span> {work.iptc.byline}</p>
                <p><span className="text-slate-500">CopyrightNotice:</span> {work.iptc.copyrightNotice}</p>
                <p><span className="text-slate-500">Credit:</span> {work.iptc.credit}</p>
                <p><span className="text-slate-500">Source:</span> {work.iptc.source}</p>
                <p><span className="text-slate-500">Keywords:</span> {work.iptc.keywords.join(', ')}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-white font-sans text-sm border-b border-slate-800 pb-2 flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-purple-400" />
                <span>XMP Rights Statement</span>
              </h3>
              <div className="space-y-2 text-slate-300">
                <p><span className="text-slate-500">xmpRights:Marked:</span> {work.xmp.marked ? 'TRUE' : 'FALSE'}</p>
                <p><span className="text-slate-500">xmpRights:WebStatement:</span> {work.xmp.webStatement}</p>
                <p><span className="text-slate-500">xmpRights:UsageTerms:</span> {work.xmp.usageTerms}</p>
                <p><span className="text-slate-500">plus:Licensor:</span> {work.xmp.licensorUrl}</p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Provenance Ledger Timeline */}
        {activeTab === 'PROVENANCE' && (
          <ProvenanceTimeline entries={ledgerEntries} />
        )}

        {/* Tab 3: JSON-LD Viewer */}
        {activeTab === 'JSONLD' && (
          <JSONLDViewer work={work} />
        )}
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-between p-4 sm:p-8">
          <div className="w-full max-w-6xl flex items-center justify-between text-white border-b border-slate-800 pb-4">
            <div className="space-y-0.5">
              <span className="text-xs font-mono text-indigo-400 font-bold uppercase">{work.registryNumber} • HIGH RESOLUTION DISPLAY</span>
              <h2 className="text-lg font-extrabold text-white">{work.title}</h2>
            </div>
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 rounded-full bg-slate-800 hover:bg-rose-600 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="relative flex-1 w-full max-w-5xl flex items-center justify-center py-6">
            <img
              src={displayImageUrl}
              alt={work.title}
              referrerPolicy="no-referrer"
              className="max-h-[80vh] max-w-full object-contain rounded-lg shadow-2xl border border-slate-800"
            />
          </div>

          <div className="w-full max-w-4xl text-center space-y-2 bg-slate-900 border border-slate-800 p-4 rounded-xl">
            <p className="text-xs font-mono text-slate-300">
              Creator: <strong className="text-indigo-400">@{work.creatorHandle} ({work.creatorName})</strong> • SHA-256 Digest: <code className="text-emerald-400">{work.fingerprints.sha256.substring(0, 24)}...</code>
            </p>
            <div className="flex justify-center space-x-3 pt-1">
              <a
                href={work.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold rounded-lg flex items-center space-x-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Full Original File</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
