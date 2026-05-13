'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

export default function PostCampaignModal({ onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    niche: '',
    contentType: '',
    budget: '',
    minFollowers: '',
    brief: '',
    deadline: '',
  });

  const handleNext = () => {
    if (step === 1) setStep(2);
  };

  const handleBack = () => {
    if (step === 2) setStep(1);
  };

  const handleLaunch = () => {
    // Handle campaign launch
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="bg-white max-w-[560px] w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#e5e7eb]">
          <div>
            <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
              // new campaign
            </div>
            <h2 className="text-2xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              Post a Campaign
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className="w-12 h-1 rounded"
                  style={{ background: s <= step ? '#3d6b45' : '#e5e7eb' }}
                />
              ))}
            </div>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded transition-colors">
              <X size={20} color="#6b7280" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="step1"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Campaign Title
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Nike Running 2025"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Niche
                    </label>
                    <select
                      value={formData.niche}
                      onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                    >
                      <option value="">Select niche</option>
                      <option value="fashion">Fashion</option>
                      <option value="sport">Sport</option>
                      <option value="food">Food</option>
                      <option value="beauty">Beauty</option>
                      <option value="music">Music</option>
                    </select>
                  </div>

                  <div>
                    <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Content Type
                    </label>
                    <select
                      value={formData.contentType}
                      onChange={(e) => setFormData({ ...formData, contentType: e.target.value })}
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                    >
                      <option value="">Select type</option>
                      <option value="reel">Instagram Reel</option>
                      <option value="tiktok">TikTok</option>
                      <option value="youtube">YouTube</option>
                      <option value="story">Story</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Budget
                    </label>
                    <input
                      type="text"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      placeholder="$4,200"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                    />
                  </div>

                  <div>
                    <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      Min Followers
                    </label>
                    <input
                      type="text"
                      value={formData.minFollowers}
                      onChange={(e) => setFormData({ ...formData, minFollowers: e.target.value })}
                      placeholder="500,000"
                      className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                      style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleNext}
                  className="w-full px-6 py-4 bg-[#111827] text-white rounded hover:bg-black transition-colors mt-6"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                >
                  next — add brief →
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Campaign Brief
                  </label>
                  <textarea
                    value={formData.brief}
                    onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                    placeholder="Describe your campaign goals, requirements, and any specific instructions..."
                    rows={5}
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors resize-none"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.6 }}
                  />
                </div>

                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Deadline
                  </label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none transition-colors"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                  />
                </div>

                {formData.title && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-[#f0fdf4] border border-[#bbf7d0] rounded">
                    <div className="w-2 h-2 rounded-full bg-[#3d6b45]" />
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#3d6b45' }}>
                      {formData.title} · {formData.niche} · {formData.budget}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <button
                    onClick={handleBack}
                    className="px-4 py-3 bg-white border border-[#e5e7eb] text-[#6b7280] rounded hover:bg-gray-50 transition-colors"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}
                  >
                    back
                  </button>
                  <button
                    onClick={handleLaunch}
                    className="col-span-2 px-6 py-3 bg-[#3d6b45] text-white rounded hover:bg-[#2d5535] transition-colors"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em' }}
                  >
                    launch campaign ✓
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
