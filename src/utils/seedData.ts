import { Work, CreatorProfile, JournalPost, ProvenanceEntry } from '../types';

export const INITIAL_CREATORS: CreatorProfile[] = [
  {
    id: 'creator-1',
    userId: 'user-nguyenvana',
    handle: 'nguyenvana',
    displayName: 'Nguyễn Văn An',
    legalName: 'Nguyễn Văn An',
    copyrightName: 'Nguyen Van An Photography © 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    coverUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200',
    location: 'Thành phố Hồ Chí Minh, Việt Nam',
    bio: 'Nhiếp ảnh gia phong cảnh và di sản văn hóa Việt Nam. Chuyên lưu trữ và bảo tồn hình ảnh chất lượng cao với chứng nhận bản quyền số.',
    verificationLevel: 'IDENTITY_VERIFIED',
    isPublic: true,
    socialLinks: {
      website: 'https://nguyenvana.art',
      facebook: 'https://facebook.com/nguyenvana.photo',
      instagram: 'https://instagram.com/nguyenvana_photographer',
      x: 'https://x.com/nguyenvana_art'
    },
    followersCount: 1240,
    followingCount: 88,
    registeredWorksCount: 14,
    joinedAt: '2025-01-15T08:30:00Z'
  },
  {
    id: 'creator-2',
    userId: 'user-lumora',
    handle: 'lumorastudio',
    displayName: 'Lumora Creative Studio',
    legalName: 'Công ty TNHH Thiết Kế Lumora Art',
    copyrightName: 'Lumora Studio Inc. All Rights Reserved',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    coverUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    location: 'Hà Nội, Việt Nam',
    bio: 'Xưởng nghệ thuật số chuyên về Digital Art, 3D Render & Minh họa kiến trúc. Tất cả tác phẩm đều được đăng ký mã SHA-256 chống học máy trái phép.',
    verificationLevel: 'STUDIO',
    isPublic: true,
    socialLinks: {
      website: 'https://lumorastudio.com',
      instagram: 'https://instagram.com/lumora_art',
      linkedin: 'https://linkedin.com/company/lumorastudio'
    },
    followersCount: 3890,
    followingCount: 42,
    registeredWorksCount: 32,
    joinedAt: '2024-11-02T10:15:00Z'
  },
  {
    id: 'creator-3',
    userId: 'user-haiphotography',
    handle: 'tranhuyhai',
    displayName: 'Trần Huy Hải',
    legalName: 'Trần Huy Hải',
    copyrightName: 'Tran Huy Hai Visuals © 2026',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    coverUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200',
    location: 'Đà Nẵng, Việt Nam',
    bio: 'Nhiếp ảnh đường phố, kiến trúc và đời sống đô thị Miền Trung. Bảo vệ tác phẩm gốc chống sa thải metadata trên mạng xã hội.',
    verificationLevel: 'IDENTITY_VERIFIED',
    isPublic: true,
    socialLinks: {
      instagram: 'https://instagram.com/hai.visuals',
      x: 'https://x.com/hai_visuals'
    },
    followersCount: 890,
    followingCount: 110,
    registeredWorksCount: 8,
    joinedAt: '2025-03-20T14:00:00Z'
  }
];

