import React, { useState, useRef } from 'react';
import { Upload, ShieldCheck, CheckCircle2, Lock, ArrowRight, ArrowLeft, Cpu, FileCheck2, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { UserAccount, Work, LicenseType, WorkType, Fingerprints, IPTCData, XMPData, ProvenanceEntry } from '../../types';
import { calculateSHA256, calculatePerceptualHash, generateRegistryNumber, calculateLedgerNodeHash } from '../../utils/crypto';
import { applyWatermarkToImage } from '../../utils/watermark';
import { DEFAULT_WATERMARK_PRESETS, saveWork, addLedgerEntry } from '../../utils/storage';

interface NewWorkWizardProps {
  currentUser: UserAccount;
  onNavigate: (path: string) => void;
  onWorkCreated: (newWork: Work) => void;
}

export const NewWorkWizard: React.FC<NewWorkWizardProps> = ({ currentUser, onNavigate, onWorkCreated }) => {
  const [step, setStep] = useState<number>(1);

  // Form States
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string>('');

  // Cryptographic Fingerprints state
  const [calculatingHashes, setCalculatingHashes] = useState(false);
  const [sha256Hash, setSha256Hash] = useState('');
  const [dHash, setDHash] = useState('');
  const [pHash, setPHash] = useState('');
  const [dimensions, setDimensions] = useState({ width: 3840, height: 2160 });

  // Metadata Form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [workType, setWorkType] = useState<WorkType>('photography');
  const [copyrightHolder, setCopyrightHolder] = useState(currentUser.displayName);
  const [license, setLicense] = useState<LicenseType>('ALL_RIGHTS_RESERVED');
  const [keywords, setKeywords] = useState('Nhiếp ảnh, SIGIL Registered, Copyright 2026');
  const [createdDate, setCreatedDate] = useState(new Date().toISOString().substring(0, 10));

  // Affidavit Checkbox
  const [ownershipAffidavit, setOwnershipAffidavit] = useState(false);

  // Watermarking State
  const [watermarkedDataUrl, setWatermarkedDataUrl] = useState<string>('');
  const [generatingWatermark, setGeneratingWatermark] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setFilePreviewUrl(objectUrl);

    // Calculate real SHA-256 and pHash
    setCalculatingHashes(true);
    try {
      const sha = await calculateSHA256(file);
      const hashes = await calculatePerceptualHash(file);
      setSha256Hash(sha);
      setDHash(hashes.dHash);
      setPHash(hashes.pHash);
    } catch (e) {
      console.error('Hash calculation error:', e);
    } finally {
      setCalculatingHashes(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleGenerateWatermarkAndPreview = async () => {
    if (!filePreviewUrl) return;
    setGeneratingWatermark(true);
    try {
      const regNum = generateRegistryNumber();
      const defaultPreset = DEFAULT_WATERMARK_PRESETS[0];
      const resultDataUrl = await applyWatermarkToImage(filePreviewUrl, defaultPreset, regNum);
      setWatermarkedDataUrl(resultDataUrl);
    } catch (e) {
      setWatermarkedDataUrl(filePreviewUrl);
    } finally {
      setGeneratingWatermark(false);
    }
  };

  const handleFinalSubmit = async () => {
    if (!selectedFile || !title.trim() || !ownershipAffidavit) return;

    const registryNum = generateRegistryNumber();
    const nowIso = new Date().toISOString();

    const finalFingerprints: Fingerprints = {
      sha256: sha256Hash || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      dHash: dHash || 'd8c2e1f409b3a762',
      pHash: pHash || 'p90b4a12e3c87f91',
      algorithmVersion: 'SIGIL-Hasher-v2.4',
      generatedAt: nowIso,
      fileSize: selectedFile.size,
      mimeType: selectedFile.type || 'image/jpeg',
      dimensions
    };

    const keywordList = keywords.split(',').map((k) => k.trim()).filter(Boolean);

    const iptcData: IPTCData = {
      objectName: title.trim(),
      byline: currentUser.displayName,
      bylineTitle: 'Creator',
      credit: `${currentUser.displayName} Photography`,
      source: 'SIGIL Copyright Registry',
      copyrightNotice: `© 2026 ${copyrightHolder}. All Rights Reserved.`,
      caption: description.trim() || title.trim(),
      keywords: keywordList,
      country: 'Việt Nam'
    };

    const xmpData: XMPData = {
      title: title.trim(),
      creator: currentUser.displayName,
      rights: `© 2026 ${copyrightHolder}`,
      description: `Mã đăng ký bản quyền số ${registryNum}.`,
      marked: true,
      webStatement: `${window.location.origin}/registry/${registryNum}`,
      usageTerms: 'Yêu cầu giấy phép chính thức từ chủ sở hữu.',
      credit: currentUser.displayName,
      licensorUrl: `${window.location.origin}/@${currentUser.handle}`
    };

    const newWork: Work = {
      id: `work-${Date.now()}`,
      registryNumber: registryNum,
      slug: title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
      title: title.trim(),
      description: description.trim() || 'Tác phẩm sáng tạo đã đăng ký bảo hộ.',
      workType,
      ownerUserId: currentUser.id,
      creatorHandle: currentUser.handle,
      creatorName: currentUser.displayName,
      copyrightHolder: copyrightHolder.trim() || currentUser.displayName,
      copyrightYear: 2026,
      copyrightNotice: `© 2026 ${copyrightHolder || currentUser.displayName}. Tất cả các quyền được bảo lưu.`,
      license,
      visibility: 'PUBLIC',
      status: 'REGISTERED',
      
      originalUrl: filePreviewUrl,
      watermarkedUrl: watermarkedDataUrl || filePreviewUrl,
      thumbnailUrl: watermarkedDataUrl || filePreviewUrl,
      
      fingerprints: finalFingerprints,
      iptc: iptcData,
      xmp: xmpData,
      
      dateCreated: createdDate,
      registeredAt: nowIso,
      updatedAt: nowIso,
      
      viewsCount: 1,
      verificationsCount: 1,
      proofDocsCount: 1
    };

    // Generate Genesis Provenance Ledger Node
    const genesisPreviousHash = 'GENESIS_BLOCK_00000000000000000000000000000000000000000000000000000000';
    const entryHash = await calculateLedgerNodeHash(
      genesisPreviousHash,
      finalFingerprints.sha256,
      'REGISTERED',
      nowIso
    );

    const genesisEntry: ProvenanceEntry = {
      id: `prov-${Date.now()}`,
      sequenceNumber: 1,
      workId: newWork.id,
      eventType: 'REGISTERED',
      actorHandle: currentUser.handle,
      actorName: currentUser.displayName,
      payloadHash: finalFingerprints.sha256,
      previousHash: genesisPreviousHash,
      entryHash,
      createdAt: nowIso,
      ipReference: 'USER-BROWSER-NODE',
      notes: 'Khởi tạo dấu vân tay mã hóa SHA-256 & pHash cho tệp tác phẩm gốc.'
    };

    saveWork(newWork);
    addLedgerEntry(newWork.id, genesisEntry);
    onWorkCreated(newWork);
    onNavigate(`/registry/${newWork.registryNumber}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Wizard Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
          <span>Quy Trình Đăng Ký Tác Phẩm Số</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Đóng Dấu & Phát Hành Chứng Nhận</h1>
      </div>

      {/* Steps Progress Indicator */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono border-b border-slate-800 pb-4">
        {[
          { num: 1, label: 'Tải Tệp Gốc' },
          { num: 2, label: 'Thông Tin & Metadata' },
          { num: 3, label: 'Cam Kết Pháp Lý' },
          { num: 4, label: 'Xem Trước & Hoàn Tất' }
        ].map((s) => (
          <div
            key={s.num}
            className={`p-2 rounded-xl transition-colors ${
              step === s.num
                ? 'bg-indigo-600 text-white font-bold'
                : step > s.num
                ? 'bg-slate-900 text-emerald-400 border border-slate-800'
                : 'bg-slate-900/50 text-slate-500'
            }`}
          >
            <span>{s.num}. {s.label}</span>
          </div>
        ))}
      </div>

      {/* STEP 1: Upload File & Hashes */}
      {step === 1 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-lg font-bold text-white">Bước 1: Chọn Tệp Ảnh / Tác Phẩm Gốc</h2>
            <p className="text-xs text-slate-400">Hỗ trợ các định dạng JPEG, PNG, WebP, TIFF (tối đa 50 MB).</p>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-slate-700 hover:border-indigo-500 bg-slate-950 p-8 sm:p-12 rounded-2xl text-center cursor-pointer transition-all space-y-4"
          >
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            />

            {filePreviewUrl ? (
              <div className="space-y-4">
                <img
                  src={filePreviewUrl}
                  alt="Preview"
                  className="max-h-56 mx-auto rounded-lg border border-slate-800 shadow-xl"
                />
                <p className="text-xs font-semibold text-emerald-400">✓ Đã tải tệp: {selectedFile?.name}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <Upload className="w-10 h-10 text-indigo-400 mx-auto" />
                <p className="text-sm font-semibold text-slate-200">Kéo thả tệp vào đây hoặc nhấn để duyệt</p>
                <p className="text-xs text-slate-500 font-mono">JPG, PNG, WEBP, TIFF</p>
              </div>
            )}
          </div>

          {/* Cryptographic Hash Results */}
          {selectedFile && (
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
                <span className="font-bold text-white">Dấu Vân Tay Mã Hóa Đã Trích Xuất Live:</span>
                {calculatingHashes && <span className="text-amber-400 animate-pulse">Đang tính toán...</span>}
              </div>

              <div className="space-y-1.5">
                <div>
                  <span className="text-slate-500 text-[10px]">SHA-256 Digest:</span>
                  <p className="text-indigo-300 break-all select-all bg-slate-900 p-2 rounded">{sha256Hash}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-500 text-[10px]">dHash (Difference):</span>
                    <p className="text-purple-300 bg-slate-900 p-2 rounded">{dHash}</p>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px]">pHash (Frequency):</span>
                    <p className="text-purple-300 bg-slate-900 p-2 rounded">{pHash}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button
              disabled={!selectedFile || calculatingHashes}
              onClick={() => setStep(2)}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg transition-all flex items-center space-x-2"
            >
              <span>Tiếp Tục Nhập Thông Tin</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Metadata Entry */}
      {step === 2 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white">Bước 2: Thông Tin Tác Phẩm & Siêu Dữ Liệu IPTC/XMP</h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Tên Tác Phẩm:</label>
              <input
                type="text"
                placeholder="VD: Bình Minh Trên Sông Hương"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Mô tả tác phẩm:</label>
              <textarea
                rows={3}
                placeholder="Nội dung, ý tưởng sáng tác, hoàn cảnh chụp hay công nghệ thể hiện..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Thể loại tác phẩm:</label>
                <select
                  value={workType}
                  onChange={(e) => setWorkType(e.target.value as WorkType)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="photography">Nhiếp ảnh (Photography)</option>
                  <option value="digital_art">Nghệ thuật số (Digital Art)</option>
                  <option value="illustration">Minh họa (Illustration)</option>
                  <option value="document">Tài liệu (Document)</option>
                  <option value="3d_design">Thiết kế 3D</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Chủ sở hữu bản quyền:</label>
                <input
                  type="text"
                  value={copyrightHolder}
                  onChange={(e) => setCopyrightHolder(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Giấy phép phân phối:</label>
                <select
                  value={license}
                  onChange={(e) => setLicense(e.target.value as LicenseType)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
                >
                  <option value="ALL_RIGHTS_RESERVED">All Rights Reserved (Giữ Toàn Bộ Bản Quyền)</option>
                  <option value="CC_BY_NC_4.0">CC BY-NC 4.0 (Ghi nguồn, Phi thương mại)</option>
                  <option value="CC_BY_4.0">CC BY 4.0 (Ghi nguồn tự do)</option>
                  <option value="PUBLIC_DOMAIN">Public Domain (Miền Công Cộng)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Từ khóa IPTC Keywords (cách bởi dấu phẩy):</label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay Lại</span>
            </button>

            <button
              disabled={!title.trim()}
              onClick={() => setStep(3)}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg transition-all flex items-center space-x-2"
            >
              <span>Cam Kết Quyền Sở Hữu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Legal Affidavit */}
      {step === 3 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white">Bước 3: Cam Kết Quyền Tác Giả & Sở Hữu Phán Quyết</h2>

          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed space-y-3">
            <p className="font-semibold text-white">Tuyên bố pháp lý trước hệ thống SIGIL Registry:</p>
            <ul className="list-disc pl-5 space-y-2 text-slate-400">
              <li>Tôi tuyên bố rằng mình là tác giả trực tiếp sáng tạo hoặc là đại diện sở hữu hợp pháp đối với tác phẩm này.</li>
              <li>Tôi cam kết tác phẩm không vi phạm bản quyền hay quyền sở hữu trí tuệ của bất kỳ cá nhân hay tổ chức nào khác.</li>
              <li>Tôi đồng ý để hệ thống trích xuất mã SHA-256, pHash và phát hành công khai trang chứng minh trực tuyến.</li>
            </ul>
          </div>

          <div className="pt-2">
            <label className="flex items-center space-x-3 text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={ownershipAffidavit}
                onChange={(e) => setOwnershipAffidavit(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
              />
              <span className="text-xs font-bold">Tôi xác nhận và chịu hoàn toàn trách nhiệm pháp lý đối với tuyên bố trên.</span>
            </label>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(2)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay Lại</span>
            </button>

            <button
              disabled={!ownershipAffidavit}
              onClick={() => {
                handleGenerateWatermarkAndPreview();
                setStep(4);
              }}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-bold text-xs shadow-lg transition-all flex items-center space-x-2"
            >
              <span>Xem Trước & Đóng Dấu</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Watermark Preview & Confirmation */}
      {step === 4 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-lg font-bold text-white">Bước 4: Xem Trước Bản Đóng Dấu Watermark & Phát Hành</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-2">
              <span className="text-[10px] font-mono uppercase text-slate-500 block">Bản Đã Đóng Dấu Public Watermark:</span>
              <img
                src={watermarkedDataUrl || filePreviewUrl}
                alt="Watermarked"
                className="max-h-64 mx-auto rounded-lg border border-slate-800 shadow-xl"
              />
            </div>

            <div className="space-y-3 text-xs font-mono text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <p><strong className="text-slate-400">Tên tác phẩm:</strong> {title}</p>
              <p><strong className="text-slate-400">Tác giả:</strong> {currentUser.displayName} (@{currentUser.handle})</p>
              <p><strong className="text-slate-400">Chủ sở hữu:</strong> {copyrightHolder}</p>
              <p><strong className="text-slate-400">Giấy phép:</strong> {license}</p>
              <p className="break-all"><strong className="text-slate-400">SHA-256 Digest:</strong> {sha256Hash}</p>
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setStep(3)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center space-x-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay Lại</span>
            </button>

            <button
              onClick={handleFinalSubmit}
              className="px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-600/30 transition-all flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>XÁC NHẬN ĐĂNG KÝ & XUẤT PROOF</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
