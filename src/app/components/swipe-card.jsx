'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

const mockDeals = [
  {
    id: 1,
    brand: 'Nike',
    title: 'Nike Running 2025',
    payout: '$4,200',
    meta: '3 Instagram posts, 1 Reel',
  },
  {
    id: 2,
    brand: 'Adidas',
    title: 'Street Culture Campaign',
    payout: '$5,800',
    meta: '5 TikTok videos, 2 Reels',
  },
  {
    id: 3,
    brand: 'Gymshark',
    title: 'Fitness Influencer Q2',
    payout: '$3,500',
    meta: '4 Instagram posts',
  },
];

export default function SwipeCard() {
  const [cards, setCards] = useState(mockDeals);
  const [direction, setDirection] = useState(null);

  const handleSwipe = (action) => {
    setDirection(action);
    setTimeout(() => {
      setCards((prev) => prev.slice(1));
      setDirection(null);
    }, 300);
  };

  const currentCard = cards[0];

  if (!currentCard) {
    return (
      <div className="bg-[#1c1c1e] border border-[#2c2c2e] rounded-xl p-8 text-center">
        <p className="text-white" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>
          No more deals
        </p>
      </div>
    );
  }

  return (
    <div className="relative" style={{ perspective: '1000px', minHeight: '400px' }}>
      <AnimatePresence>
        {/* Render background cards first (in reverse order) */}
        {cards.slice(1, 3).reverse().map((card, reverseIndex) => {
          const index = 2 - reverseIndex; // Convert back to 1, 2
          return (
            <motion.div
              key={card.id}
              animate={{
                scale: 1 - index * 0.05,
                y: index * 12,
                z: -index * 50,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transformStyle: 'preserve-3d',
                zIndex: 10 - index,
                pointerEvents: 'none',
              }}
              className="bg-[#1c1c1e] border border-[#2c2c2e] rounded-xl p-8 shadow-2xl overflow-hidden"
            >
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc', fontWeight: 400 }}>
                {card.brand}
              </div>
              <h3 className="text-2xl mb-3 text-white max-w-full" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontStretch: 'normal', wordBreak: 'normal', overflowWrap: 'break-word' }}>
                {card.title}
              </h3>
              <div className="text-3xl mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#34d399', fontStretch: 'normal' }}>
                {card.payout}
              </div>
              <p className="text-sm mb-6 text-gray-400 max-w-full" style={{ fontFamily: 'DM Mono, monospace', fontWeight: 400, wordBreak: 'normal', overflowWrap: 'break-word' }}>
                {card.meta}
              </p>
            </motion.div>
          );
        })}

        {/* Render the main interactive card on top */}
        {currentCard && (
          <motion.div
            key={currentCard.id}
            initial={{ scale: 1, y: 0 }}
            animate={
              direction === 'accept'
                ? { x: 400, rotate: 20, opacity: 0 }
                : direction === 'skip'
                  ? { x: -400, rotate: -20, opacity: 0 }
                  : { scale: 1, y: 0, z: 0 }
            }
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              position: 'relative',
              width: '100%',
              transformStyle: 'preserve-3d',
              zIndex: 20,
            }}
            className="bg-[#1c1c1e] border border-[#2c2c2e] rounded-xl p-8 shadow-2xl overflow-hidden"
          >
            <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc', fontWeight: 400 }}>
              {currentCard.brand}
            </div>
            <h3 className="text-2xl mb-3 text-white max-w-full" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontStretch: 'normal', wordBreak: 'normal', overflowWrap: 'break-word' }}>
              {currentCard.title}
            </h3>
            <div className="text-3xl mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#34d399', fontStretch: 'normal' }}>
              {currentCard.payout}
            </div>
            <p className="text-sm mb-6 text-gray-400 max-w-full" style={{ fontFamily: 'DM Mono, monospace', fontWeight: 400, wordBreak: 'normal', overflowWrap: 'break-word' }}>
              {currentCard.meta}
            </p>
            <div className="flex gap-3" style={{ position: 'relative', zIndex: 30 }}>
              <button
                onClick={() => handleSwipe('skip')}
                className="flex-1 px-6 py-3 bg-[#2c2c2e] text-white rounded-lg hover:bg-[#3c3c3e] transition-colors whitespace-nowrap"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
              >
                skip ✕
              </button>
              <button
                onClick={() => handleSwipe('accept')}
                className="flex-1 px-6 py-3 bg-[#c084fc] text-[#0d0d0d] rounded-lg hover:brightness-110 transition-all whitespace-nowrap"
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}
              >
                accept ✓
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}