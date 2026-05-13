'use client';

import { motion } from 'motion/react';
import TiltCard from './tilt-card';

export default function MatchMoment() {
  return (
    <div className="bg-[#111827] py-24 px-12">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-16">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280' }}>
            // the match moment
          </div>
          <div className="flex gap-3">
            <h2 className="text-6xl text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.93 }}>
              when both say yes,
            </h2>
            <h2 className="text-6xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.93, color: '#34d399' }}>
              magic happens.
            </h2>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8">
          {/* Brand Card */}
          <TiltCard>
            <div className="bg-[#1c1c1e] border border-[#3d6b45]/30 rounded-xl p-8 w-[200px]">
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#3d6b45' }}>
                brand
              </div>
              <h4 className="text-xl mb-3 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                Nike
              </h4>
              <div className="text-xs text-gray-400" style={{ fontFamily: 'DM Mono, monospace' }}>
                Running Campaign
              </div>
            </div>
          </TiltCard>

          {/* Plus Operator */}
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl text-white mb-2"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}
            >
              +
            </motion.div>
            <div className="uppercase tracking-[0.15em] text-gray-400" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px' }}>
              mutual
            </div>
          </div>

          {/* Creator Card */}
          <TiltCard>
            <div className="bg-[#1c1c1e] border border-[#c084fc]/30 rounded-xl p-8 w-[200px]">
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc' }}>
                creator
              </div>
              <h4 className="text-xl mb-3 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                @run_dhruv
              </h4>
              <div className="text-xs text-gray-400" style={{ fontFamily: 'DM Mono, monospace' }}>
                50k followers
              </div>
            </div>
          </TiltCard>

          {/* Equals Operator */}
          <div className="text-4xl text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            =
          </div>

          {/* Match Card */}
          <TiltCard>
            <div className="bg-[#1c1c1e] border border-[#34d399]/30 rounded-xl p-8 w-[220px]">
              <div className="flex items-center gap-2 mb-3">
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-[#34d399]"
                />
                <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#34d399' }}>
                  matched!
                </div>
              </div>
              <h4 className="text-xl mb-3 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
                Collab Ready
              </h4>
              <div className="text-xs text-gray-400" style={{ fontFamily: 'DM Mono, monospace' }}>
                Chat unlocked · $4,200
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}
