import React from 'react';
import { ShieldCheck, BookOpen, Cpu, FileCheck2, ArrowRight } from 'lucide-react';

interface ManifestoPageProps {
  onNavigate: (path: string) => void;
}

export const ManifestoPage: React.FC<ManifestoPageProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono">
          <BookOpen className="w-3.5 h-3.5 text-indigo-400" />
          <span>Tuyên Ngôn Sáng Tạo (Digital Manifesto)</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Bản Quyền Có Thể Được Máy Đọc <br />
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            (Machine-Readable Ownership)
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Tại sao chúng tôi xây dựng SIGIL Registry và triết lý bảo vệ quyền tác giả trong kỷ nguyên AI tự động thu thập dữ liệu.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 text-sm text-slate-300 leading-relaxed font-sans">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span>1. Khủng hoảng vô danh hóa trên Internet</span>
          </h2>
          <p>
            Mỗi ngày có hàng triệu tác phẩm nhiếp ảnh, tranh số và thiết kế bị sao chép trái phép. Khi một hình ảnh được đăng tải lên không gian mạng, các máy chủ tự động tối ưu hóa thường vô tình hoặc cố ý **xoá sạch siêu dữ liệu tác giả (EXIF/IPTC)**. Điều này biến tác phẩm nghệ thuật thành dữ liệu "vô chủ" và bị đưa vào các mô hình huấn luyện AI mà không có sự cho phép hay ghi nhận tác quyền.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
            <span>2. Nguyên tắc Máy Đọc (Machine-Readable Principles)</span>
          </h2>
          <p>
            Văn bản bản quyền truyền thống chỉ được thiết kế cho con người đọc. SIGIL Registry tiên phong mô hình **Bản Quyền Cho Máy Đọc**:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-xs font-mono text-slate-300">
            <li><strong>SHA-256 Code:</strong> Bằng chứng toán học không thể bác bỏ về tính nguyên gốc của tệp.</li>
            <li><strong>pHash Vector:</strong> Thuật toán thị giác nhận diện ảnh ngay cả khi bị cắt cúp hoặc chỉnh sửa màu sắc.</li>
            <li><strong>Schema.org JSON-LD:</strong> Chuẩn hóa để Google Images, Facebook Crawlers và AI Scrapers đọc tự động thông tin chủ sở hữu.</li>
            <li><strong>Provenance Ledger:</strong> Lịch sử chuỗi ghi nhận mốc thời gian đăng ký công khai.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>3. Cam kết tôn trọng quyền tác giả</span>
          </h2>
          <p>
            Chúng tôi tin rằng người sáng tạo nội dung phải luôn có quyền kiểm soát cách thức tác phẩm của mình được phân phối, cấp phép và ghi nhận. SIGIL không lưu giữ bản gốc ở chế độ công khai mà chỉ tạo ra bản đóng dấu vân tay bảo vệ và chứng nhận xác minh trực tuyến.
          </p>
        </section>

        <div className="pt-6 border-t border-slate-800 text-center">
          <button
            onClick={() => onNavigate('/dashboard/works/new')}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all inline-flex items-center space-x-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Đăng Ký Tác Phẩm Của Bạn Ngay Hôm Nay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
