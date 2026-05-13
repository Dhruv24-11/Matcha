'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TiltCard from '../components/tilt-card';
import { useNavigate } from 'react-router';

const deals = [
  { id: 1, brand: 'NIKE RUNNING', title: '30s Lifestyle Reel', payout: '$4,200', niche: 'Sport / Fitness', minFollowers: '500K min', contentType: 'Instagram Reel', brief: 'Create an authentic 30-second reel showcasing your morning run routine with our latest running shoes.', deliverables: '3 Instagram posts', timeline: '2 weeks' },
  { id: 2, brand: 'ZARA', title: 'Spring Fashion Haul', payout: '$3,500', niche: 'Fashion / Lifestyle', minFollowers: '300K min', contentType: 'TikTok + Reel', brief: 'Style our new spring collection in a trendy haul video that shows your unique fashion sense.', deliverables: '2 TikToks + 2 Reels', timeline: '3 weeks' },
  { id: 3, brand: 'OATLY', title: 'Recipe Video Series', payout: '$2,800', niche: 'Food / Wellness', minFollowers: '200K min', contentType: 'Instagram Reel', brief: 'Share 3 creative oat milk recipes that align with your wellness content style.', deliverables: '3 recipe videos', timeline: '1 month' },
];

const gridDeals = [
  { brand: 'GLOSSIER', title: 'Skincare Routine', payout: '$3,200', tags: ['Beauty', '250K min'] },
  { brand: 'APPLE MUSIC', title: 'Playlist Feature', payout: '$6,000', tags: ['Music', '1M min'] },
  { brand: 'GYMSHARK', title: 'Workout Series', payout: '$4,500', tags: ['Fitness', '400K min'] },
  { brand: 'SPOTIFY', title: 'Podcast Promo', payout: '$5,200', tags: ['Music', '600K min'] },
  { brand: 'LULULEMON', title: 'Yoga Flow', payout: '$3,800', tags: ['Wellness', '350K min'] },
  { brand: 'SAMSUNG', title: 'Tech Review', payout: '$7,500', tags: ['Tech', '800K min'] },
];

