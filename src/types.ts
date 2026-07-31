export type WorkType = 'photography' | 'digital_art' | 'illustration' | 'document' | '3d_design';

export type LicenseType = 
  | 'ALL_RIGHTS_RESERVED'
  | 'CC_BY_4.0'
  | 'CC_BY_NC_4.0'
  | 'COMMERCIAL_CUSTOM'
  | 'PUBLIC_DOMAIN';

export type WorkStatus = 'DRAFT' | 'PROCESSING' | 'REGISTERED' | 'VERIFIED' | 'DISPUTED' | 'SUSPENDED';

export type Visibility = 'PUBLIC' | 'UNLISTED' | 'PRIVATE';

export interface Fingerprints {
  sha256: string;
  dHash: string; // Difference hash (perceptual)
  pHash: string; // Perceptual hash (frequency domain or sample)
  algorithmVersion: string;
  generatedAt: string;
  fileSize: number;
  mimeType: string;
  dimensions?: { width: number; height: number };
}

export interface IPTCData {
  objectName: string;
  byline: string;
  bylineTitle: string;
  credit: string;
  source: string;
  copyrightNotice: string;
  caption: string;
  keywords: string[];
  city?: string;
  country?: string;
  specialInstructions?: string;
}

export interface XMPData {
  title: string;
  creator: string;
  rights: string;
  description: string;
  marked: boolean;
  webStatement: string;
  usageTerms: string;
  credit: string;
  licensorUrl: string;
}

export interface ProvenanceEntry {
  id: string;
  sequenceNumber: number;
  workId: string;
  eventType: 
    | 'REGISTERED' 
    | 'METADATA_EMBEDDED' 
    | 'PUBLISHED' 
    | 'LICENSE_UPDATED' 
    | 'REASSERTED' 
    | 'CERTIFICATE_ISSUED' 
    | 'REPORT_FILED';
  actorHandle: string;
  actorName: string;
  payloadHash: string;
  previousHash: string;
  entryHash: string;
  createdAt: string;
  ipReference: string;
  notes?: string;
}

export interface Work {
  id: string;
  registryNumber: string; // e.g. SGL-8RHXK4-2026
  slug: string;
  title: string;
  description: string;
  workType: WorkType;
  ownerUserId: string;
  creatorHandle: string;
  creatorName: string;
  copyrightHolder: string;
  copyrightYear: number;
  copyrightNotice: string;
  license: LicenseType;
  customUsageTerms?: string;
  visibility: Visibility;
  status: WorkStatus;
  
  originalUrl: string;       // Private original image URL or mock reference
  watermarkedUrl: string;    // Display/public protected image URL
  thumbnailUrl: string;
  
  fingerprints: Fingerprints;
  iptc: IPTCData;
  xmp: XMPData;
  
  dateCreated: string;
  registeredAt: string;
  updatedAt: string;
  
  viewsCount: number;
  verificationsCount: number;
  proofDocsCount: number;
}

export interface SocialLinks {
  website?: string;
  facebook?: string;
  instagram?: string;
  x?: string;
  linkedin?: string;
  tiktok?: string;
  youtube?: string;
}

export interface CreatorProfile {
  id: string;
  userId: string;
  handle: string; // e.g. nguyenvana
  displayName: string;
  legalName: string;
  copyrightName: string;
  avatarUrl: string;
  coverUrl: string;
  location: string;
  bio: string;
  verificationLevel: 'UNVERIFIED' | 'EMAIL_VERIFIED' | 'IDENTITY_VERIFIED' | 'STUDIO' | 'ATELIER';
  isPublic: boolean;
  socialLinks: SocialLinks;
  followersCount: number;
  followingCount: number;
  registeredWorksCount: number;
  joinedAt: string;
}

export interface UserAccount {
  id: string;
  email: string;
  handle: string;
  displayName: string;
  role: 'CREATOR' | 'STUDIO' | 'AGENCY' | 'ADMIN';
  plan: 'MAKER' | 'STUDIO' | 'ATELIER';
  avatarUrl: string;
  createdAt: string;
}

export interface WatermarkPreset {
  id: string;
  name: string;
  text: string;
  logoUrl?: string;
  position: 'center' | 'bottom-right' | 'bottom-left' | 'tile' | 'top-right';
  opacity: number; // 0.1 to 1.0
  fontSize: number; // px
  color: string;
  tilePattern: boolean;
  includeRegistryNumber: boolean;
  includeQRCode: boolean;
}

export interface CopyrightReport {
  id: string;
  workId: string;
  registryNumber: string;
  targetPlatform: 'Facebook' | 'Instagram' | 'Google Search' | 'Pinterest' | 'X/Twitter' | 'Website Direct' | 'Other';
  infringingUrl: string;
  infringerUsername?: string;
  detectedDate: string;
  description: string;
  status: 'DRAFT' | 'GENERATED' | 'SUBMITTED' | 'RESOLVED';
  generatedNoticeText: string;
  createdAt: string;
}

export interface JournalPost {
  id: string;
  creatorHandle: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  attachedWorkRegistryNumbers: string[];
  publishedAt: string;
  readTimeMinutes: number;
}

export interface SaigonPaintProduct {
  id: string;
  productName: string;
  colorCode: string;
  batchNo: string;
  quantity: string;
  warrantyYears: number;
  category: 'Exterior Paint' | 'Interior Paint' | 'Alkali Primer' | 'Waterproofing Paint' | 'Industrial Paint' | 'Sơn Ngoại Thất' | 'Sơn Nội Thất' | 'Sơn Lót Kháng Kiềm' | 'Sơn Chống Thấm' | 'Sơn Công Nghiệp';
}

export interface SaigonPaintCertificate {
  id: string;
  certificateNo: string; // e.g. SGP-2026-BH8892
  projectName: string;
  projectAddress: string;
  investor: string;
  contractor: string;
  distributor: string;
  issueDate: string;
  warrantyPeriodYears: number;
  expiryDate: string;
  status: 'ACTIVE' | 'EXPIRED' | 'PENDING' | 'REVOKED';
  products: SaigonPaintProduct[];
  technicalStandards: {
    isoStandard: string;
    qcvnStandard: string;
    vocContent: string;
    adhesionGrade: string;
    weatherResistanceHours: string;
  };
  cryptographicProof: {
    sha256Digest: string;
    digitalSignature: string;
    issuerName: string;
    stampUrl?: string;
  };
  coCqFileUrl?: string;
}
