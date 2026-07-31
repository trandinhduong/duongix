import React, { useState } from 'react';
import { 
  ShieldCheck, 
  MapPin, 
  Calendar, 
  User, 
  Share2, 
  CheckCircle2, 
  ExternalLink, 
  Camera, 
  Palette, 
  Sparkles,
  ArrowLeft,
  Check,
  Copy,
  Download,
  Info,
  Award,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Plus,
  Upload
} from 'lucide-react';
import { SaigonPaintLogo } from '../components/SaigonPaintLogo';
import { QRCodeSVG } from '../components/QRCodeSVG';

interface SaigonPaintGalleryPageProps {
  handle: string;
  galleryId: string;
  onNavigate: (path: string) => void;
}

export const SaigonPaintGalleryPage: React.FC<SaigonPaintGalleryPageProps> = ({
  handle = 'Calo',
  galleryId = 'yk2xtlcl',
  onNavigate
}) => {
  const [activePhoto, setActivePhoto] = useState<number>(0);
  const [copied, setCopied] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newImage, setNewImage] = useState({
    title: '',
    caption: '',
    url: ''
  });

  const defaultImages = [
    {
      url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&q=80&w=1200',
      title: 'Premium Exterior Surface Completion',
      caption: 'Applied 2 coats of SaigonPaint Diamond Shield for optimal dust resistance and UV protection.'
    },
    {
      url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200',
      title: 'On-site Color Scheme Application',
      caption: 'SGL-101 Porcelain White combined with modern SGL-302 Light Gray accent elements.'
    },
    {
      url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=1200',
      title: 'Sanding & Alkali Primer Coating Process',
      caption: 'Applied 1 layer of SaigonPaint Nano Alkali Primer ensuring Grade-1 adhesion performance.'
    },
    {
      url: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=80&w=1200',
      title: 'Panoramic View of Saigon Emerald Tower Construction',
      caption: 'Inspected color uniformity under natural sunlight and verified flawless sheen finish.'
    },
    {
      url: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200',
      title: 'Post-Acceptance Quality Inspection',
      caption: 'Saigon Paint experts measured paint film thickness and adhesion strength before certificate issuance.'
    }
  ];

  const [images, setImages] = useState(defaultImages);

  const galleryData = {
    id: galleryId,
    handle: handle,
    contractorName: handle === 'Calo' ? 'Calo Professional Painting Team' : `@${handle} Painting Services`,
    contractorBadge: 'Saigon Paint Certified Applicator',
    verifiedDate: '2026-07-31',
    projectName: 'Exterior Finishing & Waterproofing Construction - Saigon Emerald Tower',
    projectAddress: '258 Ben Van Don, Ward 2, District 4, Ho Chi Minh City',
    certificateNo: 'SGL-Y76CWD-2026',
    certificateUrl: '/registry/SGL-Y76CWD-2026/certificate',
    warrantyYears: 10,
    paintProductsUsed: [
      {
        name: 'SaigonPaint Diamond Shield Exterior',
        colorCode: 'SGL-101 (Luxury Porcelain White)',
        hex: '#F8F9FA',
        role: '10-Year Exterior Topcoat'
      },
      {
        name: 'SaigonPaint Nano Alkali Sealer',
        colorCode: 'SGL-000 (Alkali Resistant Primer)',
        hex: '#E9ECEF',
        role: 'Specialized Alkali Resistant Primer'
      },
      {
        name: 'SaigonPaint Hydro-Flex 300',
        colorCode: 'SGL-302 (Modern Light Gray)',
        hex: '#ADB5BD',
        role: 'Multi-purpose Elastic Waterproofing'
      }
    ]
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setNewImage(prev => ({
            ...prev,
            url: uploadEvent.target?.result as string
          }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage.url) return;

    const added = {
      url: newImage.url,
      title: newImage.title || 'Hình ảnh thi công bổ sung',
      caption: newImage.caption || 'Hình ảnh kiểm tra thực tế tại công trình Sơn Sài Gòn'
    };

    setImages([...images, added]);
    setActivePhoto(images.length);
    setShowAddModal(false);
    setNewImage({ title: '', caption: '', url: '' });
  };

  return (
    <div className="min-h-screen bg-[#050507] text-slate-100 font-sans pb-20 pt-6 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('/saigonpaint')}
              className="p-2 rounded bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 text-xs font-mono transition-colors flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>SAIGON PAINT WARRANTY HOME</span>
            </button>
            <span className="text-slate-600 font-mono">/</span>
            <span className="text-xs font-mono text-blue-400 font-bold">
              @{handle} / gallery / {galleryId}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-1.5 rounded bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-bold flex items-center space-x-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>ADD PROJECT PHOTO</span>
            </button>

            <button
              onClick={handleCopy}
              className="px-3 py-1.5 rounded bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-mono font-bold flex items-center space-x-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'GALLERY LINK COPIED' : 'SHARE GALLERY'}</span>
            </button>
          </div>
        </div>

        {/* Main Header Banner */}
        <div className="bg-[#0b0c10] border border-white/10 p-6 sm:p-8 rounded-lg shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3">
              <SaigonPaintLogo size="md" showText={true} />

              <div className="pt-2">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono font-bold uppercase mb-2">
                  <Camera className="w-3.5 h-3.5" />
                  <span>ON-SITE CONSTRUCTION PHOTO GALLERY</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight uppercase">
                  {galleryData.projectName}
                </h1>
                <p className="text-sm text-slate-300 font-mono flex items-center mt-1">
                  <MapPin className="w-4 h-4 text-red-500 mr-1.5 flex-shrink-0" />
                  <span>{galleryData.projectAddress}</span>
                </p>
              </div>
            </div>

            {/* Contractor Badge & Link to Certificate */}
            <div className="bg-[#12141c] border border-blue-500/30 p-4 rounded-md space-y-3 min-w-[280px]">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-blue-600/30 border border-blue-400 flex items-center justify-center text-blue-400 font-black">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">@{handle}</h3>
                  <p className="text-[11px] text-blue-400 font-mono flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-400" />
                    {galleryData.contractorBadge}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Linked Certificate:</span>
                  <span className="text-yellow-400 font-bold">{galleryData.certificateNo}</span>
                </div>

                <button
                  onClick={() => onNavigate(galleryData.certificateUrl)}
                  className="w-full py-2 bg-gradient-to-r from-red-600 to-blue-600 hover:from-red-500 hover:to-blue-500 text-white font-mono font-bold text-xs uppercase rounded flex items-center justify-center space-x-1.5 shadow-lg transition-all"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>VIEW AUTHENTIC CERTIFICATE</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Photo Display */}
        <div className="space-y-4">
          <div className="bg-[#0a0a0d] border border-white/10 rounded-lg overflow-hidden shadow-2xl relative group cursor-pointer" onClick={() => setIsLightboxOpen(true)}>
            <div className="relative aspect-[16/9] w-full bg-slate-900 overflow-hidden">
              <img
                src={images[activePhoto]?.url}
                alt={images[activePhoto]?.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>

              {/* Certificate Verification Overlay Badge */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-emerald-500/50 px-3 py-1.5 rounded text-xs font-mono text-emerald-400 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-bold uppercase">SAIGON PAINT - {galleryData.warrantyYears}-YEAR WARRANTY</span>
              </div>

              <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded text-xs font-mono text-white flex items-center space-x-2 group-hover:bg-blue-600 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>EXPAND PHOTO</span>
              </div>

              {/* Photo Title & Caption */}
              <div className="absolute bottom-4 left-4 right-4 text-white p-4 bg-black/70 backdrop-blur-md border border-white/10 rounded-md">
                <span className="text-[10px] font-mono text-red-400 font-bold uppercase tracking-wider block">
                  PHOTO {activePhoto + 1} / {images.length}
                </span>
                <h2 className="text-lg font-extrabold font-display uppercase mt-0.5">
                  {images[activePhoto]?.title}
                </h2>
                <p className="text-xs text-slate-300 font-sans mt-1">
                  {images[activePhoto]?.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Thumbnails Navigation */}
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-3">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhoto(idx)}
                className={`relative aspect-[16/10] rounded overflow-hidden border-2 transition-all ${
                  activePhoto === idx ? 'border-red-500 ring-2 ring-red-500/50 scale-[1.02]' : 'border-white/10 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={img.url} alt={img.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Color Specification & Paint Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#0b0c10] border border-white/10 p-6 rounded-lg space-y-4">
            <div className="flex items-center space-x-2 text-red-500 font-mono font-bold text-sm uppercase">
              <Palette className="w-4 h-4" />
              <span>PROJECT PRODUCTS & COLOR SPECIFICATIONS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {galleryData.paintProductsUsed.map((prod, idx) => (
                <div key={idx} className="bg-[#12141c] border border-white/10 p-4 rounded space-y-3">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-8 h-8 rounded-full border border-white/30 shadow"
                      style={{ backgroundColor: prod.hex }}
                    ></div>
                    <div>
                      <p className="text-xs font-bold text-white font-mono">{prod.colorCode}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{prod.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 font-display font-bold border-t border-white/10 pt-2">
                    {prod.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate Fast Verification Box */}
          <div className="bg-[#0d0e14] border border-blue-500/30 p-6 rounded-lg space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-blue-400 font-mono font-bold text-xs uppercase">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>CERTIFICATE VERIFICATION</span>
              </div>
              <p className="text-sm font-extrabold text-white font-mono uppercase">
                Query Code: {galleryData.certificateNo}
              </p>
              <p className="text-xs text-slate-400 font-mono">
                Project holds an official 10-year digital warranty certificate issued by Saigon Paint Corporation.
              </p>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <div className="p-2 bg-white rounded">
                <QRCodeSVG value={`https://certificate.saigonpaint.com/registry/${galleryData.certificateNo}/certificate`} size={64} />
              </div>
              <button
                onClick={() => onNavigate(galleryData.certificateUrl)}
                className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs uppercase rounded text-center transition-all shadow-md shadow-blue-600/30"
              >
                OPEN CERTIFICATE PAGE / PRINT
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex flex-col items-center justify-between p-4 sm:p-8">
          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between text-white border-b border-white/10 pb-4">
            <div className="flex items-center space-x-3">
              <SaigonPaintLogo size="sm" showText={false} />
              <div>
                <p className="text-xs font-bold font-mono text-red-500 uppercase">SAIGON PAINT PHOTO VIEWER</p>
                <p className="text-sm font-extrabold font-display uppercase">{images[activePhoto]?.title}</p>
              </div>
            </div>

            <button
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 rounded-full bg-white/10 hover:bg-red-600 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Image Container with Prev/Next Controls */}
          <div className="relative flex-1 w-full max-w-5xl flex items-center justify-center py-6">
            <button
              onClick={() => setActivePhoto((activePhoto - 1 + images.length) % images.length)}
              className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-black/60 hover:bg-blue-600 text-white border border-white/20 transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={images[activePhoto]?.url}
              alt={images[activePhoto]?.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl border border-white/10"
            />

            <button
              onClick={() => setActivePhoto((activePhoto + 1) % images.length)}
              className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-black/60 hover:bg-blue-600 text-white border border-white/20 transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Bottom Caption & Controls */}
          <div className="w-full max-w-4xl text-center space-y-2 bg-[#0b0c10] border border-white/10 p-4 rounded-lg">
            <p className="text-xs font-mono text-slate-400">
              Photo {activePhoto + 1} / {images.length} • {images[activePhoto]?.caption}
            </p>
            <div className="flex justify-center space-x-3 pt-1">
              <a
                href={images[activePhoto]?.url}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white text-xs font-mono rounded flex items-center space-x-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Full Original Photo</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ADD PHOTO MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f111a] border border-white/20 p-6 rounded-lg max-w-lg w-full space-y-4 shadow-2xl font-mono">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="text-sm font-extrabold text-white uppercase flex items-center space-x-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>UPLOAD PROJECT CONSTRUCTION PHOTO</span>
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddImage} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold block">Upload photo from device:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="w-full p-2 bg-[#050505] border border-white/10 text-slate-300 rounded text-xs"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold block">Or paste Photo URL:</label>
                <input
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={newImage.url}
                  onChange={(e) => setNewImage({ ...newImage, url: e.target.value })}
                  className="w-full p-2 bg-[#050505] border border-white/10 text-white rounded focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold block">Photo Title (*):</label>
                <input
                  type="text"
                  placeholder="e.g. Exterior facade after 2nd coat"
                  value={newImage.title}
                  onChange={(e) => setNewImage({ ...newImage, title: e.target.value })}
                  className="w-full p-2 bg-[#050505] border border-white/10 text-white rounded focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 uppercase font-bold block">Construction Details / Notes:</label>
                <textarea
                  rows={2}
                  placeholder="Notes regarding application process or color code..."
                  value={newImage.caption}
                  onChange={(e) => setNewImage({ ...newImage, caption: e.target.value })}
                  className="w-full p-2 bg-[#050505] border border-white/10 text-white rounded focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded font-bold uppercase hover:bg-slate-700"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={!newImage.url}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded font-bold uppercase"
                >
                  CONFIRM ADD
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

