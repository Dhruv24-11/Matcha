'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TiltCard from './tilt-card';
import SwipeCard from './swipe-card';

export default function DualSide() {
  const [activeTab, setActiveTab] = useState('brand');

  return (
    <div className="bg-[#fafafa] py-24 px-12" id="brands">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-16">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280' }}>
            // your side
          </div>
          <h2 className="text-6xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.93, color: '#111827' }}>
            your side. your rules.
          </h2>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('brand')}
            className="px-6 py-3 rounded-lg transition-all"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              background: activeTab === 'brand' ? '#111827' : 'white',
              color: activeTab === 'brand' ? 'white' : '#6b7280',
              border: activeTab === 'brand' ? 'none' : '1px solid #e5e7eb',
            }}
          >
            brand side
          </button>
          <button
            onClick={() => setActiveTab('creator')}
            className="px-6 py-3 rounded-lg transition-all"
            style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '12px',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              background: activeTab === 'creator' ? '#c084fc' : 'white',
              color: activeTab === 'creator' ? '#0d0d0d' : '#6b7280',
              border: activeTab === 'creator' ? 'none' : '1px solid #e5e7eb',
            }}
          >
            creator side
          </button>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'brand' ? (
            <motion.div
              key="brand"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-[#e5e7eb] rounded-xl p-12 grid grid-cols-2 gap-12"
            >
              <div>
                <h3 className="text-4xl mb-6" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                  Find the right creator.{' '}
                  <span style={{ color: '#3d6b45' }}>Fast.</span>
                </h3>
                <p className="mb-8 text-[15px]" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, lineHeight: 1.85, color: '#6b7280' }}>
                  Stop scrolling through endless DMs. Post your campaign, set your budget, and let creators come to you. Only chat with creators who actually want to work with you.
                </p>
                <ul className="space-y-3">
                  {['Post campaigns in 2 minutes', 'Set exact budgets & deliverables', 'Only matched creators can message', 'Track all campaigns in one dashboard'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span style={{ color: '#3d6b45', fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>—</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.8, color: '#111827' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <TiltCard>
                  <div className="bg-white border border-[#e5e7eb] rounded-lg p-6 shadow-md">
                    <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#6b7280' }}>
                      campaign #024
                    </div>
                    <h4 className="text-xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                      Nike Running 2025
                    </h4>
                    <p className="text-sm mb-3" style={{ fontFamily: 'DM Sans, sans-serif', color: '#6b7280' }}>
                      3 Instagram posts, 1 Reel
                    </p>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-[#a3c4a8] rounded-full text-xs" style={{ fontFamily: 'DM Mono, monospace' }}>
                        $4,200
                      </span>
                      <span className="px-3 py-1 bg-[#f0f0ed] rounded-full text-xs" style={{ fontFamily: 'DM Mono, monospace' }}>
                        3 matches
                      </span>
                    </div>
                  </div>
                </TiltCard>

                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'active', value: '12', color: '#3d6b45' },
                    { label: 'matched', value: '4', color: '#c084fc' },
                    { label: 'spent', value: '$18k', color: '#111827' },
                  ].map((stat, i) => (
                    <TiltCard key={i}>
                      <div className="bg-white border border-[#e5e7eb] rounded-lg p-4 text-center">
                        <div className="text-2xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: stat.color }}>
                          {stat.value}
                        </div>
                        <div className="uppercase tracking-[0.1em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#6b7280' }}>
                          {stat.label}
                        </div>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="creator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0d0d0d] border border-[#2c2c2e] rounded-xl p-12 grid grid-cols-2 gap-12"
              id="creators"
            >
              <div>
                <h3 className="text-4xl mb-6 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                  See the money{' '}
                  <span style={{ color: '#34d399' }}>first.</span>
                </h3>
                <p className="mb-8 text-[15px]" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, lineHeight: 1.85, color: '#9ca3af' }}>
                  No more guessing. Every campaign shows exact payout before you swipe. Accept deals that match your rate, skip the rest. Chat only opens when it's mutual.
                </p>
                <ul className="space-y-3">
                  {['See full payout upfront', 'Swipe yes or no in seconds', 'No awkward rate negotiations', 'Chat unlocks only on mutual match'].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span style={{ color: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>—</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.8, color: '#e5e7eb' }}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <SwipeCard />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
