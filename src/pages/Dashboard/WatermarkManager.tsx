import React, { useState } from 'react';
import { Sparkles, Plus, Check, Save, Copy } from 'lucide-react';
import { WatermarkPreset } from '../../types';
import { getStoredWatermarkPresets, saveWatermarkPreset } from '../../utils/storage';

export const WatermarkManager: React.FC = () => {
  const [presets, setPresets] = useState<WatermarkPreset[]>(getStoredWatermarkPresets());
  const [selectedPreset, setSelectedPreset] = useState<WatermarkPreset>(presets[0]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = () => {
    const updated = saveWatermarkPreset(selectedPreset);
    setPresets(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleCreateNew = () => {
    const newP: WatermarkPreset = {
      id: `wm-${Date.now()}`,
      name: `Mẫu Watermark Mới #${presets.length + 1}`,
      text: 'PROTECTED COPYRIGHT © 2026',
      position: 'bottom-right',
      opacity: 0.75,
      fontSize: 26,
      color: '#FFFFFF',
      tilePattern: false,
      includeRegistryNumber: true,
      includeQRCode: false
    };
    const updated = saveWatermarkPreset(newP);
    setPresets(updated);
    setSelectedPreset(newP);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Quản Lý Watermark Presets</h1>
          <p className="text-xs text-slate-400">Tùy chỉnh các mẫu dấu mờ tự động đóng lên tác phẩm public.</p>
        </div>
        <button
          onClick={handleCreateNew}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/20 transition-all flex items-center space-x-1.5"
        >
          <Plus className="w-4 h-4" />
          <span>Tạo Mẫu Mới</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Preset Selector & Editor */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
          <div>
            <label className="block text-slate-400 font-mono text-[10px] uppercase font-bold mb-1">
              Chọn Mẫu Presets:
            </label>
            <select
              value={selectedPreset.id}
              onChange={(e) => {
                const found = presets.find(p => p.id === e.target.value);
                if (found) setSelectedPreset(found);
              }}
              className="w-full px-3.5 py-2 text-xs bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              {presets.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 font-medium mb-1">Tên Mẫu:</label>
              <input
                type="text"
                value={selectedPreset.name}
                onChange={(e) => setSelectedPreset({ ...selectedPreset, name: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-medium mb-1">Nội Dung Văn Bản Watermark:</label>
              <input
                type="text"
                value={selectedPreset.text}
                onChange={(e) => setSelectedPreset({ ...selectedPreset, text: e.target.value })}
                className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-medium mb-1">Vị trí hiển thị:</label>
                <select
                  value={selectedPreset.position}
                  onChange={(e) => setSelectedPreset({ ...selectedPreset, position: e.target.value as any })}
                  className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="bottom-right">Góc Dưới Phải (Bottom-Right)</option>
                  <option value="center">Chính Giữa (Center)</option>
                  <option value="bottom-left">Góc Dưới Trái (Bottom-Left)</option>
                  <option value="top-right">Góc Trên Phải (Top-Right)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-medium mb-1">Độ Trong Suốt (Opacity): {Math.round(selectedPreset.opacity * 100)}%</label>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={selectedPreset.opacity}
                  onChange={(e) => setSelectedPreset({ ...selectedPreset, opacity: parseFloat(e.target.value) })}
                  className="w-full accent-indigo-500 mt-2"
                />
              </div>
            </div>

            <div className="pt-2 space-y-2">
              <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPreset.tilePattern}
                  onChange={(e) => setSelectedPreset({ ...selectedPreset, tilePattern: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
                />
                <span>Họa tiết lặp chéo chéo toàn ảnh (Anti-AI Tiled Pattern)</span>
              </label>

              <label className="flex items-center space-x-2 text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedPreset.includeRegistryNumber}
                  onChange={(e) => setSelectedPreset({ ...selectedPreset, includeRegistryNumber: e.target.checked })}
                  className="rounded bg-slate-950 border-slate-800 text-indigo-600 focus:ring-0"
                />
                <span>Đính kèm Mã Đăng Ký (VD: • SGL-8RHXK4-2026)</span>
              </label>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={handleSave}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center space-x-1.5"
            >
              {savedSuccess ? <Check className="w-4 h-4 text-emerald-400" /> : <Save className="w-4 h-4" />}
              <span>{savedSuccess ? 'Đã Lưu Mẫu Watermark' : 'Lưu Cấu Hình Mẫu'}</span>
            </button>
          </div>
        </div>

        {/* Live Preview Screen */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Mô Phỏng Trực Tiếp Trên Canvas</span>
          </h2>

          <div className="bg-slate-950 rounded-xl overflow-hidden p-4 relative flex items-center justify-center min-h-[300px]">
            <div className="relative overflow-hidden rounded-lg border border-slate-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800"
                alt="Sample"
                className="w-full h-auto object-cover max-h-[320px]"
              />

              {/* Live Overlay Simulation */}
              <div
                className="absolute inset-0 pointer-events-none flex items-center justify-center"
                style={{
                  opacity: selectedPreset.opacity
                }}
              >
                {selectedPreset.tilePattern ? (
                  <div className="w-full h-full rotate-[-25deg] flex flex-wrap items-center justify-center gap-12 font-mono font-bold text-white text-xs opacity-75">
                    {Array(20).fill(selectedPreset.text + (selectedPreset.includeRegistryNumber ? ' • SGL-DEMO-2026' : '')).map((txt, idx) => (
                      <span key={idx} className="drop-shadow-md">{txt}</span>
                    ))}
                  </div>
                ) : (
                  <div className={`absolute p-4 font-mono font-bold text-white text-xs drop-shadow-lg ${
                    selectedPreset.position === 'center' ? 'inset-0 flex items-center justify-center' :
                    selectedPreset.position === 'bottom-right' ? 'bottom-4 right-4 bg-black/40 px-3 py-1.5 rounded' :
                    selectedPreset.position === 'bottom-left' ? 'bottom-4 left-4 bg-black/40 px-3 py-1.5 rounded' :
                    'top-4 right-4 bg-black/40 px-3 py-1.5 rounded'
                  }`}>
                    {selectedPreset.text} {selectedPreset.includeRegistryNumber && '• SGL-DEMO-2026'}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
