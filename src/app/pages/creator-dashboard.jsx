'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bell, TrendingUp, DollarSign, Heart, Calendar } from 'lucide-react';
import StatusBadge from '../components/status-badge';

const acceptedDeals = [
  { id: 1, brand: 'Nike', campaign: 'Nike Running 2025', payout: '$4,200', deadline: 'Mar 28, 2026', status: 'IN-PROGRESS', progress: 60, deliverables: '3 Instagram posts, 1 Reel', dueIn: '5 days' },
  { id: 2, brand: 'Zara', campaign: 'Zara Spring Drop', payout: '$3,500', deadline: 'Apr 2, 2026', status: 'IN-PROGRESS', progress: 30, deliverables: '2 TikToks, 2 Reels', dueIn: '10 days' },
  { id: 3, brand: 'Glossier', campaign: 'Glossier Beauty Edit', payout: '$3,200', deadline: 'Apr 5, 2026', status: 'PENDING', progress: 0, deliverables: '3 Reels', dueIn: '12 days' },
  { id: 4, brand: 'Apple Music', campaign: 'Apple Music Drop', payout: '$6,000', deadline: 'Mar 15, 2026', status: 'COMPLETED', progress: 100, deliverables: '5 Stories, 2 Posts', dueIn: 'completed' },
];

const earnings = {
  thisMonth: '$12,400',
  lastMonth: '$8,900',
  allTime: '$47,250',
  pending: '$7,700',
};

const stats = {
  totalDeals: 12,
  activeDeals: 3,
  completionRate: '92%',
  avgPayout: '$3,850',
};

