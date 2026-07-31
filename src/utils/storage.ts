import { Work, CreatorProfile, UserAccount, WatermarkPreset, CopyrightReport, JournalPost, ProvenanceEntry } from '../types';
import { INITIAL_CREATORS, INITIAL_WORKS, INITIAL_PROVENANCE_LEDGER, INITIAL_POSTS } from './seedData';

const STORAGE_KEYS = {
  WORKS: 'sigil_works_v1',
  CREATORS: 'sigil_creators_v1',
  CURRENT_USER: 'sigil_current_user_v1',
  WATERMARK_PRESETS: 'sigil_watermarks_v1',
  REPORTS: 'sigil_reports_v1',
  POSTS: 'sigil_posts_v1',
  LEDGER: 'sigil_ledger_v1',
  FOLLOWS: 'sigil_follows_v1'
};

export const DEFAULT_WATERMARK_PRESETS: WatermarkPreset[] = [
  {
    id: 'wm-default-1',
    name: 'Dấu Chân Trang Chuẩn (Bottom Standard)',
    text: 'SIGIL COPYRIGHT REGISTRY',
    position: 'bottom-right',
    opacity: 0.85,
    fontSize: 24,
    color: '#FFFFFF',
    tilePattern: false,
    includeRegistryNumber: true,
    includeQRCode: true
  },
  {
    id: 'wm-default-2',
    name: 'Khóa Chống Trích Xuất AI (Tiled Anti-AI)',
    text: 'DO NOT TRAIN AI • SIGIL PROTECTED',
    position: 'center',
    opacity: 0.35,
    fontSize: 28,
    color: '#F43F5E',
    tilePattern: true,
    includeRegistryNumber: true,
    includeQRCode: false
  }
];

export const DEMO_USERS: UserAccount[] = [
  {
    id: 'user-nguyenvana',
    email: 'nguyenvana@gmail.com',
    handle: 'nguyenvana',
    displayName: 'Nguyễn Văn An',
    role: 'CREATOR',
    plan: 'MAKER',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    createdAt: '2025-01-15T08:30:00Z'
  },
  {
    id: 'user-lumora',
    email: 'contact@lumorastudio.com',
    handle: 'lumorastudio',
    displayName: 'Lumora Creative Studio',
    role: 'STUDIO',
    plan: 'STUDIO',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    createdAt: '2024-11-02T10:15:00Z'
  },
  {
    id: 'user-admin',
    email: 'admin@sigil-registry.com',
    handle: 'admin',
    displayName: 'SIGIL System Registrar',
    role: 'ADMIN',
    plan: 'ATELIER',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400',
    createdAt: '2024-01-01T00:00:00Z'
  }
];

// Memory helper with localStorage backing
export function getStoredWorks(): Work[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WORKS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.WORKS, JSON.stringify(INITIAL_WORKS));
      return INITIAL_WORKS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_WORKS;
  }
}

export function saveWork(work: Work): Work[] {
  const current = getStoredWorks();
  const existingIdx = current.findIndex(w => w.id === work.id || w.registryNumber === work.registryNumber);
  let updated: Work[];
  if (existingIdx >= 0) {
    updated = [...current];
    updated[existingIdx] = work;
  } else {
    updated = [work, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.WORKS, JSON.stringify(updated));
  return updated;
}

export function getStoredCreators(): CreatorProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CREATORS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CREATORS, JSON.stringify(INITIAL_CREATORS));
      return INITIAL_CREATORS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_CREATORS;
  }
}

export function saveCreatorProfile(profile: CreatorProfile): CreatorProfile[] {
  const current = getStoredCreators();
  const idx = current.findIndex(c => c.handle.toLowerCase() === profile.handle.toLowerCase());
  let updated: CreatorProfile[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = profile;
  } else {
    updated = [profile, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.CREATORS, JSON.stringify(updated));
  return updated;
}

export function getStoredCurrentUser(): UserAccount | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    if (!raw) return DEMO_USERS[0]; // Default logged in as demo creator
    return JSON.parse(raw);
  } catch (e) {
    return DEMO_USERS[0];
  }
}

export function setCurrentUser(user: UserAccount | null): void {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

export function getStoredLedger(): Record<string, ProvenanceEntry[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LEDGER);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(INITIAL_PROVENANCE_LEDGER));
      return INITIAL_PROVENANCE_LEDGER;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_PROVENANCE_LEDGER;
  }
}

export function addLedgerEntry(workId: string, entry: ProvenanceEntry): Record<string, ProvenanceEntry[]> {
  const ledger = getStoredLedger();
  const currentEntries = ledger[workId] || [];
  const updatedEntries = [...currentEntries, entry];
  const updatedLedger = { ...ledger, [workId]: updatedEntries };
  localStorage.setItem(STORAGE_KEYS.LEDGER, JSON.stringify(updatedLedger));
  return updatedLedger;
}

export function getStoredWatermarkPresets(): WatermarkPreset[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WATERMARK_PRESETS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.WATERMARK_PRESETS, JSON.stringify(DEFAULT_WATERMARK_PRESETS));
      return DEFAULT_WATERMARK_PRESETS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_WATERMARK_PRESETS;
  }
}

export function saveWatermarkPreset(preset: WatermarkPreset): WatermarkPreset[] {
  const current = getStoredWatermarkPresets();
  const idx = current.findIndex(p => p.id === preset.id);
  let updated: WatermarkPreset[];
  if (idx >= 0) {
    updated = [...current];
    updated[idx] = preset;
  } else {
    updated = [preset, ...current];
  }
  localStorage.setItem(STORAGE_KEYS.WATERMARK_PRESETS, JSON.stringify(updated));
  return updated;
}

export function getStoredReports(): CopyrightReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REPORTS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function saveReport(report: CopyrightReport): CopyrightReport[] {
  const current = getStoredReports();
  const updated = [report, ...current.filter(r => r.id !== report.id)];
  localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(updated));
  return updated;
}

export function getStoredPosts(): JournalPost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.POSTS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(INITIAL_POSTS));
      return INITIAL_POSTS;
    }
    return JSON.parse(raw);
  } catch (e) {
    return INITIAL_POSTS;
  }
}

export function savePost(post: JournalPost): JournalPost[] {
  const current = getStoredPosts();
  const updated = [post, ...current.filter(p => p.id !== post.id)];
  localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(updated));
  return updated;
}