export const INITIAL_WORKS: Work[] = [
  {
    id: 'work-1',
    registryNumber: 'SGL-8RHXK4-2026',
    slug: 'binh-minh-tren-vinh-ha-long',
    title: 'Bình Minh Trên Vịnh Hạ Long',
    description: 'Bức ảnh ghi lại khoảnh khắc bình minh rạng rỡ chiếu qua những hòn đảo đá vôi kỳ vĩ tại Vịnh Hạ Long, Quảng Ninh. Tác phẩm được chụp bằng camera định dạng medium format.',
    workType: 'photography',
    ownerUserId: 'user-nguyenvana',
    creatorHandle: 'nguyenvana',
    creatorName: 'Nguyễn Văn An',
    copyrightHolder: 'Nguyễn Văn An',
    copyrightYear: 2026,
    copyrightNotice: '© 2026 Nguyễn Văn An. Tất cả các quyền được bảo lưu.',
    license: 'ALL_RIGHTS_RESERVED',
    customUsageTerms: 'Mọi hành vi sao chép, trích xuất dữ liệu, huấn luyện mô hình AI hoặc thương mại hóa mà chưa có sự đồng ý bằng văn bản của tác giả đều là vi phạm pháp luật.',
    visibility: 'PUBLIC',
    status: 'REGISTERED',
    
    originalUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1600',
    watermarkedUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=400',
    
    fingerprints: {
      sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      dHash: 'd8c2e1f409b3a762',
      pHash: 'p90b4a12e3c87f91',
      algorithmVersion: 'SIGIL-Hasher-v2.4',
      generatedAt: '2026-01-10T09:20:00Z',
      fileSize: 14820940, // ~14.8 MB
      mimeType: 'image/jpeg',
      dimensions: { width: 6000, height: 4000 }
    },
    iptc: {
      objectName: 'Bình Minh Trên Vịnh Hạ Long',
      byline: 'Nguyễn Văn An',
      bylineTitle: 'Nhiếp ảnh gia Di sản',
      credit: 'Nguyen Van An Photography',
      source: 'SIGIL Copyright Registry',
      copyrightNotice: '© 2026 Nguyễn Văn An. All Rights Reserved.',
      caption: 'Khung cảnh bình minh tuyệt đẹp trên Vịnh Hạ Long, Việt Nam.',
      keywords: ['Ha Long Bay', 'Vietnam', 'Sunrise', 'Landscape', 'Heritage', 'Medium Format', 'SIGIL Registered'],
      city: 'Hạ Long',
      country: 'Việt Nam'
    },
    xmp: {
      title: 'Bình Minh Trên Vịnh Hạ Long',
      creator: 'Nguyễn Văn An',
      rights: '© 2026 Nguyễn Văn An. All Rights Reserved.',
      description: 'Chứng nhận đăng ký tác phẩm số mã SGL-8RHXK4-2026.',
      marked: true,
      webStatement: 'https://sigil-registry.com/registry/SGL-8RHXK4-2026',
      usageTerms: 'Yêu cầu giấy phép chính thức từ tác giả để sử dụng thương mại.',
      credit: 'Nguyen Van An Photography',
      licensorUrl: 'https://sigil-registry.com/@nguyenvana'
    },
    dateCreated: '2026-01-08',
    registeredAt: '2026-01-10T09:20:00Z',
    updatedAt: '2026-01-10T09:20:00Z',
    viewsCount: 342,
    verificationsCount: 58,
    proofDocsCount: 2
  },
  {
    id: 'work-2',
    registryNumber: 'SGL-92K81A-2026',
    slug: 'cyberpunk-saigon-2088',
    title: 'Cyberpunk Sài Gòn 2088',
    description: 'Minh họa concept số 3D kết hợp vẽ tay kỹ thuật số tái hiện dòng sông Sài Gòn và tòa nhà chọc trời phương nam trong viễn cảnh tương lai.',
    workType: 'digital_art',
    ownerUserId: 'user-lumora',
    creatorHandle: 'lumorastudio',
    creatorName: 'Lumora Creative Studio',
    copyrightHolder: 'Công ty TNHH Thiết Kế Lumora Art',
    copyrightYear: 2026,
    copyrightNotice: '© 2026 Lumora Studio Inc. Giữ toàn bộ bản quyền.',
    license: 'CC_BY_NC_4.0',
    customUsageTerms: 'Được phép chia sẻ phi thương mại nếu ghi rõ nguồn Lumora Studio và đường dẫn xác minh SIGIL.',
    visibility: 'PUBLIC',
    status: 'REGISTERED',
    
    originalUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=1600',
    watermarkedUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=400',
    
    fingerprints: {
      sha256: 'f8d30e921b7c8f419a024c1389e0b12489c71e23f45a6b7c8d9e0f123456789a',
      dHash: 'a4b8c2d1e0f98765',
      pHash: 'p123456789abcdef0',
      algorithmVersion: 'SIGIL-Hasher-v2.4',
      generatedAt: '2026-02-01T14:10:00Z',
      fileSize: 22401800, // ~22.4 MB
      mimeType: 'image/png',
      dimensions: { width: 7680, height: 4320 }
    },
    iptc: {
      objectName: 'Cyberpunk Sài Gòn 2088',
      byline: 'Lumora Creative Studio',
      bylineTitle: 'Digital Art Collective',
      credit: 'Lumora Studio Inc.',
      source: 'SIGIL Copyright Registry',
      copyrightNotice: '© 2026 Lumora Studio Inc.',
      caption: 'Artwork Digital Concept Saigon Futuristic 2088.',
      keywords: ['Cyberpunk', 'Digital Art', 'Saigon', '3D Render', 'Futuristic', 'Lumora', 'SIGIL'],
      city: 'Thành phố Hồ Chí Minh',
      country: 'Việt Nam'
    },
    xmp: {
      title: 'Cyberpunk Sài Gòn 2088',
      creator: 'Lumora Creative Studio',
      rights: '© 2026 Lumora Studio Inc.',
      description: 'Mã xác minh tác phẩm số SGL-92K81A-2026.',
      marked: true,
      webStatement: 'https://sigil-registry.com/registry/SGL-92K81A-2026',
      usageTerms: 'Creative Commons CC BY-NC 4.0 International License.',
      credit: 'Lumora Studio Inc.',
      licensorUrl: 'https://sigil-registry.com/@lumorastudio'
    },
    dateCreated: '2026-01-28',
    registeredAt: '2026-02-01T14:10:00Z',
    updatedAt: '2026-02-01T14:10:00Z',
    viewsCount: 890,
    verificationsCount: 142,
    proofDocsCount: 3
  },
  {
    id: 'work-3',
    registryNumber: 'SGL-77M32B-2026',
    slug: 'hoian-dem-den-long',
    title: 'Hội An Đêm Đèn Lồng',
    description: 'Ánh sáng ấm áp từ hàng trăm chiếc đèn lồng thủ công phản chiếu xuống dòng sông Hoài thơ mộng tại Phố cổ Hội An.',
    workType: 'photography',
    ownerUserId: 'user-haiphotography',
    creatorHandle: 'tranhuyhai',
    creatorName: 'Trần Huy Hải',
    copyrightHolder: 'Trần Huy Hải',
    copyrightYear: 2026,
    copyrightNotice: '© 2026 Trần Huy Hải. Bảo lưu mọi quyền.',
    license: 'ALL_RIGHTS_RESERVED',
    visibility: 'PUBLIC',
    status: 'REGISTERED',
    
    originalUrl: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=1600',
    watermarkedUrl: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=1200',
    thumbnailUrl: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&q=80&w=400',
    
    fingerprints: {
      sha256: 'a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef0',
      dHash: 'b9d8c7f6e5a43210',
      pHash: 'p8877665544332211',
      algorithmVersion: 'SIGIL-Hasher-v2.4',
      generatedAt: '2026-03-12T11:00:00Z',
      fileSize: 11200400,
      mimeType: 'image/jpeg',
      dimensions: { width: 5400, height: 3600 }
    },
    iptc: {
      objectName: 'Hội An Đêm Đèn Lồng',
      byline: 'Trần Huy Hải',
      bylineTitle: 'Street & Culture Photographer',
      credit: 'Tran Huy Hai Visuals',
      source: 'SIGIL Copyright Registry',
      copyrightNotice: '© 2026 Trần Huy Hải',
      caption: 'Nhiếp ảnh di sản phố cổ Hội An đêm.',
      keywords: ['Hoi An', 'Lanterns', 'Vietnam', 'Culture', 'Night Photography', 'SIGIL Registered'],
      city: 'Hội An',
      country: 'Việt Nam'
    },
    xmp: {
      title: 'Hội An Đêm Đèn Lồng',
      creator: 'Trần Huy Hải',
      rights: '© 2026 Trần Huy Hải',
      description: 'Registry Certificate SGL-77M32B-2026.',
      marked: true,
      webStatement: 'https://sigil-registry.com/registry/SGL-77M32B-2026',
      usageTerms: 'All rights reserved.',
      credit: 'Tran Huy Hai Visuals',
      licensorUrl: 'https://sigil-registry.com/@tranhuyhai'
    },
    dateCreated: '2026-03-10',
    registeredAt: '2026-03-12T11:00:00Z',
    updatedAt: '2026-03-12T11:00:00Z',
    viewsCount: 215,
    verificationsCount: 39,
    proofDocsCount: 1
  }
];

