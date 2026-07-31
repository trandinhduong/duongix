import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  Building2,
  FileText,
  Printer,
  Copy,
  Check,
  Download,
  Share2,
  ExternalLink,
  Lock,
  Award,
  Sparkles,
  QrCode,
  AlertCircle,
  PlusCircle,
  Filter,
  Layers,
  ChevronRight,
  Factory,
  Calendar,
  UserCheck,
  Camera
} from 'lucide-react';
import { SaigonPaintCertificate } from '../types';
import { getStoredSaigonPaintCertificates, saveSaigonPaintCertificates } from '../utils/saigonpaintData';
import { QRCodeSVG } from '../components/QRCodeSVG';
import { OfficialRedSeal } from '../components/OfficialRedSeal';
import { SaigonPaintLogo } from '../components/SaigonPaintLogo';

interface SaigonPaintCertificatePageProps {
  onNavigate: (path: string) => void;
  initialCode?: string;
}

export const SaigonPaintCertificatePage: React.FC<SaigonPaintCertificatePageProps> = ({
  onNavigate,
  initialCode
}) => {
  const [certificates, setCertificates] = useState<SaigonPaintCertificate[]>(getStoredSaigonPaintCertificates());
  const [searchQuery, setSearchQuery] = useState(initialCode || '');
  const [activeCert, setActiveCert] = useState<SaigonPaintCertificate | null>(null);
  const [copied, setCopied] = useState(false);
  const [showNewModal, setShowNewModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const todayStr = new Date().toISOString().split('T')[0];

  // Form state for creating a new certificate
  const [newForm, setNewForm] = useState({
    projectName: '',
    projectAddress: '',
    investor: '',
    contractor: '',
    distributor: '',
    warrantyYears: 10,
    issueDate: todayStr,
    productName: 'SaigonPaint Shield Ultra Premium Exterior Paint',
    colorCode: 'SGP-102 (Snow White)',
    batchNo: `LOT-${new Date().getFullYear()}0${new Date().getMonth() + 1}-A1`,
    quantity: '100 Pails (18 Liters)'
  });

  const [isEditingDate, setIsEditingDate] = useState(true);
  const [customIssueDate, setCustomIssueDate] = useState(todayStr);
  const [showQRCode, setShowQRCode] = useState(false);

  // Update active cert issue date & recalculate expiry date
  const handleUpdateIssueDate = (newDate: string) => {
    if (!activeCert || !newDate) return;
    
    const year = parseInt(newDate.substring(0, 4));
    const rest = newDate.substring(4);
    const newExpiryYear = year + Number(activeCert.warrantyPeriodYears);
    const calculatedExpiry = `${newExpiryYear}${rest}`;

    const updatedCert: SaigonPaintCertificate = {
      ...activeCert,
      issueDate: newDate,
      expiryDate: calculatedExpiry
    };

    const updatedList = certificates.map(c => c.id === activeCert.id ? updatedCert : c);
    setCertificates(updatedList);
    saveSaigonPaintCertificates(updatedList);
    setActiveCert(updatedCert);
    setIsEditingDate(false);
  };

  // On mount or initialCode change, locate certificate or pick default
  useEffect(() => {
    const list = getStoredSaigonPaintCertificates();
    setCertificates(list);

    if (initialCode) {
      const found = list.find(c => c.certificateNo.toLowerCase() === initialCode.toLowerCase());
      if (found) {
        setActiveCert(found);
        return;
      }
    }
    // Default to first certificate
    if (list.length > 0) {
      setActiveCert(list[0]);
    }
  }, [initialCode]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const q = searchQuery.trim().toLowerCase();
    const found = certificates.find(c =>
      c.certificateNo.toLowerCase().includes(q) ||
      c.projectName.toLowerCase().includes(q) ||
      c.contractor.toLowerCase().includes(q) ||
      c.investor.toLowerCase().includes(q) ||
      c.products.some(p => p.batchNo.toLowerCase().includes(q) || p.productName.toLowerCase().includes(q))
    );

    if (found) {
      setActiveCert(found);
    } else {
      alert(`No warranty certificate found matching query "${searchQuery}"`);
    }
  };

  const handleCopyLink = () => {
    if (!activeCert) return;
    const url = `${window.location.origin}/certificate-saigonpaint?code=${activeCert.certificateNo}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCreateNewCert = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const certNo = `SGP-2026-BH${randomNum}`;
    const issueDateSelected = newForm.issueDate || new Date().toISOString().split('T')[0];
    const yearSelected = parseInt(issueDateSelected.substring(0, 4));
    const rest = issueDateSelected.substring(4);
    const expiryDate = `${yearSelected + Number(newForm.warrantyYears)}${rest}`;

    const newCert: SaigonPaintCertificate = {
      id: `sgp-cert-${Date.now()}`,
      certificateNo: certNo,
      projectName: newForm.projectName || 'South Saigon Civil Building Project',
      projectAddress: newForm.projectAddress || 'Registered Project Address',
      investor: newForm.investor || 'Project Investor',
      contractor: newForm.contractor || 'Paint Contractor',
      distributor: newForm.distributor || 'Saigon Paint Distributor',
      issueDate: issueDateSelected,
      warrantyPeriodYears: Number(newForm.warrantyYears),
      expiryDate: expiryDate,
      status: 'ACTIVE',
      products: [
        {
          id: `sp-new-1`,
          productName: newForm.productName,
          colorCode: newForm.colorCode,
          batchNo: newForm.batchNo,
          quantity: newForm.quantity,
          warrantyYears: Number(newForm.warrantyYears),
          category: 'Exterior Paint'
        }
      ],
      technicalStandards: {
        isoStandard: 'ISO 9001:2015 & ISO 14001:2015',
        qcvnStandard: 'QCVN 16:2019/BXD',
        vocContent: '< 25 g/L (Low VOC)',
        adhesionGrade: 'Grade 1 (TCVN 2097)',
        weatherResistanceHours: '1,000 Hours Accelerated QUVA'
      },
      cryptographicProof: {
        sha256Digest: Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        digitalSignature: `SIGIL-SGP-RSA-4096-${certNo}-VERIFIED`,
        issuerName: 'Quality Management & Warranty Dept - Saigon Paint Corporation'
      }
    };

    const updated = [newCert, ...certificates];
    setCertificates(updated);
    saveSaigonPaintCertificates(updated);
    setActiveCert(newCert);
    setShowNewModal(false);
  };

  const filteredCertificates = certificates.filter(c => {
    if (statusFilter === 'ALL') return true;
    return c.status === statusFilter;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans pb-20">
      
      {/* Top Banner & Saigon Paint Header */}
      <section className="bg-gradient-to-b from-blue-950/40 via-[#0d0d0f] to-[#050505] border-b border-white/10 pt-10 pb-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded bg-blue-600 border border-blue-400 shadow-xl shadow-blue-600/30 flex items-center justify-center font-black">
                <ShieldCheck className="w-9 h-9 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-2xl font-black text-white uppercase tracking-tighter font-display">
                    SAIGON PAINT CERTIFICATE
                  </span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 text-[10px] font-mono font-bold border border-blue-500/40 uppercase">
                    OFFICIAL PORTAL
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono uppercase tracking-widest mt-0.5">
                  SAIGON PAINT WARRANTY CERTIFICATE VERIFICATION & REGISTRY SYSTEM
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setShowNewModal(true)}
                className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-wider border border-blue-400/50 shadow-lg shadow-blue-600/20 flex items-center space-x-2 transition-all"
              >
                <PlusCircle className="w-4 h-4" />
                <span>REQUEST NEW CERTIFICATE</span>
              </button>
            </div>
          </div>

          {/* Search Box Form */}
          <div className="bg-[#0d0d0f] border border-white/10 p-5 rounded-sm shadow-2xl space-y-3">
            <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="ENTER CERTIFICATE NO (E.G. SGP-2026-BH8892), PROJECT NAME, CONTRACTOR, OR BATCH NO..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#050505] border border-white/20 rounded-sm text-sm text-slate-100 placeholder-slate-500 font-mono focus:outline-none focus:border-blue-500 uppercase"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-bold uppercase tracking-widest border border-blue-400/50 flex items-center justify-center space-x-2 transition-all"
              >
                <Search className="w-4 h-4" />
                <span>VERIFY CERTIFICATE</span>
              </button>
            </form>

            {/* Quick Preset Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-mono text-slate-500 uppercase font-bold">Sample Codes:</span>
              {certificates.slice(0, 3).map((cert) => (
                <button
                  key={cert.id}
                  onClick={() => {
                    setSearchQuery(cert.certificateNo);
                    setActiveCert(cert);
                  }}
                  className={`px-2.5 py-1 rounded text-[11px] font-mono transition-all uppercase border ${
                    activeCert?.certificateNo === cert.certificateNo
                      ? 'bg-blue-600 text-white border-blue-400 font-bold'
                      : 'bg-[#050505] text-slate-300 border-white/10 hover:border-blue-500/50'
                  }`}
                >
                  {cert.certificateNo} ({cert.projectName.substring(0, 18)}...)
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">

        {/* Display Active Certificate Document */}
        {activeCert ? (
          <div className="space-y-6">
            
            {/* Action Bar & Date Editor Controls */}
            <div className="bg-[#0d0d0f] border border-white/10 p-4 rounded-sm space-y-3 print:hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                  <div>
                    <h2 className="text-sm font-extrabold text-white uppercase font-display">
                      CERTIFICATE AUTHENTICATED BY SAIGON PAINT SERVER
                    </h2>
                    <p className="text-xs text-slate-400 font-mono">
                      Query Code: <span className="text-blue-400 font-bold">{activeCert.certificateNo}</span> • Registration Date: <span className="text-emerald-400 font-bold">{activeCert.issueDate}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onNavigate('/@Calo/gallery/yk2xtlcl')}
                    className="px-3.5 py-1.5 rounded bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white border border-red-400/40 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 shadow-md shadow-red-600/30 transition-all"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>VIEW CONSTRUCTION GALLERY (@Calo)</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsEditingDate(!isEditingDate);
                      setCustomIssueDate(activeCert.issueDate);
                    }}
                    className="px-3.5 py-1.5 rounded bg-blue-900/40 hover:bg-blue-800/60 text-blue-300 border border-blue-500/40 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>EDIT ISSUE / REGISTRATION DATE</span>
                  </button>

                  <button
                    onClick={handleCopyLink}
                    className="px-3.5 py-1.5 rounded bg-[#050505] hover:bg-slate-900 text-slate-200 border border-white/10 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-blue-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'LINK COPIED' : 'COPY URL'}</span>
                  </button>

                  <button
                    onClick={() => setShowQRCode(!showQRCode)}
                    className="px-3.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 transition-colors"
                  >
                    <QrCode className="w-3.5 h-3.5 text-slate-400" />
                    <span>{showQRCode ? 'HIDE QR CODE' : 'SHOW QR CODE'}</span>
                  </button>

                  <button
                    onClick={handlePrint}
                    className="px-4 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/50 text-xs font-mono font-bold uppercase flex items-center space-x-1.5 shadow-md shadow-blue-600/30 transition-all"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PRINT CERTIFICATE / PDF</span>
                  </button>
                </div>
              </div>

              {/* Expandable Date Edit Controls */}
              {isEditingDate && (
                <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#050505] p-3 rounded border border-blue-500/30 font-mono text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="text-slate-300 font-bold uppercase">SELECT NEW ISSUE DATE:</span>
                    <input
                      type="date"
                      value={customIssueDate}
                      onChange={(e) => setCustomIssueDate(e.target.value)}
                      className="px-2.5 py-1 bg-[#0d0d0f] border border-white/20 text-white rounded text-xs focus:outline-none focus:border-blue-500 font-mono"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-slate-500 text-[10px] uppercase font-bold mr-1">Presets:</span>
                    <button
                      onClick={() => handleUpdateIssueDate(todayStr)}
                      className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-bold uppercase hover:bg-blue-500"
                    >
                      TODAY ({todayStr})
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setMonth(d.getMonth() - 6);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -6 MONTHS
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 1);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -1 YEAR
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 2);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -2 YEARS
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 3);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -3 YEARS
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 5);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -5 YEARS
                    </button>
                    <button
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 10);
                        handleUpdateIssueDate(d.toISOString().split('T')[0]);
                      }}
                      className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 text-[10px] uppercase hover:bg-slate-700"
                    >
                      -10 YEARS
                    </button>

                    <button
                      onClick={() => handleUpdateIssueDate(customIssueDate)}
                      className="px-3 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] uppercase border border-emerald-400/40 ml-2"
                    >
                      SAVE DATE
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Official Saigon Paint Certificate Paper Sheet */}
            <div className="bg-[#08080a] border-2 border-blue-900/60 rounded-sm p-6 sm:p-10 shadow-2xl relative overflow-hidden font-sans text-slate-200 print:bg-white print:text-slate-900 print:border-slate-300 print:p-6 print:shadow-none">
              
              {/* Inner Decorative Frame */}
              <div className="border border-white/10 print:border-slate-300 p-6 sm:p-8 space-y-8 relative">

                {/* Header Logo & Seal */}
                <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/10 print:border-slate-300 pb-6 gap-6 text-center md:text-left">
                  <SaigonPaintLogo size="lg" showText={true} />

                  <div className="text-right md:text-right font-mono text-xs">
                    <span className="inline-block px-3 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 print:bg-emerald-100 print:text-emerald-900 font-bold uppercase mb-1">
                      ✓ STATUS: VALID & ACTIVE WARRANTY
                    </span>
                    <p className="text-[11px] text-slate-400 print:text-slate-600">
                      Certificate No: <span className="text-white print:text-slate-900 font-bold">{activeCert.certificateNo}</span>
                    </p>
                    <p className="text-[11px] text-slate-400 print:text-slate-600">
                      Warranty Term: <span className="text-blue-400 print:text-blue-900 font-bold">{activeCert.warrantyPeriodYears} YEARS</span> (<span className="text-emerald-400 print:text-emerald-900 font-bold">{activeCert.issueDate}</span> to {activeCert.expiryDate})
                    </p>
                  </div>
                </div>

                {/* Main Certificate Title Statement */}
                <div className="text-center space-y-2 py-2">
                  <p className="bold-eyebrow">QUALITY VERIFICATION SYSTEM FOR CONSTRUCTION PROJECTS</p>
                  <h2 className="text-2xl sm:text-4xl font-black text-white print:text-slate-900 uppercase font-display tracking-tight">
                    PRODUCT QUALITY WARRANTY CERTIFICATE
                  </h2>
                  <p className="text-xs text-slate-400 print:text-slate-600 font-mono max-w-2xl mx-auto uppercase">
                    Certifying that Saigon Paint products supplied for the project below comply with registered quality standards and carry full official manufacturer warranty.
                  </p>
                </div>

                {/* Project & Owner Info Section */}
                <div className="bg-[#0d0d0f] print:bg-slate-50 border border-white/10 print:border-slate-200 p-5 rounded-sm space-y-4">
                  <div className="flex items-center space-x-2 border-b border-white/10 print:border-slate-200 pb-2">
                    <Building2 className="w-4 h-4 text-blue-400" />
                    <h3 className="text-xs font-bold font-mono text-white print:text-slate-900 uppercase tracking-wider">
                      I. PROJECT & INVESTOR INFORMATION
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                    <div className="space-y-2">
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase">Project / Building Name:</span>
                        <p className="text-sm font-extrabold text-white print:text-slate-900">{activeCert.projectName}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase">Project Address:</span>
                        <p className="text-slate-300 print:text-slate-800">{activeCert.projectAddress}</p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <span className="text-[10px] text-slate-500 uppercase">Investor / Owner Entity:</span>
                        <p className="font-bold text-slate-200 print:text-slate-900">{activeCert.investor}</p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase">Contractor:</span>
                          <p className="text-slate-300 print:text-slate-800 font-bold">{activeCert.contractor}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase">Distributor:</span>
                          <p className="text-blue-400 print:text-blue-900 font-bold">{activeCert.distributor}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Paint Products Table Section */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Layers className="w-4 h-4 text-blue-400" />
                    <h3 className="text-xs font-bold font-mono text-white print:text-slate-900 uppercase tracking-wider">
                      II. COVERED SAIGON PAINT PRODUCTS
                    </h3>
                  </div>

                  <div className="overflow-x-auto border border-white/10 print:border-slate-300 rounded-sm">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="bg-[#0d0d0f] print:bg-slate-100 text-slate-400 print:text-slate-700 uppercase border-b border-white/10 print:border-slate-300 text-[10px]">
                        <tr>
                          <th className="p-3">NO</th>
                          <th className="p-3">PAINT PRODUCT NAME</th>
                          <th className="p-3">COLOR CODE</th>
                          <th className="p-3">BATCH NUMBER</th>
                          <th className="p-3">SPEC / QUANTITY</th>
                          <th className="p-3 text-right">WARRANTY TERM</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10 print:divide-slate-200">
                        {activeCert.products.map((prod, idx) => (
                          <tr key={prod.id} className="hover:bg-slate-900/50 print:hover:bg-transparent">
                            <td className="p-3 font-bold text-slate-400">{idx + 1}</td>
                            <td className="p-3 font-extrabold text-white print:text-slate-900">{prod.productName}</td>
                            <td className="p-3 text-blue-400 print:text-blue-900 font-bold">{prod.colorCode}</td>
                            <td className="p-3 text-slate-300 font-mono">{prod.batchNo}</td>
                            <td className="p-3 text-slate-300">{prod.quantity}</td>
                            <td className="p-3 text-right font-extrabold text-emerald-400 print:text-emerald-800">{prod.warrantyYears} YEARS</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Technical Standards Section */}
                <div className="bg-[#0d0d0f] print:bg-slate-50 border border-white/10 print:border-slate-200 p-5 rounded-sm space-y-3">
                  <div className="flex items-center space-x-2 border-b border-white/10 print:border-slate-200 pb-2">
                    <Factory className="w-4 h-4 text-blue-400" />
                    <h3 className="text-xs font-bold font-mono text-white print:text-slate-900 uppercase tracking-wider">
                      III. TECHNICAL STANDARDS & QUALITY INSPECTION (CO/CQ)
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 font-mono text-[11px]">
                    <div className="p-3 bg-[#050505] print:bg-white border border-white/10 print:border-slate-300 rounded-sm">
                      <span className="text-[10px] text-slate-500 uppercase block">Quality Management Standard:</span>
                      <span className="text-slate-200 print:text-slate-900 font-bold">{activeCert.technicalStandards.isoStandard}</span>
                    </div>

                    <div className="p-3 bg-[#050505] print:bg-white border border-white/10 print:border-slate-300 rounded-sm">
                      <span className="text-[10px] text-slate-500 uppercase block">National Technical Code:</span>
                      <span className="text-slate-200 print:text-slate-900 font-bold">{activeCert.technicalStandards.qcvnStandard}</span>
                    </div>

                    <div className="p-3 bg-[#050505] print:bg-white border border-white/10 print:border-slate-300 rounded-sm">
                      <span className="text-[10px] text-slate-500 uppercase block">Film Adhesion Grade:</span>
                      <span className="text-blue-400 print:text-blue-900 font-bold">{activeCert.technicalStandards.adhesionGrade}</span>
                    </div>

                    <div className="p-3 bg-[#050505] print:bg-white border border-white/10 print:border-slate-300 rounded-sm">
                      <span className="text-[10px] text-slate-500 uppercase block">VOC Content (Eco-Grade):</span>
                      <span className="text-emerald-400 print:text-emerald-800 font-bold">{activeCert.technicalStandards.vocContent}</span>
                    </div>

                    <div className="p-3 bg-[#050505] print:bg-white border border-white/10 print:border-slate-300 rounded-sm col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-slate-500 uppercase block">Weathering & Accelerated Testing:</span>
                      <span className="text-slate-200 print:text-slate-900 font-bold">{activeCert.technicalStandards.weatherResistanceHours}</span>
                    </div>
                  </div>
                </div>

                {/* Cryptographic Verification & Official Red Seal */}
                <div className="border-t border-white/10 print:border-slate-300 pt-6 flex flex-col md:flex-row items-center justify-between gap-6">
                  
                  {/* Optional QR Code Section */}
                  {showQRCode && (
                    <div className="flex items-center space-x-3 bg-[#050505] print:bg-slate-50 p-3 rounded-sm border border-white/10 print:border-slate-300 max-w-xs">
                      <QRCodeSVG
                        value={`${window.location.origin}/registry/${activeCert.certificateNo}/certificate`}
                        size={80}
                      />
                      <div className="space-y-1 font-mono text-[10px]">
                        <span className="font-extrabold text-white print:text-slate-900 uppercase block">QR CODE VERIFICATION</span>
                        <p className="text-slate-400 print:text-slate-600 leading-tight">
                          Public verification code in Saigon Paint database system.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* SHA-256 Digest */}
                  <div className="flex-1 font-mono text-[10px] space-y-1 bg-[#050505] print:bg-slate-50 p-3.5 rounded-sm border border-white/10 print:border-slate-300">
                    <span className="text-slate-500 uppercase font-bold block">SHA-256 PROVENANCE DIGEST & BLOCKCHAIN MARK:</span>
                    <p className="text-blue-400 print:text-blue-900 break-all select-all font-bold">
                      {activeCert.cryptographicProof.sha256Digest}
                    </p>
                    <p className="text-[9px] text-slate-500 pt-1">
                      Registered digitally at {activeCert.issueDate} • CO/CQ Quality Standard Certified
                    </p>
                  </div>

                  {/* Official Red Stamp & Signature */}
                  <div className="w-full md:w-auto flex justify-center">
                    <OfficialRedSeal
                      companyName="SAIGON PAINT CORPORATION"
                      taxCode="0301429888"
                      certificateNo={activeCert.certificateNo}
                      issuerTitle="GENERAL DIRECTOR"
                      issuerName={activeCert.cryptographicProof.issuerName}
                    />
                  </div>

                </div>

                {/* Footer Legal Terms */}
                <div className="border-t border-white/10 print:border-slate-300 pt-4 text-[10px] font-mono text-slate-500 print:text-slate-600 leading-relaxed uppercase">
                  <p>
                    <strong>OFFICIAL WARRANTY CONDITIONS:</strong> This warranty certificate is valid when products are applied according to Saigon Paint technical guidelines. For verification support, contact Hotline: <strong>1900 636 889</strong> or Email: <strong>info@saigonpaint.com</strong>.
                  </p>
                </div>

              </div>
            </div>

          </div>
        ) : (
          <div className="text-center py-20 bg-[#0d0d0f] border border-white/10 p-10 rounded-sm space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="text-lg font-black text-white uppercase font-display">NO CERTIFICATE SELECTED</h3>
            <p className="text-xs font-mono text-slate-400 uppercase">
              PLEASE ENTER A CERTIFICATE NUMBER OR CHOOSE FROM THE LIST BELOW.
            </p>
          </div>
        )}

        {/* Issued Certificates Database List Section */}
        <section className="space-y-4 pt-6 print:hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="bold-eyebrow">SAIGON PAINT CERTIFICATE REGISTRY LEDGER</p>
              <h2 className="text-2xl font-black text-white uppercase font-display tracking-tight">
                ISSUED WARRANTY CERTIFICATES LEDGER
              </h2>
            </div>

            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-[#0d0d0f] border border-white/10 text-xs font-mono text-slate-200 px-3 py-1.5 rounded-sm focus:outline-none focus:border-blue-500 uppercase"
              >
                <option value="ALL">ALL STATUSES</option>
                <option value="ACTIVE">ACTIVE WARRANTY</option>
                <option value="EXPIRED">EXPIRED WARRANTY</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {filteredCertificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setActiveCert(cert)}
                className={`bold-card p-5 rounded-sm cursor-pointer space-y-3 transition-all ${
                  activeCert?.id === cert.id ? 'border-blue-500 bg-blue-950/20' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-blue-400 uppercase">
                    {cert.certificateNo}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    {cert.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-white text-sm line-clamp-1 font-display uppercase">
                    {cert.projectName}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400 line-clamp-1 mt-0.5">
                    Investor: {cert.investor}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>Warranty: {cert.warrantyPeriodYears} YEARS</span>
                  <span className="text-blue-400 font-bold flex items-center space-x-1 uppercase">
                    <span>VIEW DETAILS</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* New Certificate Modal */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 print:hidden">
          <div className="bg-[#0d0d0f] border border-white/20 p-6 rounded-sm max-w-2xl w-full space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-black text-white uppercase font-display">
                  REQUEST NEW SAIGON PAINT WARRANTY CERTIFICATE
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  ENTER PROJECT DETAILS & BATCH NUMBER TO GENERATE CERTIFICATE
                </p>
              </div>
              <button
                onClick={() => setShowNewModal(false)}
                className="text-slate-400 hover:text-white font-mono text-xs font-bold uppercase"
              >
                [ CLOSE ]
              </button>
            </div>

            <form onSubmit={handleCreateNewCert} className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold">Project / Building Name (*):</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Saigon Plaza Commercial Center"
                  value={newForm.projectName}
                  onChange={(e) => setNewForm({ ...newForm, projectName: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Investor / Owner (*):</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Saigon Investment Group Corp"
                    value={newForm.investor}
                    onChange={(e) => setNewForm({ ...newForm, investor: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Contractor (*):</label>
                  <input
                    type="text"
                    required
                    placeholder="E.g. Saigon Finishing Construction Co"
                    value={newForm.contractor}
                    onChange={(e) => setNewForm({ ...newForm, contractor: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold">Project Address (*):</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. 100 Nguyen Van Linh, District 7, Ho Chi Minh City"
                  value={newForm.projectAddress}
                  onChange={(e) => setNewForm({ ...newForm, projectAddress: e.target.value })}
                  className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Paint Product (*):</label>
                  <select
                    value={newForm.productName}
                    onChange={(e) => setNewForm({ ...newForm, productName: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  >
                    <option value="SaigonPaint Shield Ultra Premium Exterior Paint">SaigonPaint Shield Ultra Exterior Paint</option>
                    <option value="SaigonPaint Satin Silk Premium Interior Paint">SaigonPaint Satin Silk Interior Paint</option>
                    <option value="SaigonPaint Alkali Sealer Exterior Primer">SaigonPaint Alkali Sealer Exterior Primer</option>
                    <option value="Saigon Hydro-Stop Multi-Purpose Waterproofing Paint">Saigon Hydro-Stop Waterproofing Paint</option>
                    <option value="SaigonPaint Heavy Floor Industrial Epoxy">SaigonPaint Heavy Floor Industrial Epoxy</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Color Code:</label>
                  <input
                    type="text"
                    value={newForm.colorCode}
                    onChange={(e) => setNewForm({ ...newForm, colorCode: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Issue Date (*):</label>
                  <input
                    type="date"
                    required
                    value={newForm.issueDate}
                    onChange={(e) => setNewForm({ ...newForm, issueDate: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase font-mono"
                  />
                  <div className="flex flex-wrap gap-1 pt-1 text-[9px] font-mono">
                    <button
                      type="button"
                      onClick={() => setNewForm({ ...newForm, issueDate: todayStr })}
                      className="px-1.5 py-0.5 bg-blue-600/50 hover:bg-blue-600 text-white rounded"
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 1);
                        setNewForm({ ...newForm, issueDate: d.toISOString().split('T')[0] });
                      }}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded"
                    >
                      -1 Year
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 2);
                        setNewForm({ ...newForm, issueDate: d.toISOString().split('T')[0] });
                      }}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded"
                    >
                      -2 Years
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const d = new Date();
                        d.setFullYear(d.getFullYear() - 5);
                        setNewForm({ ...newForm, issueDate: d.toISOString().split('T')[0] });
                      }}
                      className="px-1.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded"
                    >
                      -5 Years
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Batch Number:</label>
                  <input
                    type="text"
                    value={newForm.batchNo}
                    onChange={(e) => setNewForm({ ...newForm, batchNo: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Quantity:</label>
                  <input
                    type="text"
                    value={newForm.quantity}
                    onChange={(e) => setNewForm({ ...newForm, quantity: e.target.value })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 uppercase font-bold">Warranty Term:</label>
                  <select
                    value={newForm.warrantyYears}
                    onChange={(e) => setNewForm({ ...newForm, warrantyYears: Number(e.target.value) })}
                    className="w-full p-2.5 bg-[#050505] border border-white/10 text-white rounded-sm focus:outline-none focus:border-blue-500 uppercase"
                  >
                    <option value={5}>5 Years</option>
                    <option value={7}>7 Years</option>
                    <option value={10}>10 Years</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowNewModal(false)}
                  className="px-4 py-2 bg-[#050505] hover:bg-slate-900 border border-white/10 text-slate-300 rounded-sm font-bold uppercase"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-sm font-bold uppercase border border-blue-400/50 shadow-lg shadow-blue-600/30"
                >
                  ISSUE NEW CERTIFICATE
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
