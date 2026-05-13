'use client';

import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <div className="bg-white py-32 px-12">
      <div className="max-w-[1100px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 overflow-hidden"
        >
          <h2 className="text-[96px] leading-[0.93] mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#3d6b45', fontStretch: 'normal' }}>
            brands.
          </h2>
          <h2 className="text-[96px] leading-[0.93] mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#c084fc', fontStretch: 'normal' }}>
            creators.
          </h2>
          <h2 className="text-[96px] leading-[0.93]" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, letterSpacing: '-0.04em', color: '#111827', fontStretch: 'normal' }}>
            matched.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="uppercase tracking-[0.2em] mb-8"
          style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#6b7280', fontWeight: 400 }}
        >
          // join the waitlist — launching soon
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="px-10 py-4 rounded-lg text-white hover:bg-black transition-colors whitespace-nowrap"
            style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 400 }}
          >
            join as a brand →
          </button>
          <button
            onClick={() => navigate('/creator-dashboard')}
            className="px-10 py-4 rounded-lg text-[#0d0d0d] hover:brightness-110 transition-all whitespace-nowrap"
            style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 400 }}
          >
            join as a creator →
          </button>
          <a
            href="#how-it-works"
            className="px-10 py-4 rounded-lg bg-white border border-[#e5e7eb] text-[#111827] hover:bg-[#f9fafb] transition-colors whitespace-nowrap"
            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '15px', fontWeight: 400 }}
          >
            learn more
          </a>
        </motion.div>
      </div>
    </div>
  );
}