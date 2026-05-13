'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bell, Plus, MessageCircle, Instagram, ExternalLink, Heart, CheckCircle, Clock } from 'lucide-react';
import NotificationDropdown from '../components/notification-dropdown';
import PostCampaignModal from '../components/post-campaign-modal';

const matchesData = [
  {
    id: 1,
    creatorName: 'Sarah Williams',
    handle: '@sarahfitness',
    avatar: 'SW',
    followers: '850K',
    engagement: '4.2%',
    niche: 'Fitness & Wellness',
    campaign: 'Nike Running 2025',
    matchDate: 'Mar 16, 2026',
    status: 'pending', // pending, accepted, in-progress, completed
    platforms: ['Instagram', 'TikTok'],
    bio: 'Fitness coach & marathon runner. Spreading wellness vibes 🏃‍♀️',
    avgViews: '120K',
    rate: '$4,200'
  },
  {
    id: 2,
    creatorName: 'Marcus Chen',
    handle: '@marcusstyle',
    avatar: 'MC',
    followers: '620K',
    engagement: '5.8%',
    niche: 'Fashion & Lifestyle',
    campaign: 'Zara Spring Drop',
    matchDate: 'Mar 15, 2026',
    status: 'accepted',
    platforms: ['Instagram', 'YouTube'],
    bio: 'Fashion enthusiast. Curating style stories from NYC 🗽',
    avgViews: '95K',
    rate: '$3,500'
  },
  {
    id: 3,
    creatorName: 'Emma Rodriguez',
    handle: '@emmaeats',
    avatar: 'ER',
    followers: '420K',
    engagement: '6.3%',
    niche: 'Food & Wellness',
    campaign: 'Oatly Recipe Series',
    matchDate: 'Mar 14, 2026',
    status: 'in-progress',
    platforms: ['Instagram', 'TikTok'],
    bio: 'Plant-based chef sharing delicious recipes 🌱',
    avgViews: '78K',
    rate: '$2,800'
  },
  {
    id: 4,
    creatorName: 'Alex Thompson',
    handle: '@alexbeats',
    avatar: 'AT',
    followers: '1.2M',
    engagement: '3.9%',
    niche: 'Music & Culture',
    campaign: 'Apple Music Drop',
    matchDate: 'Mar 10, 2026',
    status: 'completed',
    platforms: ['Instagram', 'TikTok', 'YouTube'],
    bio: 'DJ & music curator. Bringing the vibes worldwide 🎵',
    avgViews: '180K',
    rate: '$6,000'
  },
  {
    id: 5,
    creatorName: 'Jessica Park',
    handle: '@jessglows',
    avatar: 'JP',
    followers: '380K',
    engagement: '7.1%',
    niche: 'Beauty & Skincare',
    campaign: 'Glossier Beauty Edit',
    matchDate: 'Mar 17, 2026',
    status: 'pending',
    platforms: ['Instagram', 'TikTok'],
    bio: 'Skincare enthusiast & beauty content creator ✨',
    avgViews: '65K',
    rate: '$3,200'
  },
  {
    id: 6,
    creatorName: 'Ryan Foster',
    handle: '@ryanlifts',
    avatar: 'RF',
    followers: '590K',
    engagement: '5.2%',
    niche: 'Fitness & Wellness',
    campaign: 'Gymshark Summer Series',
    matchDate: 'Mar 16, 2026',
    status: 'accepted',
    platforms: ['Instagram', 'YouTube'],
    bio: 'Personal trainer helping you reach your fitness goals 💪',
    avgViews: '88K',
    rate: '$4,500'
  },
];

const statusColors = {
  pending: { bg: '#fef3c7', color: '#92400e', label: 'Pending' },
  accepted: { bg: '#d1fae5', color: '#065f46', label: 'Accepted' },
  'in-progress': { bg: '#dbeafe', color: '#1e40af', label: 'In Progress' },
  completed: { bg: '#e9d5ff', color: '#6b21a8', label: 'Completed' },
};