export default function CreatorDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showNotifications, setShowNotifications] = useState(false);
  const [dealFilter, setDealFilter] = useState('all');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Feed') navigate('/creator');
    if (tab === 'Matches') navigate('/matches');
  };

  const filteredDeals = dealFilter === 'all'
    ? acceptedDeals
    : acceptedDeals.filter(d => d.status.toLowerCase().replace('-', '') === dealFilter.replace('-', ''));

  return (
    <div className="min-h-screen bg-[#0d0d0d]">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-[#0d0d0d] border-b border-[#1e1e1e]">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span style={{ color: '#3d6b45' }}>mat</span>
              <span style={{ color: '#c084fc' }}>cha</span>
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
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-[#1c1c1e] rounded-lg transition-colors">
                <Bell size={20} color="#666" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white"
                  style={{ background: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500 }}>2</span>
              </button>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>JD</div>
          </div>
        </div>
      </nav>

      <div className="px-8 pt-8 pb-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="uppercase tracking-[0.2em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
            // creator dashboard
          </div>
          <h1 className="text-4xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white' }}>
            Welcome back, <span style={{ color: '#c084fc' }}>Jessica.</span>
          </h1>
        </motion.div>

        {/* Earnings Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-[#c084fc] to-[#9333ea] p-8 rounded-xl mb-8 relative overflow-hidden"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'perspective(1000px)'
          }}
        >
          <div className="relative z-10">
            <div className="uppercase tracking-[0.2em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'rgba(255, 255, 255, 0.7)' }}>
              // total earnings
            </div>
            <div className="text-6xl mb-4" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white' }}>
              {earnings.allTime}
            </div>
            <div className="grid grid-cols-3 gap-6">
              <div>
                <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  this month
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '24px', color: 'white' }}>
                  {earnings.thisMonth}
                </div>
              </div>
              <div>
                <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  last month
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '24px', color: 'white' }}>
                  {earnings.lastMonth}
                </div>
              </div>
              <div>
                <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: 'rgba(255, 255, 255, 0.7)' }}>
                  pending
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '24px', color: '#34d399' }}>
                  {earnings.pending}
                </div>
              </div>
            </div>
          </div>
          <div
            className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full opacity-20"
            style={{ background: 'white' }}
          />
        </motion.div>

        {/* Stats Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'total deals', value: stats.totalDeals, color: '#c084fc', icon: <Heart size={20} /> },
            { label: 'active now', value: stats.activeDeals, color: '#34d399', icon: <TrendingUp size={20} /> },
            { label: 'completion rate', value: stats.completionRate, color: '#60a5fa', icon: <Calendar size={20} /> },
            { label: 'avg payout', value: stats.avgPayout, color: '#fbbf24', icon: <DollarSign size={20} /> },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="bg-[#1c1c1e] border border-[#2a2a2a] p-6 rounded-xl transition-all"
              style={{
                transformStyle: 'preserve-3d',
                transform: 'perspective(1000px) rotateX(2deg)',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                  {stat.label}
                </div>
                <div style={{ color: stat.color }}>{stat.icon}</div>
              </div>
              <div className="text-3xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: stat.color }}>
                {stat.value}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Active Deals */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="uppercase tracking-[0.2em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                // my deals
              </div>
              <h2 className="text-2xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white' }}>
                Active Campaigns
              </h2>
            </div>
            <div className="flex gap-2">
              {['all', 'pending', 'inprogress', 'completed'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setDealFilter(filter)}
                  className="px-4 py-2 rounded transition-all capitalize"
                  style={{
                    background: dealFilter === filter ? '#c084fc' : '#1c1c1e',
                    color: dealFilter === filter ? '#0d0d0d' : '#666',
                    border: dealFilter === filter ? 'none' : '1px solid #2a2a2a',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '11px',
                    textTransform: 'uppercase',
                    fontWeight: 600
                  }}
                >
                  {filter === 'inprogress' ? 'in progress' : filter}
                </button>
              ))}
            </div>
          </div>

          {/* Deals Grid */}
          <div className="grid grid-cols-2 gap-6">
            {filteredDeals.map((deal, i) => (
              <motion.div
                key={deal.id}
                initial={{ opacity: 0, y: 30, rotateX: 10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: i * 0.1 + 0.5, type: 'spring', stiffness: 100 }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                  rotateX: -2,
                  transition: { duration: 0.3 }
                }}
                className="bg-[#1c1c1e] border border-[#2a2a2a] p-6 rounded-xl cursor-pointer hover:border-[#c084fc] transition-all"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: 'perspective(1500px)',
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                      style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '14px' }}
                    >
                      {deal.brand.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#c084fc' }}>
                        {deal.brand}
                      </div>
                      <div className="font-bold" style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', color: 'white' }}>
                        {deal.campaign}
                      </div>
                    </div>
                  </div>
                  <StatusBadge status={deal.status} />
                </div>

                {/* Progress Bar */}
                {deal.progress > 0 && deal.progress < 100 && (
                  <div className="mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                        progress
                      </span>
                      <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc', fontWeight: 600 }}>
                        {deal.progress}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-[#25272f] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${deal.progress}%` }}
                        transition={{ duration: 1, delay: i * 0.1 + 0.6 }}
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #c084fc, #9333ea)' }}
                      />
                    </div>
                  </div>
                )}

                {/* Details */}
                <div className="space-y-3 mb-4 pb-4 border-b border-[#2a2a2a]">
                  <div className="flex justify-between">
                    <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                      payout
                    </span>
                    <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '16px', color: '#34d399' }}>
                      {deal.payout}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                      deliverables
                    </span>
                    <span className="text-right" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#8a8f9e' }}>
                      {deal.deliverables}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>
                      deadline
                    </span>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: deal.dueIn === 'completed' ? '#34d399' : '#fbbf24' }}>
                      {deal.dueIn}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('/matches')}
                    className="flex-1 px-4 py-2.5 bg-[#c084fc] text-[#0d0d0d] rounded-lg hover:brightness-110 transition-all"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase' }}
                  >
                    open chat →
                  </button>
                  <button
                    className="px-4 py-2.5 border border-[#2a2a2a] rounded-lg hover:border-[#c084fc] transition-all"
                    style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: '#8a8f9e', textTransform: 'uppercase' }}
                  >
                    view brief
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="grid grid-cols-2 gap-4">
          <button
            onClick={() => navigate('/creator')}
            className="bg-[#1c1c1e] border border-[#2a2a2a] p-6 rounded-xl hover:border-[#c084fc] transition-all text-left group"
          >
            <div className="text-3xl mb-3">💼</div>
            <div className="text-xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white' }}>
              Browse New Deals
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#666' }}>
              Swipe through available brand campaigns
            </div>
          </button>
          <button
            onClick={() => navigate('/matches')}
            className="bg-[#1c1c1e] border border-[#2a2a2a] p-6 rounded-xl hover:border-[#c084fc] transition-all text-left group"
          >
            <div className="text-3xl mb-3">💬</div>
            <div className="text-xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: 'white' }}>
              View Matches
            </div>
            <div style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', color: '#666' }}>
              Chat with brands you've matched with
            </div>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