export const INITIAL_PROVENANCE_LEDGER: Record<string, ProvenanceEntry[]> = {
  'work-1': [
    {
      id: 'prov-101',
      sequenceNumber: 1,
      workId: 'work-1',
      eventType: 'REGISTERED',
      actorHandle: 'nguyenvana',
      actorName: 'Nguyễn Văn An',
      payloadHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      previousHash: 'GENESIS_BLOCK_00000000000000000000000000000000000000000000000000000000',
      entryHash: '0000a18f4c910283a45c619e0d12f3456789ab0c1d2e3f4a5b6c7d8e9f012345',
      createdAt: '2026-01-10T09:20:00Z',
      ipReference: '27.72.xxx.104',
      notes: 'Khởi tạo dấu vân tay SHA-256 và Perceptual Hash gốc từ camera medium format RAW.'
    },
    {
      id: 'prov-102',
      sequenceNumber: 2,
      workId: 'work-1',
      eventType: 'METADATA_EMBEDDED',
      actorHandle: 'nguyenvana',
      actorName: 'Nguyễn Văn An',
      payloadHash: '42a8901fbc34d56789e0123456789abcdef0123456789abcdef0123456789abc',
      previousHash: '0000a18f4c910283a45c619e0d12f3456789ab0c1d2e3f4a5b6c7d8e9f012345',
      entryHash: '0000b29a5d021394b56d72af1e23f456789bc1d2e3f4a5b6c7d8e9f012345678',
      createdAt: '2026-01-10T09:20:05Z',
      ipReference: '27.72.xxx.104',
      notes: 'Đã đóng dấu thẻ IPTC Core & XMP Rights Statement vào siêu dữ liệu tệp.'
    },
    {
      id: 'prov-103',
      sequenceNumber: 3,
      workId: 'work-1',
      eventType: 'CERTIFICATE_ISSUED',
      actorHandle: 'system_registrar',
      actorName: 'SIGIL Automated Registrar Node #01',
      payloadHash: '77c89123456789abcdef0123456789abcdef0123456789abcdef0123456789ab',
      previousHash: '0000b29a5d021394b56d72af1e23f456789bc1d2e3f4a5b6c7d8e9f012345678',
      entryHash: '0000c30b6e1324a5c67e83ba2f34a56789cd2e3f4a5b6c7d8e9f0123456789de',
      createdAt: '2026-01-10T09:20:10Z',
      ipReference: 'SIGIL-CLOUD-NODE-01',
      notes: 'Cấp chứng nhận điện tử SGL-8RHXK4-2026 kèm mã QR xác minh công khai.'
    }
  ]
};

