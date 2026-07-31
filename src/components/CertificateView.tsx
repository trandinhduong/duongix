import React from 'react';
import { ShieldCheck, Award, Printer, Copy, Check, Download, ExternalLink, FileText, Lock } from 'lucide-react';
import { Work } from '../types';
import { QRCodeSVG } from './QRCodeSVG';

interface CertificateViewProps {
  work: Work;
  onNavigate: (path: string) => void;
}

export const CertificateView: React.FC<CertificateViewProps> = ({ work, onNavigate }) => {
  const [copied, setCopied] = React.useState(false);

  const verificationUrl = `${window.location.origin}/registry/${work.registryNumber}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(verificationUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 p-4 rounded-xl print:hidden">
        <div>
          <h2 className="text-sm font-semibold text-white">Digital Work Ownership Registration Certificate</h2>
          <p className="text-xs text-slate-400">
            Registry Record: <span className="font-mono text-indigo-400 font-semibold">{work.registryNumber}</span>
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopyLink}
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Copy URL'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20 transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Certificate (Print/PDF)</span>
          </button>
        </div>
      </div>

      {/* Official Certificate Paper Document */}
      <div className="bg-slate-950 border-4 border-indigo-950/80 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden font-sans text-slate-200 print:bg-white print:text-slate-900 print:border-indigo-900 print:shadow-none print:p-8">
        {/* Decorative Golden/Indigo Seal Background Gradient */}
        <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none print:hidden"></div>
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl pointer-events-none print:hidden"></div>

        {/* Certificate Frame Inner Border */}
        <div className="border-2 border-indigo-500/30 print:border-slate-300 rounded-xl p-6 sm:p-8 space-y-8 relative">
          
          {/* Header & Logo */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-b border-slate-800 print:border-slate-300 pb-6 text-center sm:text-left gap-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5 shadow-lg flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 print:bg-white rounded-[10px] flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-indigo-400 print:text-indigo-700" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-wider uppercase text-white print:text-slate-900">
                  SIGIL REGISTRY
                </h1>
                <p className="text-[11px] text-slate-400 print:text-slate-600 font-mono tracking-widest uppercase">
                  DIGITAL OWNERSHIP CERTIFICATE
                </p>
              </div>
            </div>

            <div className="text-right sm:text-right font-mono text-xs">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 print:text-emerald-800 print:bg-emerald-100 border border-emerald-500/20 font-semibold mb-1">
                ✓ STATUS: VERIFIED RECORD
              </span>
              <p className="text-[11px] text-slate-400 print:text-slate-600">
                Issue Date: <span className="text-slate-200 print:text-slate-900 font-semibold">{new Date(work.registeredAt).toLocaleDateString('en-US')}</span>
              </p>
            </div>
          </div>

          {/* Certificate Title Statement */}
          <div className="text-center space-y-2 py-2">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500/10 text-indigo-400 print:text-indigo-800 mb-1">
              <Award className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-serif font-bold text-white print:text-slate-900 tracking-wide">
              DIGITAL COPYRIGHT REGISTRATION CERTIFICATE
            </h2>
            <p className="text-xs text-slate-400 print:text-slate-600 max-w-lg mx-auto">
              The SIGIL Registry confirms that the digital work below has been recorded with a SHA-256 cryptographic fingerprint and stored on an immutable Provenance Ledger.
            </p>
          </div>

          {/* Work Main Details Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/60 print:bg-slate-50 border border-slate-800 print:border-slate-200 rounded-xl p-5 items-center">
            {/* Thumbnail */}
            <div className="col-span-1 flex flex-col items-center justify-center">
              <img
                src={work.watermarkedUrl || work.thumbnailUrl}
                alt={work.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-48 object-contain rounded-lg border border-slate-800 print:border-slate-300 shadow-md"
              />
              <span className="text-[10px] text-slate-500 mt-2 font-mono uppercase">
                {work.workType} • {work.fingerprints.dimensions?.width}x{work.fingerprints.dimensions?.height}px
              </span>
            </div>

            {/* Particulars */}
            <div className="col-span-2 space-y-3 text-xs">
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Title of Work:</span>
                <p className="text-base font-bold text-white print:text-slate-900">{work.title}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Creator:</span>
                  <p className="font-semibold text-indigo-300 print:text-indigo-900">{work.creatorName}</p>
                  <p className="text-[11px] text-slate-400 print:text-slate-600 font-mono">@{work.creatorHandle}</p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Copyright Holder:</span>
                  <p className="font-semibold text-slate-200 print:text-slate-800">{work.copyrightHolder}</p>
                  <p className="text-[11px] text-slate-400 print:text-slate-600 font-mono">Year: {work.copyrightYear}</p>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">License Terms:</span>
                <p className="font-mono text-emerald-400 print:text-emerald-800 font-semibold">{work.license}</p>
              </div>
            </div>
          </div>

          {/* Cryptographic Proof Section */}
          <div className="space-y-3 bg-slate-900/40 print:bg-slate-100 p-4 rounded-xl border border-slate-800/80 print:border-slate-200 text-xs font-mono">
            <div className="flex items-center space-x-2 text-indigo-400 print:text-indigo-800 font-sans font-semibold">
              <Lock className="w-4 h-4" />
              <span>Cryptographic Fingerprints</span>
            </div>

            <div className="space-y-2">
              <div>
                <span className="text-[10px] text-slate-500 uppercase">SHA-256 Digest (Original File):</span>
                <p className="p-2 rounded bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 text-indigo-300 print:text-indigo-900 break-all select-all text-[11px]">
                  {work.fingerprints.sha256}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase">Perceptual Hash (dHash):</span>
                  <p className="p-1.5 rounded bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 text-slate-300 print:text-slate-800 text-[11px]">
                    {work.fingerprints.dHash}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 uppercase">File Size & Algorithm:</span>
                  <p className="p-1.5 rounded bg-slate-950 print:bg-white border border-slate-800 print:border-slate-300 text-slate-300 print:text-slate-800 text-[11px]">
                    {(work.fingerprints.fileSize / (1024 * 1024)).toFixed(2)} MB • {work.fingerprints.algorithmVersion}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* QR Verification & Official Seal */}
          <div className="flex flex-col sm:flex-row items-center justify-between border-t border-slate-800 print:border-slate-300 pt-6 gap-6">
            <div className="flex items-center space-x-4">
              <QRCodeSVG value={verificationUrl} size={100} />
              <div className="text-xs space-y-1">
                <span className="font-semibold text-white print:text-slate-900 block">Online Verification</span>
                <p className="text-[11px] text-slate-400 print:text-slate-600 max-w-xs">
                  Scan QR code to verify certificate integrity and inspect the Provenance Ledger directly on the SIGIL Registry server.
                </p>
                <button
                  onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
                  className="inline-flex items-center space-x-1 text-indigo-400 hover:underline print:hidden text-[11px]"
                >
                  <span>View Record Page</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Official Digital Signature Emblem */}
            <div className="text-center space-y-2">
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-indigo-500/40 print:border-indigo-800 flex items-center justify-center p-1 bg-indigo-500/5">
                <div className="w-full h-full rounded-full border border-dashed border-indigo-400 flex flex-col items-center justify-center text-[9px] font-mono text-indigo-300 print:text-indigo-900 leading-tight">
                  <ShieldCheck className="w-6 h-6 text-indigo-400 print:text-indigo-800 mb-0.5" />
                  <span>SIGIL REGISTRY</span>
                  <span>OFFICIAL SEAL</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-500 font-mono uppercase">Record ID: {work.registryNumber}</p>
            </div>
          </div>

          {/* Legal Disclaimer Footer */}
          <div className="text-[10px] text-slate-500 print:text-slate-600 border-t border-slate-900 print:border-slate-200 pt-4 leading-relaxed">
            <p>
              <strong>Legal Disclaimer:</strong> This certificate records the creation timestamp, SHA-256 cryptographic hash fingerprint, and owner information provided by the registrant. SIGIL Registry provides technical verification tools and does not replace official government copyright registration certificates.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
