import React, { useState, useMemo } from 'react';
import { Search, Filter, ShieldCheck, ExternalLink, Grid, List, Sparkles } from 'lucide-react';
import { Work, WorkType, LicenseType } from '../types';

interface ExplorePageProps {
  works: Work[];
  onNavigate: (path: string) => void;
  initialQuery?: string;
}

export const ExplorePage: React.FC<ExplorePageProps> = ({ works, onNavigate, initialQuery = '' }) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [selectedLicense, setSelectedLicense] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'NEWEST' | 'MOST_VERIFIED' | 'MOST_VIEWED'>('NEWEST');

  const filteredWorks = useMemo(() => {
    return works.filter((w) => {
      // Query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = w.title.toLowerCase().includes(q);
        const matchReg = w.registryNumber.toLowerCase().includes(q);
        const matchCreator = w.creatorName.toLowerCase().includes(q) || w.creatorHandle.toLowerCase().includes(q);
        const matchKeywords = w.iptc.keywords.some((k) => k.toLowerCase().includes(q));
        if (!matchTitle && !matchReg && !matchCreator && !matchKeywords) return false;
      }

      // Type filter
      if (selectedType !== 'ALL' && w.workType !== selectedType) {
        return false;
      }

      // License filter
      if (selectedLicense !== 'ALL' && w.license !== selectedLicense) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'NEWEST') {
        return new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime();
      }
      if (sortBy === 'MOST_VERIFIED') {
        return b.verificationsCount - a.verificationsCount;
      }
      if (sortBy === 'MOST_VIEWED') {
        return b.viewsCount - a.viewsCount;
      }
      return 0;
    });
  }, [works, searchQuery, selectedType, selectedLicense, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Registry Explorer
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Search records, inspect SHA-256 digests, and verify digital work ownership certificates publicly.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg inline-flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Total Records: <strong className="text-white">{filteredWorks.length}</strong></span>
        </div>
      </div>

      {/* Controls Bar: Search & Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {/* Search Input */}
          <div className="md:col-span-2 relative">
            <input
              type="text"
              placeholder="Search by title, record code SGL-..., creator, keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          </div>

          {/* Type Selector */}
          <div>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="ALL">All Categories</option>
              <option value="photography">Photography</option>
              <option value="digital_art">Digital Art</option>
              <option value="illustration">Illustration</option>
              <option value="document">Document</option>
              <option value="3d_design">3D Design</option>
            </select>
          </div>

          {/* Sort Selector */}
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="NEWEST">Newest Registrations</option>
              <option value="MOST_VERIFIED">Most Verifications</option>
              <option value="MOST_VIEWED">Most Viewed</option>
            </select>
          </div>
        </div>

        {/* Quick Filter Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800 text-[11px]">
          <span className="text-slate-500 font-medium mr-2">License:</span>
          {[
            { label: 'All', val: 'ALL' },
            { label: 'All Rights Reserved', val: 'ALL_RIGHTS_RESERVED' },
            { label: 'CC BY-NC 4.0', val: 'CC_BY_NC_4.0' },
            { label: 'CC BY 4.0', val: 'CC_BY_4.0' }
          ].map((tag) => (
            <button
              key={tag.val}
              onClick={() => setSelectedLicense(tag.val)}
              className={`px-2.5 py-1 rounded-md font-mono transition-colors ${
                selectedLicense === tag.val
                  ? 'bg-indigo-600 text-white font-semibold'
                  : 'bg-slate-950 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {tag.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      {filteredWorks.length === 0 ? (
        <div className="p-12 text-center bg-slate-900 border border-slate-800 rounded-2xl space-y-3">
          <p className="text-sm font-semibold text-slate-300">No matching works found.</p>
          <p className="text-xs text-slate-500">Try adjusting your keywords or category/license filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorks.map((work) => (
            <div
              key={work.id}
              onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
              className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
            >
              <div className="relative aspect-4/3 bg-slate-950 overflow-hidden">
                <img
                  src={work.watermarkedUrl || work.thumbnailUrl}
                  alt={work.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-indigo-300 border border-slate-800 font-semibold shadow-md">
                  {work.registryNumber}
                </div>
                <div className="absolute top-3 right-3 bg-slate-950/90 text-slate-300 px-2 py-0.5 rounded text-[10px] font-mono border border-slate-800 uppercase">
                  {work.workType}
                </div>
                <div className="absolute bottom-3 right-3 bg-emerald-950/90 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-mono border border-emerald-500/30 flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3" />
                  <span>VERIFIED</span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div>
                  <h3 className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors truncate">
                    {work.title}
                  </h3>
                  <p className="text-xs text-slate-400 flex items-center space-x-1 mt-1">
                    <span>Creator:</span>
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(`/@${work.creatorHandle}`);
                      }}
                      className="font-semibold text-slate-200 hover:text-indigo-400 hover:underline"
                    >
                      @{work.creatorHandle}
                    </span>
                  </p>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {work.description}
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>SHA: {work.fingerprints.sha256.substring(0, 10)}...</span>
                  <span className="text-indigo-400 hover:underline flex items-center space-x-1">
                    <span>Record Page</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