export const INITIAL_POSTS: JournalPost[] = [
  {
    id: 'post-1',
    creatorHandle: 'nguyenvana',
    title: 'Tại Sao Tác Giả Ảnh Cần Đóng Dấu IPTC/XMP Trước Khi Đăng Mạng Xã Hội?',
    slug: 'tai-sao-can-dong-dau-iptc-xmp',
    excerpt: 'Khi bạn tải ảnh lên các nền tảng mạng xã hội, đa số máy chủ sẽ xóa sạch thông tin EXIF camera. Hướng dẫn cách nhúng thông tin bản quyền chuẩn IPTC/XMP không thể xoá.',
    content: `
# Tại sao bạn mất bản quyền ảnh trên Internet?

Hầu hết nhiếp ảnh gia và artist khi chia sẻ tác phẩm lên Facebook, Instagram hay Pinterest đều không biết rằng hệ thống tự động tối ảnh của các trang này sẽ **xóa sạch toàn bộ EXIF** (khẩu độ, tốc độ, ngày chụp và tên tác giả).

## Giải pháp: Đóng dấu vân tay kép với SIGIL Registry

1. **SHA-256 Hash:** Mã băm toán học không thể giả mạo từ dữ liệu byte của tệp gốc.
2. **Perceptual Hash (pHash):** Nhận diện hình ảnh ngay cả khi bị cắt cúp (crop), nén JPEG hoặc thay đổi kích thước.
3. **Thẻ XMP WebStatement:** Chỉ định rõ liên kết hồ sơ quyền sở hữu \`https://sigil-registry.com/registry/...\` cho crawler Google Images đọc tự động.

> "Bảo vệ tác phẩm ngay tại thời điểm khởi tạo là bước đi thông minh nhất của người sáng tạo trong kỷ nguyên AI."
    `,
    coverUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800',
    attachedWorkRegistryNumbers: ['SGL-8RHXK4-2026'],
    publishedAt: '2026-01-18T10:00:00Z',
    readTimeMinutes: 4
  }
];
