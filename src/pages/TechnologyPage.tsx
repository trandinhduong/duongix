import React from 'react';
import { Cpu, Lock, FileCheck2, Globe, ShieldCheck, ArrowRight, CheckCircle2, Code, Terminal, Sparkles } from 'lucide-react';

interface TechnologyPageProps {
  onNavigate: (path: string) => void;
}

export const TechnologyPage: React.FC<TechnologyPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
          <Cpu className="w-3.5 h-3.5 text-indigo-400" />
          <span>Kiến Trúc Kỹ Thuật (Architecture Specification)</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          5 Lớp Chứng Minh Quyền Sở Hữu Tác Phẩm Số
        </h1>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          SIGIL Registry kết hợp mật mã học, thuật toán nhận diện hình ảnh cảm nhận và tiêu chuẩn siêu dữ liệu quốc tế để tạo ra một hồ sơ bản quyền có khả năng tự minh chứng.
        </p>
      </div>

      {/* Layer 1: SHA-256 */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Layer 01</span>
            <span>•</span>
            <span>Cryptographic Hash</span>
          </div>
          <h2 className="text-2xl font-bold text-white">01. Mã Băm SHA-256 Digest (Tệp Gốc)</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Ngay khi tệp được tải lên, hệ thống chạy thuật toán mã hóa SHA-256 trên toàn bộ mảng byte của tệp gốc. Bất kỳ sự thay đổi dù chỉ 1 bit duy nhất cũng tạo ra một chuỗi băm hoàn toàn khác.
          </p>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-xs text-indigo-300 break-all">
            e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
          </div>
        </div>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          <p className="text-slate-400 font-bold">Lợi ích chính:</p>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Khẳng định tính nguyên vẹn tuyệt đối của tệp ảnh/tài liệu gốc.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Dùng làm bằng chứng đối chiếu đối với dữ liệu lưu giữ riêng tư.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Layer 2: Perceptual Hash */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-purple-400 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Layer 02</span>
            <span>•</span>
            <span>Perceptual Fingerprint</span>
          </div>
          <h2 className="text-2xl font-bold text-white">02. Dấu Vân Tay Cảm Nhận (dHash / pHash)</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Nếu tệp ảnh bị nén JPEG, thay đổi kích thước hay chuyển định dạng WebP, mã SHA-256 sẽ thay đổi. Tuy nhiên, Perceptual Hash lấy mẫu độ sáng và ma trận thị giác của ảnh để nhận diện hai bức ảnh giống nhau về mặt thị giác.
          </p>
          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">dHash (Difference Hash):</span>
              <span className="text-purple-300">d8c2e1f409b3a762</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
              <span className="text-slate-500 block text-[10px]">pHash (Frequency Hash):</span>
              <span className="text-purple-300">p90b4a12e3c87f91</span>
            </div>
          </div>
        </div>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          <p className="text-slate-400 font-bold">Ứng dụng phát hiện vi phạm:</p>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Phát hiện ảnh vi phạm dù bị thay đổi độ phân giải hay xoay nhẹ.</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Hỗ trợ công cụ quét tìm kiếm hình ảnh tương đồng trên Internet.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Layer 3: IPTC & XMP */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-rose-400 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Layer 03</span>
            <span>•</span>
            <span>Metadata Standards</span>
          </div>
          <h2 className="text-2xl font-bold text-white">03. Thẻ Siêu Dữ Liệu IPTC & XMP Nhúng Trong File</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Hệ thống đóng gói thẻ IPTC Core (Creator, Credit, Copyright Notice) và XMP Rights Statement trực tiếp vào bản xem trước.
          </p>
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-xs text-rose-300">
            xmpRights:WebStatement = "https://sigil-registry.com/registry/SGL-8RHXK4-2026"
          </div>
        </div>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-3 font-mono text-xs">
          <p className="text-slate-400 font-bold">Chuẩn quốc tế hỗ trợ:</p>
          <ul className="space-y-2 text-slate-300">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
              <span>Google Images Badge: Tự động hiển thị huy hiệu "Licensable" khi quét thấy XMP WebStatement.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Layer 4: Schema.org JSON-LD */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Layer 04</span>
            <span>•</span>
            <span>Machine-Readable Schema</span>
          </div>
          <h2 className="text-2xl font-bold text-white">04. Xuất Dữ Liệu Cấu Trúc Schema.org JSON-LD</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Mỗi trang xác minh công khai tự động phát hành đoạn mã JSON-LD tiêu chuẩn giúp các máy chủ tìm kiếm và robot AI đọc được thông tin quyền tác giả chính xác.
          </p>
        </div>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-[11px] text-slate-300 space-y-1">
          <p className="text-emerald-400">"@type": "ImageObject"</p>
          <p>"copyrightHolder": "Nguyễn Văn An"</p>
          <p>"identifier": "SGL-8RHXK4-2026"</p>
          <p>"acquireLicensePage": "https://sigil-registry.com/..."</p>
        </div>
      </section>

      {/* Layer 5: Immutable Provenance Ledger */}
      <section className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center space-x-2 text-amber-400 font-mono text-xs font-bold uppercase tracking-wider">
            <span>Layer 05</span>
            <span>•</span>
            <span>Immutable Ledger</span>
          </div>
          <h2 className="text-2xl font-bold text-white">05. Chuỗi Nhật Ký Lịch Sử Provenance Ledger</h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Mọi hành động khởi tạo, cập nhật giấy phép hay phát hành báo cáo đều tạo ra một block chứa `previous_hash` liên kết chặt chẽ thành chuỗi dữ liệu chống sửa đổi.
          </p>
        </div>
        <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 font-mono text-xs text-amber-300">
          entry_hash = SHA256(previous_hash + payload_hash + event_type + timestamp)
        </div>
      </section>

      {/* CTA */}
      <div className="text-center pt-8">
        <button
          onClick={() => onNavigate('/dashboard/works/new')}
          className="px-8 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/30 transition-all inline-flex items-center space-x-2"
        >
          <ShieldCheck className="w-5 h-5" />
          <span>Bắt Đầu Đăng Ký Tác Phẩm Của Bạn</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