export default function BrandMatches() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Matches');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedMatch, setSelectedMatch] = useState(null);

  const filteredMatches = statusFilter === 'all' 
    ? matchesData 
    : matchesData.filter(m => m.status === statusFilter);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Dashboard') navigate('/dashboard');
    if (tab === 'Campaigns') navigate('/brand-campaigns');
    if (tab === 'Chat') navigate('/brand-chat');
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock size={14} />;
      case 'accepted': return <CheckCircle size={14} />;
      case 'in-progress': return <Heart size={14} />;
      case 'completed': return <CheckCircle size={14} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav */}
      <nav className="sticky top-0 z-50 bg-white border-b border-[#e5e7eb]">
        <div className="px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span style={{ color: '#3d6b45' }}>mat</span>
              <span style={{ color: '#c084fc' }}>cha</span>
            </a>
            <div className="flex gap-2">
              {['Dashboard', 'Campaigns', 'Matches', 'Chat'].map((tab) => (
                <button 
                  key={tab} 
                  onClick={() => handleTabChange(tab)} 
                  className="px-4 py-2 rounded transition-colors"
                  style={{ 
                    backgroundColor: activeTab === tab ? '#f0fdf4' : 'transparent', 
                    color: activeTab === tab ? '#3d6b45' : '#9ca3af', 
                    fontFamily: 'DM Sans, sans-serif', 
                    fontSize: '14px' 
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell size={20} color="#6b7280" />
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white"
                  style={{ background: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500 }}>3</span>
              </button>
              {showNotifications && <NotificationDropdown onClose={() => setShowNotifications(false)} />}
            </div>
            <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 rounded text-white"
              style={{ background: '#3d6b45', fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}>
              <Plus size={16} />new campaign
            </button>
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white"
              style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>NK</div>
          </div>
        </div>
      </nav>

      <div className="px-8 pt-8 pb-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="uppercase tracking-[0.2em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
            // creator matches
          </div>
          <h1 className="text-4xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
            Your <span style={{ color: '#c084fc' }}>Matches</span>
          </h1>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'total matches', value: matchesData.length, color: '#c084fc' },
            { label: 'pending', value: matchesData.filter(m => m.status === 'pending').length, color: '#f59e0b' },
            { label: 'active', value: matchesData.filter(m => m.status === 'in-progress').length, color: '#3b82f6' },
            { label: 'completed', value: matchesData.filter(m => m.status === 'completed').length, color: '#10b981' },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.9 }} 
              animate={{ opacity: 1, scale: 1 }} 
              transition={{ delay: i * 0.1 + 0.2 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="bg-white border border-[#e5e7eb] p-6 transition-all"
              style={{ 
                transformStyle: 'preserve-3d',
                transform: 'perspective(1000px) rotateX(2deg)',
              }}
            >
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                {stat.label}
              </div>
              <div className="text-4xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: stat.color }}>
                {stat.value}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex gap-2 mb-6">
          {['all', 'pending', 'accepted', 'in-progress', 'completed'].map((filter) => (
            <button 
              key={filter} 
              onClick={() => setStatusFilter(filter)} 
              className="px-4 py-2 rounded transition-all capitalize"
              style={{ 
                background: statusFilter === filter ? '#c084fc' : 'white', 
                color: statusFilter === filter ? 'white' : '#6b7280',
                border: statusFilter === filter ? 'none' : '1px solid #e5e7eb', 
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
                textTransform: 'uppercase'
              }}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Matches Grid */}
        <div className="grid grid-cols-2 gap-6">
          {filteredMatches.map((match, i) => (
            <motion.div
              key={match.id}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: i * 0.1 + 0.4, type: 'spring', stiffness: 100 }}
              whileHover={{ 
                y: -8, 
                scale: 1.02,
                rotateX: -2,
                rotateY: 2,
                transition: { duration: 0.3 }
              }}
              onClick={() => setSelectedMatch(match)}
              className="bg-white border border-[#e5e7eb] p-6 cursor-pointer hover:border-[#c084fc] transition-all"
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
                    style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '16px' }}
                  >
                    {match.avatar}
                  </div>
                  <div>
                    <div className="font-bold mb-0.5" style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', color: '#111827' }}>
                      {match.creatorName}
                    </div>
                    <div className="flex items-center gap-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#9ca3af' }}>
                      <Instagram size={12} />
                      {match.handle}
                    </div>
                  </div>
                </div>
                <div 
                  className="flex items-center gap-1 px-3 py-1.5 rounded-full"
                  style={{ 
                    background: statusColors[match.status].bg,
                    color: statusColors[match.status].color,
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase'
                  }}
                >
                  {getStatusIcon(match.status)}
                  {statusColors[match.status].label}
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#6b7280', lineHeight: 1.5 }}>
                {match.bio}
              </p>

              {/* Campaign Tag */}
              <div className="inline-flex px-3 py-1 rounded-full mb-4" style={{ background: '#f0fdf4', border: '1px solid #3d6b45' }}>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#3d6b45', fontWeight: 600, textTransform: 'uppercase' }}>
                  {match.campaign}
                </span>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 mb-4 pb-4 border-b border-[#e5e7eb]">
                <div>
                  <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>
                    followers
                  </div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '15px', color: '#111827' }}>
                    {match.followers}
                  </div>
                </div>
                <div>
                  <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>
                    engagement
                  </div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '15px', color: '#10b981' }}>
                    {match.engagement}
                  </div>
                </div>
                <div>
                  <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>
                    rate
                  </div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '15px', color: '#c084fc' }}>
                    {match.rate}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button 
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#c084fc] text-white rounded hover:brightness-110 transition-all"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', fontWeight: 600 }}
                >
                  <MessageCircle size={14} />
                  CHAT
                </button>
                <button 
                  className="px-4 py-2.5 border border-[#e5e7eb] rounded hover:border-[#c084fc] hover:bg-[#faf5ff] transition-all"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#6b7280' }}
                >
                  <ExternalLink size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Match Detail Modal */}
      <AnimatePresence>
        {selectedMatch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMatch(null)}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8"
            style={{ backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ scale: 0.9, rotateX: 10 }}
              animate={{ scale: 1, rotateX: 0 }}
              exit={{ scale: 0.9, rotateX: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              style={{ 
                transformStyle: 'preserve-3d',
                transform: 'perspective(1500px)',
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center text-white"
                    style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: '20px' }}
                  >
                    {selectedMatch.avatar}
                  </div>
                  <div>
                    <h2 className="text-2xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                      {selectedMatch.creatorName}
                    </h2>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#9ca3af' }}>
                      {selectedMatch.handle}
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedMatch(null)}
                  className="text-2xl text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <p className="text-base mb-6" style={{ fontFamily: 'DM Sans, sans-serif', color: '#6b7280', lineHeight: 1.6 }}>
                {selectedMatch.bio}
              </p>

              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Followers', value: selectedMatch.followers },
                  { label: 'Engagement', value: selectedMatch.engagement },
                  { label: 'Avg Views', value: selectedMatch.avgViews },
                  { label: 'Rate', value: selectedMatch.rate },
                ].map((stat, i) => (
                  <div key={i} className="border border-[#e5e7eb] p-4 rounded">
                    <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                      {stat.label}
                    </div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '18px', color: '#111827' }}>
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button 
                  className="flex-1 px-6 py-3 bg-[#c084fc] text-white rounded hover:brightness-110 transition-all"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', fontWeight: 600 }}
                >
                  OPEN CHAT →
                </button>
                <button 
                  className="px-6 py-3 border border-[#e5e7eb] rounded hover:border-[#c084fc] hover:bg-[#faf5ff] transition-all"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#6b7280' }}
                >
                  VIEW PROFILE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showModal && <PostCampaignModal onClose={() => setShowModal(false)} />}
    </div>
  );
}