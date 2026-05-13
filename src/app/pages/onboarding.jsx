'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { Check } from 'lucide-react';

const niches = ['Fashion', 'Sport', 'Food', 'Beauty', 'Music', 'Tech', 'Travel', 'Gaming'];
const socialPlatforms = ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Twitter/X', 'LinkedIn', 'Twitch', 'Other'];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '', industry: '', website: '', companySize: '', businessRegNumber: '', country: '',
    displayName: '', handle: '', selectedNiches: [], followerCount: '', bio: '', socialPlatforms: [], socialUrl: '',
    targetNiches: [], minBudget: 500, available: true,
  });

  // Check for Instagram auth data on mount
  useEffect(() => {
    const userData = localStorage.getItem('matcha_user');
    const authMethod = localStorage.getItem('matcha_auth_method');

    if (userData && authMethod === 'instagram') {
      const user = JSON.parse(userData);
      setUserType(user.userType);
      setFormData(prev => ({
        ...prev,
        displayName: user.name || '',
        socialPlatforms: user.connectedPlatforms || ['Instagram'],
        socialUrl: user.socialUrl || user.username || '',
      }));
    }
  }, []);

  const handleNext = () => { if (step < 4) setStep(step + 1); };
  const handleBack = () => { if (step > 1) setStep(step - 1); };
  const handleComplete = () => { navigate(userType === 'brand' ? '/dashboard' : '/creator'); };
  const toggleSelection = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter((v) => v !== value) : [...prev[field], value],
    }));
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center py-12 px-8">
      <div className="text-3xl mb-8" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
        <span style={{ color: '#3d6b45' }}>mat</span><span style={{ color: '#c084fc' }}>cha</span>
      </div>
      <div className="flex items-center gap-2 mb-12">
        {[1, 2, 3, 4].map((s, i) => (
          <div key={s} className="flex items-center">
            <div className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{ background: s < step ? '#3d6b45' : s === step ? '#3d6b45' : '#f0f0ed', color: s <= step ? 'white' : '#9ca3af' }}>
              {s < step ? <Check size={16} /> : <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', fontWeight: 500 }}>{s}</span>}
            </div>
            {i < 3 && <div className="w-12 h-px bg-[#e5e7eb] mx-1" />}
          </div>
        ))}
      </div>

      <div className="w-full max-w-[800px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }} className="text-center">
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// step 01</div>
              <h2 className="text-4xl mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>Who are you?</h2>
              <p className="mb-12" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, color: '#6b7280', fontSize: '15px' }}>
                Choose your role to get started with Matcha
              </p>
              <div className="grid grid-cols-2 gap-6 max-w-[600px] mx-auto mb-8">
                <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} onClick={() => setUserType('brand')} className="p-8 cursor-pointer transition-all"
                  style={{ background: userType === 'brand' ? '#f0fdf4' : 'white', border: userType === 'brand' ? '2px solid #3d6b45' : '1px solid #e5e7eb' }}>
                  <div className="text-4xl mb-4">🏢</div>
                  <h3 className="text-xl mb-3" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>I'm a Brand</h3>
                  <p className="mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '13px', color: '#6b7280', lineHeight: 1.6 }}>
                    I need content creators for my campaigns
                  </p>
                  <ul className="space-y-2 text-left mb-4">
                    {['Post campaigns with real budgets', 'Browse matched creators', 'Chat only on mutual match'].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span style={{ color: '#3d6b45' }}>—</span>
                        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#111827' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="inline-block px-3 py-1 rounded-full"
                    style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Mono, monospace', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    for businesses
                  </div>
                </motion.div>
                <motion.div whileHover={{ y: -4 }} whileTap={{ scale: 0.98 }} onClick={() => setUserType('creator')} className="p-8 cursor-pointer transition-all"
                  style={{ background: userType === 'creator' ? '#111318' : '#111318', border: userType === 'creator' ? '2px solid #c084fc' : '1px solid #1e2028' }}>
                  <div className="text-4xl mb-4">✨</div>
                  <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>I'm a Creator</h3>
                  <p className="mb-4" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, fontSize: '13px', color: '#8a8f9e', lineHeight: 1.6 }}>
                    I want to find paid brand deals
                  </p>
                  <ul className="space-y-2 text-left mb-4">
                    {['See full payout before swiping', 'Swipe through brand campaigns', 'Chat only when both say yes'].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span style={{ color: '#c084fc' }}>—</span>
                        <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#c4c9d4' }}>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="inline-block px-3 py-1 rounded-full"
                    style={{ background: '#2a1f3f', color: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    for creators
                  </div>
                </motion.div>
              </div>
              <button onClick={handleNext} disabled={!userType} className="w-full max-w-[600px] px-8 py-4 rounded transition-all"
                style={{
                  background: userType ? '#111827' : '#f0f0ed', color: userType ? 'white' : '#9ca3af', fontFamily: 'DM Mono, monospace', fontSize: '13px',
                  textTransform: 'uppercase', letterSpacing: '0.1em', cursor: userType ? 'pointer' : 'not-allowed'
                }}>
                next →
              </button>
            </motion.div>
          )}

          {step === 2 && userType === 'brand' && (
            <motion.div key="step2-brand" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
              <div className="uppercase tracking-[0.15em] mb-2 text-center" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// step 02</div>
              <h2 className="text-3xl mb-12 text-center" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>Tell us about your brand</h2>
              <div className="max-w-[480px] mx-auto space-y-4">
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Company Name</label>
                  <input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} placeholder="e.g. Nike"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Industry</label>
                  <select value={formData.industry} onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <option value="">Select industry</option>
                    {['fashion', 'beauty', 'sport', 'food', 'tech', 'music', 'other'].map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Business Registration Number</label>
                  <input type="text" value={formData.businessRegNumber} onChange={(e) => setFormData({ ...formData, businessRegNumber: e.target.value })} placeholder="e.g. 123456789"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Country</label>
                  <select value={formData.country} onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <option value="">Select country</option>
                    {['United States', 'United Kingdom', 'Canada', 'Australia', 'Germany', 'France', 'Spain', 'Italy', 'Netherlands', 'Sweden', 'Japan', 'Singapore', 'UAE', 'Other'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <button onClick={handleBack} className="px-6 py-3 bg-white border border-[#e5e7eb] rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>back</button>
                  <button onClick={handleNext} className="px-6 py-3 bg-[#111827] text-white rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>next →</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && userType === 'creator' && (
            <motion.div key="step2-creator" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
              <div className="uppercase tracking-[0.15em] mb-2 text-center" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// step 02</div>
              <h2 className="text-3xl mb-12 text-center" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>Set up your creator profile</h2>
              <div className="max-w-[480px] mx-auto space-y-4">
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Display Name</label>
                  <input type="text" value={formData.displayName} onChange={(e) => setFormData({ ...formData, displayName: e.target.value })} placeholder="Your name"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Social Platforms</label>
                  <div className="flex flex-wrap gap-2">
                    {socialPlatforms.map((platform) => (
                      <button key={platform} onClick={() => toggleSelection('socialPlatforms', platform)} className="px-3 py-1 rounded-full transition-all"
                        style={{
                          background: formData.socialPlatforms.includes(platform) ? '#3d6b45' : 'white', color: formData.socialPlatforms.includes(platform) ? 'white' : '#6b7280',
                          border: `1px solid ${formData.socialPlatforms.includes(platform) ? '#3d6b45' : '#e5e7eb'}`, fontFamily: 'DM Mono, monospace', fontSize: '10px', textTransform: 'uppercase'
                        }}>
                        {platform}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Profile URL or Handle</label>
                  <input type="text" value={formData.socialUrl} onChange={(e) => setFormData({ ...formData, socialUrl: e.target.value })}
                    placeholder="e.g. @username or https://instagram.com/username"
                    className="w-full px-4 py-3 border border-[#e5e7eb] rounded focus:border-[#3d6b45] focus:outline-none" style={{ fontFamily: 'DM Sans, sans-serif' }} />
                </div>
                <div>
                  <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>Niche</label>
                  <div className="flex flex-wrap gap-2">
                    {niches.map((niche) => (
                      <button key={niche} onClick={() => toggleSelection('selectedNiches', niche)} className="px-3 py-1 rounded-full transition-all"
                        style={{
                          background: formData.selectedNiches.includes(niche) ? '#3d6b45' : 'white', color: formData.selectedNiches.includes(niche) ? 'white' : '#6b7280',
                          border: `1px solid ${formData.selectedNiches.includes(niche) ? '#3d6b45' : '#e5e7eb'}`, fontFamily: 'DM Mono, monospace', fontSize: '10px', textTransform: 'uppercase'
                        }}>
                        {niche}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <button onClick={handleBack} className="px-6 py-3 bg-white border border-[#e5e7eb] rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>back</button>
                  <button onClick={handleNext} className="px-6 py-3 bg-[#111827] text-white rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>next →</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -20, opacity: 0 }}>
              <div className="uppercase tracking-[0.15em] mb-2 text-center" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// step 03</div>
              <h2 className="text-3xl mb-12 text-center" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>Almost there.</h2>
              <div className="max-w-[600px] mx-auto space-y-6">
                <div>
                  <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                    {userType === 'brand' ? 'Target Creator Niches' : 'Preferred Brand Types'}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {niches.map((niche) => (
                      <button key={niche} onClick={() => toggleSelection('targetNiches', niche)} className="px-3 py-1 rounded-full transition-all"
                        style={{
                          background: formData.targetNiches.includes(niche) ? '#3d6b45' : 'white', color: formData.targetNiches.includes(niche) ? 'white' : '#6b7280',
                          border: `1px solid ${formData.targetNiches.includes(niche) ? '#3d6b45' : '#e5e7eb'}`, fontFamily: 'DM Mono, monospace', fontSize: '10px', textTransform: 'uppercase'
                        }}>
                        {niche}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-8">
                  <button onClick={handleBack} className="px-6 py-3 bg-white border border-[#e5e7eb] rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>back</button>
                  <button onClick={handleNext} className="px-6 py-3 bg-[#111827] text-white rounded"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', textTransform: 'uppercase' }}>next →</button>
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="relative w-32 h-32 mx-auto mb-8">
                <div className="absolute inset-4 rounded-full flex items-center justify-center" style={{ background: '#3d6b45' }}>
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }} className="text-4xl text-white"
                    style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>✓</motion.span>
                </div>
              </motion.div>
              <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="text-5xl mb-3"
                style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>You're in.</motion.h2>
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="mb-6"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, color: '#9ca3af', fontSize: '15px' }}>Welcome to Matcha</motion.p>
              <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} className="max-w-[320px] mx-auto space-y-3">
                <button onClick={handleComplete} className="w-full px-8 py-4 rounded text-white"
                  style={{ background: userType === 'brand' ? '#3d6b45' : '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {userType === 'brand' ? 'go to dashboard →' : 'explore deals →'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}