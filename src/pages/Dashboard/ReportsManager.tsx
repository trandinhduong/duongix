import React, { useState } from 'react';
import { AlertTriangle, FileText, Copy, Check, Download, ShieldCheck, ExternalLink } from 'lucide-react';
import { Work, CopyrightReport } from '../../types';
import { getStoredReports, saveReport } from '../../utils/storage';

interface ReportsManagerProps {
  works: Work[];
  initialRegistryNum?: string;
}

export const ReportsManager: React.FC<ReportsManagerProps> = ({ works, initialRegistryNum = '' }) => {
  const [reports, setReports] = useState<CopyrightReport[]>(getStoredReports());
  
  const [selectedRegistryNumber, setSelectedRegistryNumber] = useState(
    initialRegistryNum || (works[0]?.registryNumber || '')
  );
  const [platform, setPlatform] = useState<CopyrightReport['targetPlatform']>('Facebook');
  const [infringingUrl, setInfringingUrl] = useState('');
  const [infringerUsername, setInfringerUsername] = useState('');
  const [description, setDescription] = useState('');

  const [generatedNotice, setGeneratedNotice] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedWork = works.find(w => w.registryNumber === selectedRegistryNumber) || works[0];

  const handleGenerateNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedWork || !infringingUrl.trim()) return;

    const noticeText = `
KÍNH GỬI BỘ PHẬN XỬ LÝ VI PHẠM BẢN QUYỀN (DMCA / COPYRIGHT INTELLECTUAL PROPERTY DESK - ${platform.toUpperCase()})

Tôi tên là: ${selectedWork.copyrightHolder}
Tác giả / Chủ sở hữu bản quyền chính thức đối với tác phẩm: "${selectedWork.title}"

BẰNG CHỨNG QUYỀN SỞ HƯỦU TÁC PHẨM SỐ (SIGIL REGISTRY PROOF):
- Mã Số Đăng Ký (Registry Number): ${selectedWork.registryNumber}
- Mã Băm Mã Hóa SHA-256 Digest: ${selectedWork.fingerprints.sha256}
- Perceptual Hash (dHash): ${selectedWork.fingerprints.dHash}
- Ngày Đăng Ký Bản Quyền Số: ${new Date(selectedWork.registeredAt).toLocaleDateString('vi-VN')}
- Trang Xác Minh Công Khai: ${window.location.origin}/registry/${selectedWork.registryNumber}
- Giấy Chứng Nhận Điện Tử: ${window.location.origin}/registry/${selectedWork.registryNumber}/certificate

THÔNG TIN NỘI DUNG VI PHẠM:
- Nền Tảng Vi Phạm: ${platform}
- Đường Dẫn Nội Dung Vi Phạm (Infringing URL): ${infringingUrl.trim()}
${infringerUsername ? `- Tài Khoản Vi Phạm: ${infringerUsername.trim()}\n` : ''}
- Mô Tả Vi Phạm: ${description.trim() || 'Sử dụng tác phẩm nhiếp ảnh/nghệ thuật thuộc quyền sở hữu của tôi mà không có sự đồng ý hoặc cấp phép bằng văn bản.'}

CAM KẾT PHÁP LÝ:
Tôi xin cam đoan dưới hình phạt vi phạm bản quyền rằng các thông tin trong thông báo này là hoàn toàn đúng sự thật và tôi là chủ sở hữu hoặc người đại diện được ủy quyền hợp pháp. Yêu cầu quý nền tảng lập tức gỡ bỏ nội dung vi phạm trên.

Ngày thông báo: ${new Date().toLocaleDateString('vi-VN')}
Chữ ký điện tử: ${selectedWork.copyrightHolder} (Verified via SIGIL Registry Node)
    `.trim();

    setGeneratedNotice(noticeText);

    const newReport: CopyrightReport = {
      id: `report-${Date.now()}`,
      workId: selectedWork.id,
      registryNumber: selectedWork.registryNumber,
      targetPlatform: platform,
      infringingUrl: infringingUrl.trim(),
      infringerUsername: infringerUsername.trim(),
      detectedDate: new Date().toISOString().substring(0, 10),
      description: description.trim(),
      status: 'GENERATED',
      generatedNoticeText: noticeText,
      createdAt: new Date().toISOString()
    };

    const updated = saveReport(newReport);
    setReports(updated);
  };

  const handleCopyNotice = () => {
    navigator.clipboard.writeText(generatedNotice);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="border-b border-slate-800 pb-4">
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <AlertTriangle className="w-6 h-6 text-rose-400" />
          <span>Tạo Hồ Sơ Báo Cáo Vi Phạm Bản Quyền (DMCA Claim)</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Hệ thống tự động trích xuất mã SHA-256, link chứng nhận và thông tin tác quyền đóng gói thành đơn khiếu nại chuẩn cho Facebook, Instagram, Google.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form Inputs */}
        <form onSubmit={handleGenerateNotice} className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1">Chọn tác phẩm bị vi phạm:</label>
            <select
              value={selectedRegistryNumber}
              onChange={(e) => setSelectedRegistryNumber(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
            >
              {works.map((w) => (
                <option key={w.id} value={w.registryNumber}>
                  {w.title} ({w.registryNumber})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Nền tảng vi phạm:</label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value as any)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="Facebook">Facebook</option>
              <option value="Instagram">Instagram</option>
              <option value="Google Search">Google Search Images</option>
              <option value="Pinterest">Pinterest</option>
              <option value="X/Twitter">X / Twitter</option>
              <option value="Website Direct">Trang web trực tiếp</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">URL trang / bài viết vi phạm:</label>
            <input
              type="url"
              placeholder="https://facebook.com/infringer/posts/123456"
              value={infringingUrl}
              onChange={(e) => setInfringingUrl(e.target.value)}
              required
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Tên tài khoản vi phạm (nếu có):</label>
            <input
              type="text"
              placeholder="VD: @bad_actor_user"
              value={infringerUsername}
              onChange={(e) => setInfringerUsername(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1">Chi tiết vi phạm bổ sung:</label>
            <textarea
              rows={3}
              placeholder="Mô tả hành vi sao chép, cắt logo hay đăng lại mà không xin phép..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 transition-all flex items-center justify-center space-x-1.5"
          >
            <FileText className="w-4 h-4" />
            <span>Tạo Văn Bản Đơn Báo Cáo</span>
          </button>
        </form>

        {/* Output Text & Notice */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-white text-xs font-mono">
                Văn Bản Đơn Khiếu Nại Bản Quyền Tự Động (DMCA Notice)
              </span>
              {generatedNotice && (
                <button
                  onClick={handleCopyNotice}
                  className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono flex items-center space-x-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Đã Sao Chép' : 'Sao Chép Đơn'}</span>
                </button>
              )}
            </div>

            {generatedNotice ? (
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 whitespace-pre-wrap leading-relaxed max-h-[420px] overflow-y-auto">
                {generatedNotice}
              </div>
            ) : (
              <div className="py-16 text-center text-slate-500 text-xs bg-slate-950/50 rounded-xl border border-dashed border-slate-800">
                Nhập thông tin liên kết vi phạm ở bên trái để tạo đơn khiếu nại kèm chứng nhận SHA-256 tự động.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
