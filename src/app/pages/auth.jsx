'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { Instagram, Mail, Lock, User, Eye, EyeOff, Building2, Globe, Hash, Briefcase } from 'lucide-react';

const niches = ['Fashion', 'Sport', 'Food', 'Beauty', 'Music', 'Tech', 'Travel', 'Gaming'];
const socialPlatforms = ['Instagram', 'TikTok', 'YouTube', 'Twitch', 'Twitter/X', 'LinkedIn'];
const industries = ['Fashion & Apparel', 'Food & Beverage', 'Beauty & Cosmetics', 'Technology', 'Sports & Fitness', 'Travel & Hospitality', 'Entertainment', 'Gaming', 'Health & Wellness', 'Home & Lifestyle'];

// Platform icons mapping
const platformIcons = {
  'Instagram': Instagram,
  'TikTok': () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
    </svg>
  ),
  'YouTube': () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  'Twitch': () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>
    </svg>
  ),
  'Twitter/X': () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  ),
  'LinkedIn': () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
};

export default function Auth() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('login'); // 'login' or 'signup'
  const [signupStep, setSignupStep] = useState(1); // Step 1: Choose type, Step 2: Fill details
  const [showPassword, setShowPassword] = useState(false);
  const [userType, setUserType] = useState('brand'); // 'brand' or 'creator'
  const [formData, setFormData] = useState({
    // Common fields
    email: '',
    password: '',
    // Brand fields
    brandName: '',
    businessRegNumber: '',
    industry: '',
    country: '',
    targetNiches: [],
    // Creator fields
    displayName: '',
    socialPlatforms: [],
    platformUrls: {}, // Store URLs for each platform
    selectedNiches: [],
    preferredIndustries: [],
  });
  const [loading, setLoading] = useState(false);

  const toggleSelection = (field, value) => {
    setFormData((prev) => {
      const newValue = {
        ...prev,
        [field]: prev[field].includes(value) 
          ? prev[field].filter((v) => v !== value) 
          : [...prev[field], value],
      };
      
      // If deselecting a social platform, remove its URL
      if (field === 'socialPlatforms' && prev[field].includes(value)) {
        const newPlatformUrls = { ...prev.platformUrls };
        delete newPlatformUrls[value];
        newValue.platformUrls = newPlatformUrls;
      }
      
      return newValue;
    });
  };

  const updatePlatformUrl = (platform, url) => {
    setFormData(prev => ({
      ...prev,
      platformUrls: {
        ...prev.platformUrls,
        [platform]: url,
      },
    }));
  };

  // Instagram OAuth for Creators
  const handleInstagramAuth = () => {
    setLoading(true);
    // Simulate OAuth flow
    setTimeout(() => {
      const mockInstagramUser = {
        id: 'ig_' + Math.random().toString(36).substr(2, 9),
        name: 'Instagram User',
        email: 'user@instagram.com',
        username: '@instagramuser',
        profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=instagram',
        authMethod: 'instagram',
        userType: 'creator',
      };
      
      // Pre-fill form with Instagram data
      setFormData(prev => ({
        ...prev,
        displayName: mockInstagramUser.name,
        email: mockInstagramUser.email,
        profileUrl: mockInstagramUser.username,
        socialPlatforms: ['Instagram'],
      }));
      
      setLoading(false);
      setSignupStep(2); // Move to details step
    }, 1500);
  };

  // Traditional Login
  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const user = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        email: formData.email,
        authMethod: 'email',
        userType: userType,
      };
      
      localStorage.setItem('matcha_user', JSON.stringify(user));
      setLoading(false);
      
      // Navigate based on user type
      if (user.userType === 'brand') {
        navigate('/dashboard');
      } else {
        navigate('/creator');
      }
    }, 1000);
  };

  // Complete Signup
  const handleSignupComplete = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const user = {
        id: 'user_' + Math.random().toString(36).substr(2, 9),
        ...formData,
        userType: userType,
        authMethod: userType === 'creator' && formData.socialPlatforms.includes('Instagram') ? 'instagram' : 'email',
      };
      
      localStorage.setItem('matcha_user', JSON.stringify(user));
      setLoading(false);
      
      // Navigate based on user type
      if (userType === 'brand') {
        navigate('/dashboard');
      } else {
        navigate('/creator');
      }
    }, 1000);
  };

  const handleNextStep = () => {
    if (signupStep === 1) {
      setSignupStep(2);
    }
  };

  const handleBackStep = () => {
    if (signupStep === 2) {
      setSignupStep(1);
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center py-12 px-4 transition-colors duration-500"
      style={{ 
        background: userType === 'creator' ? '#0d0d0d' : 'white'
      }}
    >
      <div className="w-full max-w-[540px]">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            <span style={{ color: '#3d6b45' }}>mat</span>
            <span style={{ color: '#c084fc' }}>cha</span>
          </div>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280' }}>
            {mode === 'login' ? 'Welcome back' : 'Create your account'}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-2 p-1 mb-8 rounded-lg" style={{ background: userType === 'creator' ? '#1c1c1e' : '#f0f0ed' }}>
          <button
            onClick={() => {
              setMode('login');
              setSignupStep(1);
            }}
            className="flex-1 py-3 rounded-md transition-all"
            style={{
              background: mode === 'login' ? (userType === 'creator' ? '#25272f' : 'white') : 'transparent',
              color: mode === 'login' ? (userType === 'creator' ? 'white' : '#111827') : (userType === 'creator' ? '#666' : '#6b7280'),
              fontFamily: 'DM Mono, monospace',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: mode === 'login' ? 500 : 400,
            }}
          >
            Log In
          </button>
          <button
            onClick={() => {
              setMode('signup');
              setSignupStep(1);
            }}
            className="flex-1 py-3 rounded-md transition-all"
            style={{
              background: mode === 'signup' ? (userType === 'creator' ? '#25272f' : 'white') : 'transparent',
              color: mode === 'signup' ? (userType === 'creator' ? 'white' : '#111827') : (userType === 'creator' ? '#666' : '#6b7280'),
              fontFamily: 'DM Mono, monospace',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              fontWeight: mode === 'signup' ? 500 : 400,
            }}
          >
            Sign Up
          </button>
        </div>

        <AnimatePresence mode="wait">
          {/* LOGIN FLOW */}
          {mode === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* User Type Selection for Login */}
              <div className="mb-6">
                <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280', textTransform: 'uppercase' }}>
                  I am a
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setUserType('brand')}
                    className="p-4 rounded-lg transition-all text-left"
                    style={{
                      background: userType === 'brand' ? '#f0fdf4' : (userType === 'creator' ? '#1c1c1e' : 'white'),
                      border: userType === 'brand' ? '2px solid #3d6b45' : '1px solid #e5e7eb',
                      color: userType === 'creator' ? '#8a8f9e' : '#111827'
                    }}
                  >
                    <div className="text-2xl mb-2">🏢</div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 600 }}>Brand</div>
                  </button>
                  <button
                    onClick={() => setUserType('creator')}
                    className="p-4 rounded-lg transition-all text-left"
                    style={{
                      background: userType === 'creator' ? 'rgba(192, 132, 252, 0.2)' : (userType === 'creator' ? '#1c1c1e' : 'white'),
                      border: userType === 'creator' ? '2px solid #c084fc' : '1px solid #e5e7eb',
                      color: userType === 'creator' ? '#c084fc' : '#111827'
                    }}
                  >
                    <div className="text-2xl mb-2">✨</div>
                    <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 600 }}>Creator</div>
                  </button>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280', textTransform: 'uppercase' }}>
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      required
                      className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none transition-all"
                      style={{ 
                        fontFamily: 'DM Sans, sans-serif', 
                        fontSize: '14px',
                        background: userType === 'creator' ? '#1c1c1e' : 'white',
                        borderColor: userType === 'creator' ? '#2a2a2a' : '#e5e7eb',
                        color: userType === 'creator' ? 'white' : '#111827',
                        focusBorderColor: userType === 'creator' ? '#c084fc' : '#3d6b45'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280', textTransform: 'uppercase' }}>
                    Password
                  </label>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      required
                      className="w-full pl-12 pr-12 py-3 border rounded-lg focus:outline-none transition-all"
                      style={{ 
                        fontFamily: 'DM Sans, sans-serif', 
                        fontSize: '14px',
                        background: userType === 'creator' ? '#1c1c1e' : 'white',
                        borderColor: userType === 'creator' ? '#2a2a2a' : '#e5e7eb',
                        color: userType === 'creator' ? 'white' : '#111827'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2"
                      style={{ color: '#9ca3af' }}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: userType === 'creator' ? '#c084fc' : '#3d6b45' }} />
                    <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280' }}>
                      Remember me
                    </span>
                  </label>
                  <button
                    type="button"
                    style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: userType === 'creator' ? '#c084fc' : '#3d6b45' }}
                  >
                    Forgot password?
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-lg transition-all"
                  style={{
                    background: loading ? '#9ca3af' : (userType === 'creator' ? '#c084fc' : '#3d6b45'),
                    color: 'white',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '13px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    cursor: loading ? 'not-allowed' : 'pointer',
                  }}
                >
                  {loading ? 'Logging in...' : 'Log In'}
                </motion.button>
              </form>
            </motion.div>
          )}

          {/* SIGNUP FLOW */}
          {mode === 'signup' && (
            <motion.div
              key="signup"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* Step Indicator */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                    style={{ 
                      background: signupStep === 1 ? '#3d6b45' : '#e5e7eb',
                      color: signupStep === 1 ? 'white' : '#6b7280',
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '12px'
                    }}
                  >
                    1
                  </div>
                  <div className="w-12 h-0.5" style={{ background: signupStep === 2 ? '#3d6b45' : '#e5e7eb' }} />
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
                    style={{ 
                      background: signupStep === 2 ? '#3d6b45' : '#e5e7eb',
                      color: signupStep === 2 ? 'white' : '#6b7280',
                      fontFamily: 'DM Mono, monospace',
                      fontSize: '12px'
                    }}
                  >
                    2
                  </div>
                </div>
              </div>

              {/* STEP 1: Choose User Type */}
              {signupStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="mb-6">
                    <h3 className="text-center mb-2" style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: 700, color: userType === 'creator' ? 'white' : '#111827' }}>
                      I am a...
                    </h3>
                    <p className="text-center mb-6" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280' }}>
                      Choose your account type to get started
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button
                      onClick={() => setUserType('brand')}
                      className="p-6 rounded-xl transition-all text-center"
                      style={{
                        background: userType === 'brand' ? '#f0fdf4' : (userType === 'creator' ? '#1c1c1e' : 'white'),
                        border: userType === 'brand' ? '2px solid #3d6b45' : '1px solid #e5e7eb',
                      }}
                    >
                      <div className="text-4xl mb-3">🏢</div>
                      <div className="mb-2" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '18px', fontWeight: 600, color: userType === 'creator' ? '#8a8f9e' : '#111827' }}>Brand</div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: userType === 'creator' ? '#666' : '#6b7280' }}>
                        Find and collaborate with creators
                      </div>
                    </button>
                    <button
                      onClick={() => setUserType('creator')}
                      className="p-6 rounded-xl transition-all text-center"
                      style={{
                        background: userType === 'creator' ? 'rgba(192, 132, 252, 0.2)' : (userType === 'creator' ? '#1c1c1e' : 'white'),
                        border: userType === 'creator' ? '2px solid #c084fc' : '1px solid #e5e7eb',
                      }}
                    >
                      <div className="text-4xl mb-3">✨</div>
                      <div className="mb-2" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '18px', fontWeight: 600, color: userType === 'creator' ? '#c084fc' : '#111827' }}>Creator</div>
                      <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: userType === 'creator' ? '#8a8f9e' : '#6b7280' }}>
                        Get brand deals and collaborations
                      </div>
                    </button>
                  </div>

                  {/* Creator: Instagram OAuth Required */}
                  {userType === 'creator' && (
                    <div className="space-y-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleInstagramAuth}
                        disabled={loading}
                        className="w-full py-4 rounded-lg flex items-center justify-center gap-3 transition-all"
                        style={{
                          background: loading ? '#9ca3af' : '#c084fc',
                          color: 'white',
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '13px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          cursor: loading ? 'not-allowed' : 'pointer',
                        }}
                      >
                        <Instagram size={20} />
                        {loading ? 'Connecting...' : 'Continue with Instagram'}
                      </motion.button>
                      <p className="text-center" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#9ca3af' }}>
                        We use Instagram to verify your creator profile
                      </p>
                    </div>
                  )}

                  {/* Brand: Continue Button */}
                  {userType === 'brand' && (
                    <motion.button
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleNextStep}
                      className="w-full py-4 rounded-lg transition-all"
                      style={{
                        background: '#3d6b45',
                        color: 'white',
                        fontFamily: 'DM Mono, monospace',
                        fontSize: '13px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                      }}
                    >
                      Continue →
                    </motion.button>
                  )}
                </motion.div>
              )}

              {/* STEP 2: Fill Details */}
              {signupStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <form onSubmit={handleSignupComplete} className="space-y-5">
                    {/* BRAND FIELDS */}
                    {userType === 'brand' && (
                      <>
                        <div>
                          <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                            Brand Name
                          </label>
                          <div className="relative">
                            <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                            <input
                              type="text"
                              value={formData.brandName}
                              onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                              placeholder="Your brand name"
                              required
                              className="w-full pl-12 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                              style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                              Registration ID
                            </label>
                            <div className="relative">
                              <Hash size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                              <input
                                type="text"
                                value={formData.businessRegNumber}
                                onChange={(e) => setFormData({ ...formData, businessRegNumber: e.target.value })}
                                placeholder="Reg number"
                                required
                                className="w-full pl-12 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                                style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                              Country
                            </label>
                            <div className="relative">
                              <Globe size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                              <input
                                type="text"
                                value={formData.country}
                                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                placeholder="Country"
                                required
                                className="w-full pl-12 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                                style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                              />
                            </div>
                          </div>
                        </div>

                        <div>
                          <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                            Industry Type
                          </label>
                          <div className="relative">
                            <Briefcase size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                            <select
                              value={formData.industry}
                              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                              required
                              className="w-full pl-12 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none appearance-none"
                              style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                            >
                              <option value="">Select industry</option>
                              {industries.map((ind) => (
                                <option key={ind} value={ind}>{ind}</option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                            Target Creator Niches
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {niches.map((niche) => (
                              <button
                                key={niche}
                                type="button"
                                onClick={() => toggleSelection('targetNiches', niche)}
                                className="px-4 py-2 rounded-full transition-all"
                                style={{
                                  background: formData.targetNiches.includes(niche) ? '#3d6b45' : 'white',
                                  color: formData.targetNiches.includes(niche) ? 'white' : '#6b7280',
                                  border: `1px solid ${formData.targetNiches.includes(niche) ? '#3d6b45' : '#e5e7eb'}`,
                                  fontFamily: 'DM Mono, monospace',
                                  fontSize: '11px',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {niche}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                            <input
                              type="email"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="you@company.com"
                              required
                              className="w-full pl-12 pr-4 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                              style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>
                            Password
                          </label>
                          <div className="relative">
                            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              value={formData.password}
                              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                              placeholder="••••••••"
                              required
                              className="w-full pl-12 pr-12 py-3 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                              style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-4 top-1/2 -translate-y-1/2"
                              style={{ color: '#9ca3af' }}
                            >
                              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                          </div>
                        </div>
                      </>
                    )}

                    {/* CREATOR FIELDS */}
                    {userType === 'creator' && (
                      <>
                        <div>
                          <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#b8b9c0', textTransform: 'uppercase' }}>
                            Display Name
                          </label>
                          <div className="relative">
                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }} />
                            <input
                              type="text"
                              value={formData.displayName}
                              onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                              placeholder="Your name"
                              required
                              className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none"
                              style={{ 
                                fontFamily: 'DM Sans, sans-serif', 
                                fontSize: '14px',
                                background: '#1c1c1e',
                                borderColor: '#2a2a2a',
                                color: 'white'
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#b8b9c0', textTransform: 'uppercase' }}>
                            Social Platforms
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {socialPlatforms.map((platform) => (
                              <button
                                key={platform}
                                type="button"
                                onClick={() => toggleSelection('socialPlatforms', platform)}
                                className="px-4 py-2 rounded-full transition-all"
                                style={{
                                  background: formData.socialPlatforms.includes(platform) ? '#c084fc' : '#1c1c1e',
                                  color: formData.socialPlatforms.includes(platform) ? 'white' : '#8a8f9e',
                                  border: `1px solid ${formData.socialPlatforms.includes(platform) ? '#c084fc' : '#2a2a2a'}`,
                                  fontFamily: 'DM Mono, monospace',
                                  fontSize: '11px',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {platform}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Dynamic Platform URL Fields */}
                        {formData.socialPlatforms.length > 0 && (
                          <AnimatePresence mode="sync">
                            {formData.socialPlatforms.map((platform) => {
                              const IconComponent = platformIcons[platform];
                              return (
                                <motion.div
                                  key={platform}
                                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                  animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <label className="block mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#b8b9c0', textTransform: 'uppercase' }}>
                                    {platform} Handle
                                  </label>
                                  <div className="relative">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: '#9ca3af' }}>
                                      {typeof IconComponent === 'function' ? <IconComponent /> : <IconComponent size={18} />}
                                    </div>
                                    <input
                                      type="text"
                                      value={formData.platformUrls[platform] || ''}
                                      onChange={(e) => updatePlatformUrl(platform, e.target.value)}
                                      placeholder={`@username or ${platform} URL`}
                                      required
                                      className="w-full pl-12 pr-4 py-3 border rounded-lg focus:outline-none"
                                      style={{ 
                                        fontFamily: 'DM Sans, sans-serif', 
                                        fontSize: '14px',
                                        background: '#1c1c1e',
                                        borderColor: '#2a2a2a',
                                        color: 'white'
                                      }}
                                    />
                                  </div>
                                </motion.div>
                              );
                            })}
                          </AnimatePresence>
                        )}

                        <div>
                          <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#b8b9c0', textTransform: 'uppercase' }}>
                            Your Niche
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {niches.map((niche) => (
                              <button
                                key={niche}
                                type="button"
                                onClick={() => toggleSelection('selectedNiches', niche)}
                                className="px-4 py-2 rounded-full transition-all"
                                style={{
                                  background: formData.selectedNiches.includes(niche) ? '#c084fc' : '#1c1c1e',
                                  color: formData.selectedNiches.includes(niche) ? 'white' : '#8a8f9e',
                                  border: `1px solid ${formData.selectedNiches.includes(niche) ? '#c084fc' : '#2a2a2a'}`,
                                  fontFamily: 'DM Mono, monospace',
                                  fontSize: '11px',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {niche}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#b8b9c0', textTransform: 'uppercase' }}>
                            Preferred Brand Types
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {industries.slice(0, 8).map((ind) => (
                              <button
                                key={ind}
                                type="button"
                                onClick={() => toggleSelection('preferredIndustries', ind)}
                                className="px-4 py-2 rounded-full transition-all"
                                style={{
                                  background: formData.preferredIndustries.includes(ind) ? '#c084fc' : '#1c1c1e',
                                  color: formData.preferredIndustries.includes(ind) ? 'white' : '#8a8f9e',
                                  border: `1px solid ${formData.preferredIndustries.includes(ind) ? '#c084fc' : '#2a2a2a'}`,
                                  fontFamily: 'DM Mono, monospace',
                                  fontSize: '11px',
                                  textTransform: 'uppercase',
                                }}
                              >
                                {ind.split(' & ')[0]}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="button"
                        onClick={handleBackStep}
                        className="py-4 rounded-lg border border-[#e5e7eb] transition-all"
                        style={{
                          background: 'white',
                          color: '#111827',
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '13px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                        }}
                      >
                        ← Back
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="py-4 rounded-lg transition-all"
                        style={{
                          background: loading ? '#9ca3af' : '#111827',
                          color: 'white',
                          fontFamily: 'DM Mono, monospace',
                          fontSize: '13px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          cursor: loading ? 'not-allowed' : 'pointer',
                        }}
                      >
                        {loading ? 'Creating...' : 'Complete Signup'}
                      </motion.button>
                    </div>

                    <p className="text-center pt-2" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#9ca3af' }}>
                      By signing up, you agree to our{' '}
                      <a href="#" style={{ color: '#3d6b45' }}>Terms</a> and{' '}
                      <a href="#" style={{ color: '#3d6b45' }}>Privacy Policy</a>
                    </p>
                  </form>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <div className="mt-8 text-center">
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#6b7280' }}>
            {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
            <button
              onClick={() => {
                setMode(mode === 'login' ? 'signup' : 'login');
                setSignupStep(1);
              }}
              style={{ color: '#3d6b45', fontWeight: 600 }}
            >
              {mode === 'login' ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </div>

        {/* Social Proof */}
        {mode === 'signup' && signupStep === 1 && (
          <div className="mt-12 pt-8 border-t border-[#e5e7eb]">
            <div className="grid grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#3d6b45' }}>
                  10k+
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase' }}>
                  Creators
                </div>
              </div>
              <div>
                <div className="text-2xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#3d6b45' }}>
                  500+
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase' }}>
                  Brands
                </div>
              </div>
              <div>
                <div className="text-2xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#3d6b45' }}>
                  $2M+
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase' }}>
                  Paid Out
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}