'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

const steps = [
  {
    label: '// 01 — brand',
    icon: '◈',
    iconColor: '#3d6b45',
    heading: 'Post a Campaign',
    headingColor: '#3d6b45',
    description: 'Set your budget, deliverables, and timeline. Your campaign goes live instantly for creators to discover.',
  },
  {
    label: '// 02 — creator',
    icon: '◈',
    iconColor: '#c084fc',
    heading: 'Swipe Through Deals',
    headingColor: '#c084fc',
    description: 'See exact payout amounts before you swipe. Accept campaigns that align with your brand and audience.',
  },
  {
    label: '// 03 — both',
    icon: '◈',
    iconColor: '#34d399',
    heading: 'Chat Unlocks',
    headingColor: '#34d399',
    description: 'When both parties match, chat opens instantly. Negotiate details and start collaborating — zero friction.',
  },
];

export default function HowItWorks() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="bg-white py-24 px-12" id="how">
      <div className="max-w-[1100px] mx-auto">
        <div className="mb-16">
          <div className="uppercase tracking-[0.2em] mb-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280' }}>
            // how it works
          </div>
          <div className="flex gap-3">
            <h2 className="text-6xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.93, color: '#111827' }}>
              three steps.
            </h2>
            <h2 className="text-6xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 0.93, color: '#3d6b45' }}>
              zero friction.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-3 border border-[#e5e7eb] rounded-lg overflow-hidden">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative p-10 border-r last:border-r-0 border-[#e5e7eb] transition-colors duration-300"
              style={{
                backgroundColor: hoveredIndex === index ? '#f9fafb' : 'white',
              }}
            >
              {/* Top border animation */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  backgroundColor: step.iconColor,
                  transformOrigin: 'left',
                }}
              />

              <div className="uppercase tracking-[0.15em] mb-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#6b7280' }}>
                {step.label}
              </div>
              <div className="text-4xl mb-4" style={{ color: step.iconColor }}>
                {step.icon}
              </div>
              <h3 className="text-2xl mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: step.headingColor }}>
                {step.heading}
              </h3>
              <p className="text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, lineHeight: 1.85, color: '#6b7280' }}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