export default function CreatorFeed() {
  const [cards, setCards] = useState(deals);
  const [activeFilter, setActiveFilter] = useState('All');
  const [showMatch, setShowMatch] = useState(false);
  const [activeTab, setActiveTab] = useState('Feed');
  const navigate = useNavigate();

  const handleSwipe = (action) => {
    if (action === 'accept') {
      setShowMatch(true);
      setTimeout(() => { setShowMatch(false); setCards((prev) => prev.slice(1)); }, 2000);
    } else {
      setCards((prev) => prev.slice(1));
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Dashboard') navigate('/creator-dashboard');
    if (tab === 'Matches') navigate('/matches');
  };

  const currentCard = cards[0];

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      <nav className="bg-[#0d0d0d] border-b border-[#1e1e1e]">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span style={{ color: '#3d6b45' }}>mat</span><span style={{ color: '#c084fc' }}>cha</span>
            </a>
            <div className="flex gap-2">
              {['Dashboard', 'Feed', 'Matches'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className="px-4 py-2 rounded transition-colors"
                  style={{
                    backgroundColor: activeTab === tab ? 'rgba(192, 132, 252, 0.1)' : 'transparent',
                    color: activeTab === tab ? '#c084fc' : '#666',
                    fontFamily: 'DM Sans, sans-serif',
                    fontSize: '14px',
                    border: activeTab === tab ? '1px solid rgba(192, 132, 252, 0.3)' : '1px solid transparent'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {['All', 'Fashion', 'Sport', 'Food', 'Beauty', 'Music'].map((filter) => (
                <button key={filter} onClick={() => setActiveFilter(filter)} className="px-3 py-1 rounded-full transition-all"
                  style={{
                    background: activeFilter === filter ? '#c084fc' : '#1c1c1e', color: activeFilter === filter ? '#0d0d0d' : '#555',
                    border: activeFilter === filter ? 'none' : '1px solid #2a2a2a', fontFamily: 'DM Mono, monospace', fontSize: '10px', textTransform: 'uppercase', fontWeight: 500
                  }}>
                  {filter}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: '#1c1c1e' }}>
              <span style={{ color: '#34d399', fontFamily: 'DM Mono, monospace', fontSize: '13px', fontWeight: 500 }}>↑ $12,400</span>
              <span style={{ color: '#9ca3af', fontFamily: 'DM Mono, monospace', fontSize: '11px' }}>earned</span>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>JD</div>
          </div>
        </div>
      </nav>

      <div className="py-8">
        <div className="relative w-[360px] mx-auto" style={{ perspective: '1000px', minHeight: '600px' }}>
          <AnimatePresence>
            {currentCard ? (
              <>
                {/* Background stack cards */}
                {cards.slice(1, 3).reverse().map((card, index) => {
                  const reverseIndex = 2 - index; // 2, 1
                  return (
                    <div
                      key={card.id}
                      className="absolute top-0 left-0 w-full bg-[#1c1c1e] border border-[#2a2a2a] rounded-[20px] p-6 pointer-events-none"
                      style={{
                        transform: `translateY(${reverseIndex * 8}px) scale(${1 - reverseIndex * 0.04})`,
                        opacity: 1 - reverseIndex * 0.25,
                        zIndex: reverseIndex
                      }}
                    />
                  );
                })}

                {/* Main interactive card */}
                <motion.div
                  key={currentCard.id}
                  initial={{ scale: 1, rotate: 0 }}
                  exit={showMatch ? { x: 400, rotate: 20, opacity: 0 } : { x: -400, rotate: -20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="relative bg-[#1c1e26] border border-[#2a2d38] rounded-[20px] p-6 w-[360px]"
                  style={{ zIndex: 30, position: 'relative' }}
                >
                  <div className="uppercase tracking-[0.2em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc' }}>{currentCard.brand}</div>
                  <h3 className="text-2xl mb-3 text-white leading-tight" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>{currentCard.title}</h3>
                  <div className="text-4xl mb-1 leading-none" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#34d399' }}>{currentCard.payout}</div>
                  <div className="uppercase tracking-[0.15em] mb-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>total payout</div>
                  <div className="border-t border-[#2a2d38] my-4" />
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {[currentCard.niche, currentCard.minFollowers, currentCard.contentType].map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full"
                        style={{ background: '#25272f', border: '1px solid #2a2d38', fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#8a8f9e' }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mb-4 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 300, lineHeight: 1.6, color: '#666' }}>{currentCard.brief}</p>
                  <div className="border-t border-[#2a2d38] my-4" />
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>deliverables</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#8a8f9e' }}>{currentCard.deliverables}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>timeline</span>
                      <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', color: '#8a8f9e' }}>{currentCard.timeline}</span>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6" style={{ position: 'relative', zIndex: 40 }}>
                    <button onClick={() => handleSwipe('skip')} className="flex-1 px-6 py-3 rounded-xl transition-all hover:bg-[#2c2c2e]"
                      style={{ background: '#25272f', border: '1px solid #2a2d38', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#8a8f9e' }}>
                      skip ✕
                    </button>
                    <button onClick={() => handleSwipe('accept')} className="flex-1 px-6 py-3 rounded-xl transition-all hover:brightness-110"
                      style={{ background: '#c084fc', fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#0d0d0d' }}>
                      accept ✓
                    </button>
                  </div>
                  <AnimatePresence>
                    {showMatch && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-[20px]" style={{ background: 'rgba(13, 13, 13, 0.9)', zIndex: 50 }}>
                        <motion.div initial={{ scale: 0 }} animate={{ scale: [0, 1.2, 1] }} transition={{ duration: 0.5 }}
                          className="w-20 h-20 rounded-full flex items-center justify-center mb-4" style={{ background: '#34d399' }}>
                          <span className="text-4xl text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>✓</span>
                        </motion.div>
                        <motion.h3 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
                          className="text-2xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#34d399' }}>
                          It's a Match!
                        </motion.h3>
                        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }}
                          style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#9ca3af' }}>
                          @{currentCard.brand.toLowerCase()} accepted you
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </>
            ) : (
              <div className="flex items-center justify-center h-[600px]">
                <p className="text-white" style={{ fontFamily: 'DM Sans, sans-serif' }}>No more deals to review</p>
              </div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex gap-8 justify-center mt-8">
          {[
            { value: cards.length, label: 'remaining', color: 'white' },
            { value: '3', label: 'accepted today', color: '#34d399' },
            { value: '$2,800', label: 'earned today', color: '#34d399' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="max-w-[1100px] mx-auto px-8 mt-12">
          <div className="grid grid-cols-3 gap-4">
            {gridDeals.map((deal, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <TiltCard>
                  <div className="bg-[#1c1c1e] border border-[#2a2a2a] rounded-xl p-4">
                    <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#c084fc' }}>{deal.brand}</div>
                    <h4 className="text-base mb-2 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>{deal.title}</h4>
                    <div className="text-xl mb-3" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#34d399' }}>{deal.payout}</div>
                    <div className="flex gap-2 mb-4">
                      {deal.tags.map((tag, j) => (
                        <span key={j} className="px-2 py-1 rounded-full"
                          style={{ background: '#25272f', border: '1px solid #2a2d38', fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#8a8f9e' }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <button className="w-full px-4 py-2 rounded-lg transition-all hover:bg-[#c084fc]"
                      style={{ background: 'transparent', border: '1px solid #c084fc', color: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 500 }}>
                      quick accept →
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}