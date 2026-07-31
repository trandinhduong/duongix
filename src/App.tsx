import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TechnologyPage } from './pages/TechnologyPage';
import { ExplorePage } from './pages/ExplorePage';
import { PricingPage } from './pages/PricingPage';
import { ManifestoPage } from './pages/ManifestoPage';
import { RegisterPage } from './pages/RegisterPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { RegistryDetailPage } from './pages/RegistryDetailPage';
import { CertificateView } from './components/CertificateView';
import { JSONLDViewer } from './components/JSONLDViewer';
import { SaigonPaintCertificatePage } from './pages/SaigonPaintCertificatePage';
import { SaigonPaintGalleryPage } from './pages/SaigonPaintGalleryPage';
import { getStoredSaigonPaintCertificates } from './utils/saigonpaintData';

import { DashboardOverview } from './pages/Dashboard/DashboardOverview';
import { NewWorkWizard } from './pages/Dashboard/NewWorkWizard';
import { WatermarkManager } from './pages/Dashboard/WatermarkManager';
import { ReportsManager } from './pages/Dashboard/ReportsManager';
import { LedgerViewer } from './pages/Dashboard/LedgerViewer';
import { AdminOverview } from './pages/Admin/AdminOverview';

import { Work, CreatorProfile, UserAccount } from './types';
import {
  getStoredWorks,
  getStoredCreators,
  getStoredCurrentUser,
  setCurrentUser,
  getStoredLedger,
  getStoredPosts
} from './utils/storage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname || '/');
  const [currentUser, setCurrentUserState] = useState<UserAccount | null>(getStoredCurrentUser());

  const [works, setWorks] = useState<Work[]>(getStoredWorks());
  const [creators, setCreators] = useState<CreatorProfile[]>(getStoredCreators());
  const [ledgerMap, setLedgerMap] = useState(getStoredLedger());
  const [posts, setPosts] = useState(getStoredPosts());

  // Listen to popstate for browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUserSwitch = (user: UserAccount) => {
    setCurrentUser(user);
    setCurrentUserState(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentUserState(null);
    navigateTo('/');
  };

  const handleRegisterSuccess = (user: UserAccount, profile: CreatorProfile) => {
    setCurrentUser(user);
    setCurrentUserState(user);
    setCreators(getStoredCreators());
    navigateTo('/dashboard');
  };

  const handleWorkCreated = (newWork: Work) => {
    setWorks(getStoredWorks());
    setLedgerMap(getStoredLedger());
  };

  const handleUpdateWorkStatus = (workId: string, status: Work['status']) => {
    const updated = works.map(w => w.id === workId ? { ...w, status } : w);
    setWorks(updated);
    localStorage.setItem('sigil_works_v1', JSON.stringify(updated));
  };

  // Route matching helper
  const renderRouteContent = () => {
    const path = currentPath;

    // Saigon Paint Certificate Verification Route
    if (path.startsWith('/saigonpaint') || path.startsWith('/certificate-saigonpaint')) {
      const urlParams = new URLSearchParams(window.location.search);
      const code = urlParams.get('code') || '';
      return <SaigonPaintCertificatePage onNavigate={navigateTo} initialCode={code} />;
    }

    // Explore / Search query handling
    if (path.startsWith('/explore')) {
      const urlParams = new URLSearchParams(window.location.search);
      const query = urlParams.get('q') || '';
      return <ExplorePage works={works} onNavigate={navigateTo} initialQuery={query} />;
    }

    if (path === '/technology') {
      return <TechnologyPage onNavigate={navigateTo} />;
    }

    if (path === '/pricing') {
      return <PricingPage onNavigate={navigateTo} />;
    }

    if (path === '/manifesto') {
      return <ManifestoPage onNavigate={navigateTo} />;
    }

    if (path === '/register') {
      return <RegisterPage onRegisterSuccess={handleRegisterSuccess} onNavigate={navigateTo} />;
    }

    if (path === '/login') {
      return <LoginPage onLoginSuccess={(user) => {
        handleUserSwitch(user);
        navigateTo('/dashboard');
      }} onNavigate={navigateTo} />;
    }

    // Creator Profile & Gallery Route: /@handle, /@handle/gallery/:galleryId
    if (path.startsWith('/@')) {
      const parts = path.substring(2).split('/');
      const handle = parts[0];
      const sub = parts[1];
      const galleryId = parts[2] || 'yk2xtlcl';

      if (sub === 'gallery') {
        return <SaigonPaintGalleryPage handle={handle} galleryId={galleryId} onNavigate={navigateTo} />;
      }

      const foundProfile = creators.find(c => c.handle.toLowerCase() === handle.toLowerCase());
      if (foundProfile) {
        return <ProfilePage profile={foundProfile} works={works} posts={posts} onNavigate={navigateTo} />;
      }

      // Default fallback for any contractor handle (e.g. @Calo)
      return <SaigonPaintGalleryPage handle={handle} galleryId={galleryId} onNavigate={navigateTo} />;
    }

    // Registry Detail & Subroutes: /registry/:registryNumber and /certificate and /json
    if (path.startsWith('/registry/')) {
      const parts = path.substring('/registry/'.length).split('/');
      const registryNum = parts[0];
      const sub = parts[1];

      // 1. First check if it matches a registered SIGIL work
      const foundWork = works.find(w => w.registryNumber.toLowerCase() === registryNum.toLowerCase());
      if (foundWork) {
        if (sub === 'certificate') {
          return <CertificateView work={foundWork} onNavigate={navigateTo} />;
        }

        if (sub === 'json') {
          return (
            <div className="max-w-4xl mx-auto p-6 space-y-4">
              <h1 className="text-xl font-bold text-white">Schema.org JSON-LD - {foundWork.registryNumber}</h1>
              <JSONLDViewer work={foundWork} />
            </div>
          );
        }

        const entries = ledgerMap[foundWork.id] || [];
        return <RegistryDetailPage work={foundWork} ledgerEntries={entries} onNavigate={navigateTo} />;
      }

      // 2. Check if it's a Saigon Paint certificate
      const list = getStoredSaigonPaintCertificates();
      const foundSgp = list.find(c => c.certificateNo.toLowerCase() === registryNum.toLowerCase() || c.id.toLowerCase() === registryNum.toLowerCase());
      if (foundSgp || registryNum.toUpperCase().startsWith('SGP-') || registryNum.toUpperCase().startsWith('SGL-Y')) {
        return <SaigonPaintCertificatePage onNavigate={navigateTo} initialCode={registryNum} />;
      }

      return (
        <div className="text-center py-20 text-slate-400 space-y-3">
          <p className="text-base font-bold text-white">Không tìm thấy hồ sơ đăng ký mã {registryNum}</p>
          <button onClick={() => navigateTo('/explore')} className="text-xs text-indigo-400 hover:underline">Khám Phá Registry</button>
        </div>
      );
    }

    // Dashboard Routes
    if (path.startsWith('/dashboard')) {
      if (!currentUser) {
        return <LoginPage onLoginSuccess={(u) => { handleUserSwitch(u); navigateTo('/dashboard'); }} onNavigate={navigateTo} />;
      }

      if (path === '/dashboard/works/new') {
        return <NewWorkWizard currentUser={currentUser} onNavigate={navigateTo} onWorkCreated={handleWorkCreated} />;
      }

      if (path === '/dashboard/watermarks') {
        return <WatermarkManager />;
      }

      if (path === '/dashboard/reports') {
        const urlParams = new URLSearchParams(window.location.search);
        const regNum = urlParams.get('registryNumber') || '';
        return <ReportsManager works={works} initialRegistryNum={regNum} />;
      }

      if (path === '/dashboard/ledger') {
        return <LedgerViewer works={works} />;
      }

      return <DashboardOverview currentUser={currentUser} works={works} onNavigate={navigateTo} />;
    }

    // Admin Panel
    if (path === '/admin') {
      return (
        <AdminOverview
          works={works}
          creators={creators}
          onUpdateWorkStatus={handleUpdateWorkStatus}
          onNavigate={navigateTo}
        />
      );
    }

    if (path === '/home') {
      return <HomePage works={works} onNavigate={navigateTo} />;
    }

    // Default Home - Saigon Paint Certificate Portal
    return <SaigonPaintCertificatePage onNavigate={navigateTo} />;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        currentUser={currentUser}
        onLogout={handleLogout}
        onSwitchUser={handleUserSwitch}
      />

      <main className="flex-1">
        {renderRouteContent()}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
