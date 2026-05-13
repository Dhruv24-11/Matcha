'use client';

import { motion } from 'motion/react';

const items = [
  { text: 'no cold outreach', color: '#3d6b45' },
  { text: 'full payout upfront', color: '#c084fc' },
  { text: 'mutual match only', color: '#6b7280' },
  { text: 'chat unlocks on match', color: '#3d6b45' },
  { text: 'swipe-first ux', color: '#c084fc' },
  { text: '$21B market', color: '#6b7280' },
  { text: 'hinge for brand deals', color: '#3d6b45' },
  { text: 'zero friction', color: '#c084fc' },
];

export default function Ticker() {
  const duplicatedItems = [...items, ...items, ...items];

  return (
    <div className="bg-[#fafafa] border-y border-[#e5e7eb] overflow-hidden py-4">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: [0, -33.33 + '%'],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <div key={index} className="flex items-center gap-8">
            <span
              className="uppercase tracking-[0.2em]"
              style={{
                fontFamily: 'DM Mono, monospace',
                fontSize: '11px',
                color: item.color,
              }}
            >
              {item.text}
            </span>
            <div className="w-px h-4 bg-[#e5e7eb]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
