import { SaigonPaintCertificate } from '../types';

export const INITIAL_SAIGONPAINT_CERTIFICATES: SaigonPaintCertificate[] = [
  {
    id: 'sgp-cert-sgl-2026',
    certificateNo: 'SGL-Y76CWD-2026',
    projectName: 'Dự Án Trung Tâm Thương Mại & Căn Hộ Cao Cấp Saigon Emerald Tower',
    projectAddress: '258 Bến Vân Đồn, Phường 2, Quận 4, TP. Hồ Chí Minh',
    investor: 'Tập Đoàn Đầu Tư Dịch Vụ Bất Động Sản Sài Gòn (Saigon Group)',
    contractor: 'Công Ty Cổ Phần Xây Dựng & Thi Công Sơn Chuyên Nghiệp Sài Gòn',
    distributor: 'Tổng Đại Lý Sơn Sài Gòn - Trung Tâm Phân Phối Miền Nam',
    issueDate: '2026-07-31',
    warrantyPeriodYears: 10,
    expiryDate: '2036-07-31',
    status: 'ACTIVE',
    products: [
      {
        id: 'sgl-p1',
        productName: 'Sơn Ngoại Thất Cao Cấp SaigonPaint Diamond Shield',
        colorCode: 'SGL-101 (Trắng Sứ Sang Trọng)',
        batchNo: 'LOT-20260720-D1',
        quantity: '320 Thùng (18 Lit/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Ngoại Thất'
      },
      {
        id: 'sgl-p2',
        productName: 'Sơn Lót Kháng Kiềm Ngoại Thất SaigonPaint Nano Alkali',
        colorCode: 'SGL-000 (Lót Kháng Kiềm Chuyên Dụng)',
        batchNo: 'LOT-20260718-LK2',
        quantity: '220 Thùng (18 Lit/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Lót Kháng Kiềm'
      },
      {
        id: 'sgl-p3',
        productName: 'Sơn Chống Thấm Co Giãn SaigonPaint Hydro-Flex 300',
        colorCode: 'SGL-302 (Xám Nhạt)',
        batchNo: 'LOT-20260722-HF3',
        quantity: '150 Thùng (20 Kg/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Chống Thấm'
      }
    ],
    technicalStandards: {
      isoStandard: 'ISO 9001:2015 & ISO 14001:2015',
      qcvnStandard: 'QCVN 16:2019/BXD (Quy Chuẩn Quốc Gia)',
      vocContent: '< 15 g/L (Low VOC - Thân Thiện Môi Trường)',
      adhesionGrade: 'Cấp 1 (TCVN 2097:1993)',
      weatherResistanceHours: '1,500 Giờ QUVA-Weatherometer'
    },
    cryptographicProof: {
      sha256Digest: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      digitalSignature: 'SIGIL-SGP-RSA-4096-SGL-Y76CWD-2026-AUTHENTICATED',
      issuerName: 'Ban Kiểm Định Chất Lượng & Cấp Chứng Thư - Công Ty Cổ Phần Sơn Sài Gòn'
    },
    coCqFileUrl: 'https://certificate.saigonpaint.com/registry/SGL-Y76CWD-2026/certificate'
  },
  {
    id: 'sgp-cert-001',
    certificateNo: 'SGP-2026-BH8892',
    projectName: 'Khu Căn Hộ Cao Cấp Sunrise Landmark Tower - Khối A & B',
    projectAddress: '182 Nguyễn Hữu Thọ, Phường Phước Kiển, Huyện Nhà Bè, TP. Hồ Chí Minh',
    investor: 'Tập đoàn Xây dựng & Phát triển Đô thị Nam Sài Gòn (South Saigon Urban Corp)',
    contractor: 'Công ty TNHH Xây dựng & Hoàn Thiện Công Trình Nam Sài Gòn',
    distributor: 'Nhà Phân Phối Sơn Sài Gòn - Đại Lý Khôi Nguyên',
    issueDate: '2026-01-15',
    warrantyPeriodYears: 10,
    expiryDate: '2036-01-15',
    status: 'ACTIVE',
    products: [
      {
        id: 'sp-1',
        productName: 'Sơn Phủ Ngoại Thất Cao Cấp SaigonPaint Shield Ultra',
        colorCode: 'SGP-102 (Trắng Tuyết Tuyệt Đối)',
        batchNo: 'LOT-20260112-A1',
        quantity: '250 Thùng (18 Lit/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Ngoại Thất'
      },
      {
        id: 'sp-2',
        productName: 'Sơn Lót Kháng Kiềm Ngoại Thất SaigonPaint Alkali Sealer',
        colorCode: 'SGP-000 (Chuyên Dụng Lót Kiềm)',
        batchNo: 'LOT-20260110-L2',
        quantity: '180 Thùng (18 Lit/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Lót Kháng Kiềm'
      },
      {
        id: 'sp-3',
        productName: 'Sơn Chống Thấm Đa Năng Cao Cấp Sài Gòn Hydro-Stop',
        colorCode: 'SGP-308 (Xám Xi Măng Hiện Đại)',
        batchNo: 'LOT-20260114-HS3',
        quantity: '120 Thùng (20 Kg/Thùng)',
        warrantyYears: 10,
        category: 'Sơn Chống Thấm'
      }
    ],
    technicalStandards: {
      isoStandard: 'ISO 9001:2015 & ISO 14001:2015',
      qcvnStandard: 'QCVN 16:2019/BXD (Quy Chuẩn Kỹ Thuật Quốc Gia)',
      vocContent: '< 25 g/L (Low VOC - Thân Thiện Môi Trường)',
      adhesionGrade: 'Cấp 1 (TCVN 2097:1993)',
      weatherResistanceHours: '1,200 Giờ Gia Tốc Thời Tiết QUVA-Weatherometer'
    },
    cryptographicProof: {
      sha256Digest: 'a8e932f10b4293e811c77f2d4e6899a19c43b811776d5421ef9a12c01994b219',
      digitalSignature: 'SIGIL-SGP-RSA-4096-SECURE-KEY-VERIFIED-2026',
      issuerName: 'Phòng Quản Lý Chất Lượng & Bảo Hành - Công Ty Cổ Phần Sơn Sài Gòn',
      stampUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&q=80&w=200'
    },
    coCqFileUrl: 'https://certificate.saigonpaint.com/docs/CO_CQ_SGP_2026_BH8892.pdf'
  },
  {
    id: 'sgp-cert-002',
    certificateNo: 'SGP-2025-CT1042',
    projectName: 'Khu Biệt Thự Sinh Thái Chateau Phú Mỹ Hưng',
    projectAddress: 'Đường Nguyễn Lương Bằng, Phường Tân Phú, Quận 7, TP. Hồ Chí Minh',
    investor: 'Công ty TNHH Phát Triển Phú Mỹ Hưng',
    contractor: 'Công ty Cổ phần Xây Dựng Kiến Trúc Mới',
    distributor: 'Đại Lý Phân Phối Sơn Sài Gòn - Trung Tâm Sơn Toàn Cầu',
    issueDate: '2025-08-20',
    warrantyPeriodYears: 7,
    expiryDate: '2032-08-20',
    status: 'ACTIVE',
    products: [
      {
        id: 'sp-4',
        productName: 'Sơn Phủ Nội Thất Cao Cấp SaigonPaint Satin Silk',
        colorCode: 'SGP-215 (Kem Ngọc Trai)',
        batchNo: 'LOT-20250818-SS1',
        quantity: '90 Thùng (18 Lit/Thùng)',
        warrantyYears: 7,
        category: 'Sơn Nội Thất'
      },
      {
        id: 'sp-5',
        productName: 'Sơn Lót Nội Thất Chống Rêu Mốc SaigonPaint Eco Sealer',
        colorCode: 'SGP-001 (Trắng Lót)',
        batchNo: 'LOT-20250815-ES2',
        quantity: '60 Thùng (18 Lit/Thùng)',
        warrantyYears: 7,
        category: 'Sơn Lót Kháng Kiềm'
      }
    ],
    technicalStandards: {
      isoStandard: 'ISO 9001:2015',
      qcvnStandard: 'QCVN 16:2019/BXD',
      vocContent: '< 15 g/L (Super Low VOC)',
      adhesionGrade: 'Cấp 1 (TCVN 2097)',
      weatherResistanceHours: '800 Giờ Gia Tốc QUVA'
    },
    cryptographicProof: {
      sha256Digest: '73c1d1a89b3f409e8f117a2300b9912e734522a10e8893c129f1234a9192b311',
      digitalSignature: 'SIGIL-SGP-RSA-2048-KEY-PASS-2025',
      issuerName: 'Ban Giám Đốc Kỹ Thuật - Công Ty Cổ Phần Sơn Sài Gòn'
    }
  },
  {
    id: 'sgp-cert-003',
    certificateNo: 'SGP-2026-PT5581',
    projectName: 'Nhà Máy Sản Xuất Dược Phẩm Quốc Tế VinaPharm',
    projectAddress: 'Lô C12, Khu Công Nghiệp Hiệp Phước, Huyện Nhà Bè, TP. Hồ Chí Minh',
    investor: 'Công ty Cổ phần Dược Phẩm VinaPharm',
    contractor: 'Tổng Công Ty Xây Dựng Công Nghiệp Việt Nam',
    distributor: 'Công Ty TNHH Thương Mại & Dịch Vụ Sơn Sài Gòn Central',
    issueDate: '2026-02-01',
    warrantyPeriodYears: 5,
    expiryDate: '2031-02-01',
    status: 'ACTIVE',
    products: [
      {
        id: 'sp-6',
        productName: 'Sơn Epoxy Sàn Công Nghiệp SaigonPaint Heavy Floor',
        colorCode: 'SGP-602 (Xanh Lá Cây Kháng Khuẩn)',
        batchNo: 'LOT-20260128-EPX',
        quantity: '180 Bộ (20 Kg/Bộ)',
        warrantyYears: 5,
        category: 'Sơn Công Nghiệp'
      }
    ],
    technicalStandards: {
      isoStandard: 'ISO 9001:2015 & ISO 14001:2015',
      qcvnStandard: 'QCVN 16:2019/BXD',
      vocContent: '< 10 g/L (Kháng Hóa Chất)',
      adhesionGrade: 'Cấp 1 (TCVN 2097)',
      weatherResistanceHours: 'Tiêu chuẩn sàn công nghiệp GMP-WHO'
    },
    cryptographicProof: {
      sha256Digest: 'f912e3410293a8e7781b1109a8231018243190abf1122aef91002341ab789c10',
      digitalSignature: 'SIGIL-SGP-RSA-4096-INDUSTRIAL-SEAL-2026',
      issuerName: 'Trung Tâm Giám Định Sản Phẩm - Công Ty Cổ Phần Sơn Sài Gòn'
    }
  }
];

const STORAGE_KEY_SGP = 'saigonpaint_certificates_v1';

export function getStoredSaigonPaintCertificates(): SaigonPaintCertificate[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SGP);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY_SGP, JSON.stringify(INITIAL_SAIGONPAINT_CERTIFICATES));
      return INITIAL_SAIGONPAINT_CERTIFICATES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SAIGONPAINT_CERTIFICATES;
  }
}

export function saveSaigonPaintCertificates(certs: SaigonPaintCertificate[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_SGP, JSON.stringify(certs));
  } catch (err) {
    console.error('Failed to save SaigonPaint certificates:', err);
  }
}
