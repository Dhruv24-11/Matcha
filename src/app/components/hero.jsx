'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import TiltCard from './tilt-card';
import SwipeCard from './swipe-card';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-white">
      {/* Dot grid background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, #d1d5db 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      
      <div className="relative max-w-[1100px] mx-auto px-12 py-24 grid grid-cols-2 gap-16 items-center min-h-screen">
        {/* Left Column */}
        <div className="flex flex-col gap-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#e5e7eb] rounded-full w-fit"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#3d6b45] flex-shrink-0"
            />
            <span className="uppercase tracking-[0.1em] whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 400 }}>
              v1.0 — now in beta
            </span>
          </motion.div>
          
          {/* Headline */}
          <div className="flex flex-col max-w-full overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[88px] leading-[0.93] overflow-hidden"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#111827', fontStretch: 'normal' }}
            >
              brands
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[88px] leading-[0.93] overflow-hidden"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#3d6b45', fontStretch: 'normal' }}
            >
              meet
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-[88px] leading-[0.93] overflow-hidden"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#c084fc', fontStretch: 'normal' }}
            >
              creators.
            </motion.h1>
          </div>
          
          {/* Body text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-[17px] max-w-full"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, lineHeight: 1.85, color: '#111827', wordBreak: 'normal', overflowWrap: 'break-word' }}
          >
            A hinge-style app where brands post campaigns with real budgets and creators swipe deals with full payout visibility. Chat unlocks only on a mutual match.
          </motion.p>
          
          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex border border-[#e5e7eb] rounded-lg overflow-hidden w-fit"
          >
            <button 
              className="px-8 py-4 text-white hover:bg-[#000]"
              style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}
              onClick={() => navigate('/dashboard')}
            >
              i'm a brand →
            </button>
            <button 
              className="px-8 py-4 text-[#0d0d0d] hover:brightness-110"
              style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '15px' }}
              onClick={() => navigate('/creator-dashboard')}
            >
              i'm a creator →
            </button>
          </motion.div>
          
          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex gap-8 mt-4"
          >
            <div>
              <div className="text-3xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                $21B+
              </div>
              <div className="uppercase tracking-[0.1em] text-[#6b7280] mt-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px' }}>
                market size
              </div>
            </div>
            <div>
              <div className="text-3xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                2-sided
              </div>
              <div className="uppercase tracking-[0.1em] text-[#6b7280] mt-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px' }}>
                marketplace
              </div>
            </div>
            <div>
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-3xl"
                style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}
              >
                0
              </motion.div>
              <div className="uppercase tracking-[0.1em] text-[#6b7280] mt-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px' }}>
                cold outreach
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Right Column - 3D Scene */}
        <div className="relative h-full flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full h-[600px]"
          >
            {/* Campaign Card - Top Left */}
            <div className="absolute top-0 left-0 w-[280px]">
              <TiltCard>
                <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-lg">
                  <div className="uppercase tracking-[0.15em] mb-3" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#6b7280' }}>
                    campaign #024
                  </div>
                  <h3 className="text-xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                    Nike Running 2025
                  </h3>
                  <p className="text-sm mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#6b7280', lineHeight: 1.6 }}>
                    3 Instagram posts, 1 Reel
                  </p>
                  <div className="flex gap-2 mb-4">
                    <span className="px-3 py-1 bg-[#a3c4a8] rounded-full text-xs" style={{ fontFamily: 'DM Mono, monospace', color: '#111827' }}>
                      $4,200
                    </span>
                    <span className="px-3 py-1 bg-[#f0f0ed] rounded-full text-xs" style={{ fontFamily: 'DM Mono, monospace', color: '#111827' }}>
                      3 matches
                    </span>
                  </div>
                  <button className="w-full px-4 py-2 bg-[#111827] text-white rounded-md text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    view →
                  </button>
                </div>
              </TiltCard>
            </div>
            
            {/* Swipe Card Stack - Center */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px]">
              <SwipeCard />
            </div>
            
            {/* Match Badge - Bottom Center */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="absolute bottom-0 left-1/2 -translate-x-1/2"
            >
              <div className="flex items-center gap-2 px-6 py-3 bg-[#0d0d0d] border border-[#34d399]/30 rounded-full">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-[#34d399]"
                />
                <span className="uppercase tracking-[0.1em] text-[#34d399]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px' }}>
                  chat unlocked — collab begins
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}