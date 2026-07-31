import React, { useState } from 'react';
import { CreatorProfile, Work, JournalPost } from '../types';
import { ShieldCheck, MapPin, Globe, Facebook, Instagram, Twitter, Linkedin, ExternalLink, Calendar, Users, Grid, BookOpen, CheckCircle2, UserPlus, UserCheck } from 'lucide-react';

interface ProfilePageProps {
  profile: CreatorProfile;
  works: Work[];
  posts: JournalPost[];
  onNavigate: (path: string) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ profile, works, posts, onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'WORKS' | 'JOURNAL'>('WORKS');
  const [isFollowing, setIsFollowing] = useState(false);

  const creatorWorks = works.filter((w) => w.creatorHandle.toLowerCase() === profile.handle.toLowerCase());
  const creatorPosts = posts.filter((p) => p.creatorHandle.toLowerCase() === profile.handle.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Cover & Profile Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        {/* Cover Image */}
        <div className="h-48 sm:h-64 bg-slate-950 relative">
          <img
            src={profile.coverUrl}
            alt={profile.displayName}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
        </div>

        {/* Profile Details Header */}
        <div className="px-6 sm:px-8 pb-8 relative -mt-16 sm:-mt-20 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
            <img
              src={profile.avatarUrl}
              alt={profile.displayName}
              className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover ring-4 ring-slate-900 shadow-2xl bg-slate-950"
            />
            <div className="space-y-1.5">
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">{profile.displayName}</h1>
                <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-300 text-[10px] font-mono font-bold border border-indigo-500/30">
                  <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{profile.verificationLevel}</span>
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">@{profile.handle}</p>
              {profile.legalName && (
                <p className="text-xs text-slate-500">Tên pháp lý đăng ký: <strong className="text-slate-300">{profile.legalName}</strong></p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3 w-full md:w-auto">
            <button
              onClick={() => setIsFollowing(!isFollowing)}
              className={`w-full md:w-auto px-5 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                isFollowing
                  ? 'bg-slate-800 text-slate-200 border border-slate-700'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30'
              }`}
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>Đã Theo Dõi</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Theo Dõi Creator</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bio & Social Bar */}
        <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-400">
          <div className="md:col-span-2 space-y-3">
            <p className="leading-relaxed text-slate-300">{profile.bio}</p>
            <div className="flex items-center space-x-4 text-[11px] text-slate-500 font-mono">
              <span className="flex items-center space-x-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{profile.location}</span>
              </span>
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Tham gia: {new Date(profile.joinedAt).toLocaleDateString('vi-VN')}</span>
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-2">
            <span className="text-[10px] font-mono uppercase text-slate-500 font-bold block">Mạng Xã Hội Đã Xác Minh (sameAs):</span>
            <div className="flex flex-wrap items-center gap-2">
              {profile.socialLinks.website && (
                <a
                  href={profile.socialLinks.website}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
              {profile.socialLinks.facebook && (
                <a
                  href={profile.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {profile.socialLinks.instagram && (
                <a
                  href={profile.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {profile.socialLinks.x && (
                <a
                  href={profile.socialLinks.x}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Switcher */}
      <div className="flex items-center space-x-4 border-b border-slate-800 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('WORKS')}
          className={`flex items-center space-x-2 py-2 px-1 transition-colors border-b-2 ${
            activeTab === 'WORKS' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>Tác Phẩm Đã Đăng Ký ({creatorWorks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('JOURNAL')}
          className={`flex items-center space-x-2 py-2 px-1 transition-colors border-b-2 ${
            activeTab === 'JOURNAL' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Nhật Ký & Bài Viết ({creatorPosts.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'WORKS' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {creatorWorks.length === 0 ? (
            <p className="col-span-full py-12 text-center text-xs text-slate-500 bg-slate-900 rounded-xl border border-slate-800">
              Tác giả chưa đăng ký tác phẩm nào công khai.
            </p>
          ) : (
            creatorWorks.map((work) => (
              <div
                key={work.id}
                onClick={() => onNavigate(`/registry/${work.registryNumber}`)}
                className="bg-slate-900 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 flex flex-col justify-between"
              >
                <div className="relative aspect-4/3 bg-slate-950 overflow-hidden">
                  <img
                    src={work.watermarkedUrl || work.thumbnailUrl}
                    alt={work.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/90 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-mono text-indigo-300 border border-slate-800 font-semibold shadow-md">
                    {work.registryNumber}
                  </div>
                  <div className="absolute bottom-3 right-3 bg-emerald-950/90 text-emerald-300 px-2 py-0.5 rounded text-[10px] font-mono border border-emerald-500/30 flex items-center space-x-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>VERIFIED</span>
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-bold text-white text-sm group-hover:text-indigo-300 transition-colors truncate">
                    {work.title}
                  </h3>
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
                    <span>{work.license}</span>
                    <span className="text-indigo-400 hover:underline">Chi Tiết</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'JOURNAL' && (
        <div className="space-y-6">
          {creatorPosts.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-500 bg-slate-900 rounded-xl border border-slate-800">
              Tác giả chưa có bài viết nhật ký nào.
            </p>
          ) : (
            creatorPosts.map((post) => (
              <article key={post.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h2 className="text-xl font-bold text-white">{post.title}</h2>
                <p className="text-xs text-slate-400 font-mono">Đăng ngày: {new Date(post.publishedAt).toLocaleDateString('vi-VN')} • {post.readTimeMinutes} phút đọc</p>
                <p className="text-xs text-slate-300 leading-relaxed">{post.excerpt}</p>
                <div className="prose prose-invert max-w-none text-xs text-slate-300 whitespace-pre-wrap pt-2 border-t border-slate-800">
                  {post.content}
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
};
