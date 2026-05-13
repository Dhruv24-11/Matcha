'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bell, Plus, Calendar, Users, DollarSign, Filter } from 'lucide-react';
import StatusBadge from '../components/status-badge';
import PostCampaignModal from '../components/post-campaign-modal';
import NotificationDropdown from '../components/notification-dropdown';
import TiltCard from '../components/tilt-card';

const campaignData = [
  { 
    id: 1, 
    name: 'Nike Running 2025', 
    niche: 'Sport/Fitness', 
    budget: '$4,200', 
    matches: 3, 
    applied: 12, 
    deadline: 'Mar 28, 2026', 
    status: 'LIVE',
    description: 'Authentic lifestyle reel showcasing morning run routines with latest running shoes',
    deliverables: '3 Instagram posts, 1 Reel',
    targetFollowers: '500K+'
  },
  { 
    id: 2, 
    name: 'Zara Spring Drop', 
    niche: 'Fashion/Lifestyle', 
    budget: '$3,500', 
    matches: 5, 
    applied: 21, 
    deadline: 'Apr 2, 2026', 
    status: 'LIVE',
    description: 'Trendy fashion haul video featuring new spring collection pieces',
    deliverables: '2 TikToks, 2 Reels',
    targetFollowers: '300K+'
  },
  { 
    id: 3, 
    name: 'Oatly Recipe Series', 
    niche: 'Food/Wellness', 
    budget: '$2,800', 
    matches: 0, 
    applied: 0, 
    deadline: 'Apr 10, 2026', 
    status: 'DRAFT',
    description: 'Creative oat milk recipes aligned with wellness content style',
    deliverables: '3 recipe videos',
    targetFollowers: '200K+'
  },
  { 
    id: 4, 
    name: 'Apple Music Drop', 
    niche: 'Music/Culture', 
    budget: '$6,000', 
    matches: 8, 
    applied: 34, 
    deadline: 'Mar 15, 2026', 
    status: 'CLOSED',
    description: 'Feature playlist curation with artist spotlight content',
    deliverables: '5 Stories, 2 Posts',
    targetFollowers: '1M+'
  },
  { 
    id: 5, 
    name: 'Glossier Beauty Edit', 
    niche: 'Beauty/Skincare', 
    budget: '$3,200', 
    matches: 2, 
    applied: 9, 
    deadline: 'Apr 5, 2026', 
    status: 'LIVE',
    description: 'Skincare routine video with product integration',
    deliverables: '3 Reels',
    targetFollowers: '250K+'
  },
  { 
    id: 6, 
    name: 'Gymshark Summer Series', 
    niche: 'Fitness/Wellness', 
    budget: '$4,500', 
    matches: 4, 
    applied: 18, 
    deadline: 'Apr 15, 2026', 
    status: 'LIVE',
    description: 'Summer workout transformation content series',
    deliverables: '4 Instagram posts',
    targetFollowers: '400K+'
  },
];

export default function BrandCampaigns() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Campaigns');
  const [showModal, setShowModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [campaignFilter, setCampaignFilter] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  const filteredCampaigns = campaignFilter === 'all' 
    ? campaignData 
    : campaignData.filter(c => c.status.toLowerCase() === campaignFilter);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Dashboard') navigate('/dashboard');
    if (tab === 'Matches') navigate('/brand-matches');
    if (tab === 'Chat') navigate('/brand-chat');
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
            // campaign management
          </div>
          <div className="flex items-center justify-between">
            <h1 className="text-4xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
              Your <span style={{ color: '#3d6b45' }}>Campaigns</span>
            </h1>
            <div className="flex gap-2">
              <button 
                onClick={() => setViewMode('grid')} 
                className="px-4 py-2 rounded transition-colors"
                style={{ 
                  background: viewMode === 'grid' ? '#111827' : 'white',
                  color: viewMode === 'grid' ? 'white' : '#6b7280',
                  border: viewMode === 'grid' ? 'none' : '1px solid #e5e7eb',
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '12px'
                }}
              >
                GRID
              </button>
              <button 
                onClick={() => setViewMode('list')} 
                className="px-4 py-2 rounded transition-colors"
                style={{ 
                  background: viewMode === 'list' ? '#111827' : 'white',
                  color: viewMode === 'list' ? 'white' : '#6b7280',
                  border: viewMode === 'list' ? 'none' : '1px solid #e5e7eb',
                  fontFamily: 'DM Mono, monospace',
                  fontSize: '12px'
                }}
              >
                LIST
              </button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: 'total campaigns', value: campaignData.length, color: '#111827', icon: <Filter size={20} /> },
            { label: 'live now', value: campaignData.filter(c => c.status === 'LIVE').length, color: '#3d6b45', icon: <Users size={20} /> },
            { label: 'total budget', value: '$24.2k', color: '#c084fc', icon: <DollarSign size={20} /> },
            { label: 'draft campaigns', value: campaignData.filter(c => c.status === 'DRAFT').length, color: '#9ca3af', icon: <Calendar size={20} /> },
          ].map((stat, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: i * 0.1 + 0.2 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white border border-[#e5e7eb] p-5 transition-all"
              style={{ 
                transformStyle: 'preserve-3d',
                transform: 'perspective(1000px)'
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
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

        {/* Filters */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="flex gap-2 mb-6">
          {['all', 'live', 'draft', 'closed'].map((filter) => (
            <button 
              key={filter} 
              onClick={() => setCampaignFilter(filter)} 
              className="px-4 py-2 rounded transition-all capitalize"
              style={{ 
                background: campaignFilter === filter ? '#111827' : 'white', 
                color: campaignFilter === filter ? 'white' : '#6b7280',
                border: campaignFilter === filter ? 'none' : '1px solid #e5e7eb', 
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
                textTransform: 'uppercase'
              }}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Campaign Grid/List */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-3 gap-6">
            {filteredCampaigns.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.4 }}
              >
                <TiltCard>
                  <div 
                    className="bg-white border border-[#e5e7eb] p-6 h-full hover:border-[#3d6b45] transition-all"
                    style={{
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <StatusBadge status={campaign.status} />
                      <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>
                        {campaign.niche}
                      </div>
                    </div>
                    <h3 className="text-xl mb-2" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>
                      {campaign.name}
                    </h3>
                    <p className="text-sm mb-4" style={{ fontFamily: 'DM Sans, sans-serif', color: '#6b7280', lineHeight: 1.5 }}>
                      {campaign.description}
                    </p>
                    <div className="border-t border-[#e5e7eb] pt-4 mb-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                          budget
                        </span>
                        <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '16px', color: '#3d6b45' }}>
                          {campaign.budget}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                          matches
                        </span>
                        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#c084fc', fontWeight: 600 }}>
                          {campaign.matches}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                          applied
                        </span>
                        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#111827' }}>
                          {campaign.applied}
                        </span>
                      </div>
                    </div>
                    <button 
                      className="w-full px-4 py-3 bg-[#111827] text-white rounded hover:bg-black transition-all"
                      style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px' }}
                    >
                      view details →
                    </button>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#e5e7eb]">
            <div className="grid grid-cols-7 gap-4 px-6 py-4 bg-[#fafafa] border-b border-[#e5e7eb]">
              {['campaign', 'budget', 'matches', 'applied', 'deadline', 'status', ''].map((col) => (
                <div key={col} className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                  {col}
                </div>
              ))}
            </div>
            {filteredCampaigns.map((campaign, i) => (
              <motion.div 
                key={campaign.id} 
                initial={{ opacity: 0, x: -20 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ delay: i * 0.05 + 0.4 }}
                whileHover={{ x: 4, backgroundColor: '#f9fafb' }}
                className="grid grid-cols-7 gap-4 px-6 py-5 border-b border-[#e5e7eb] transition-all items-center"
              >
                <div>
                  <div className="mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '14px' }}>
                    {campaign.name}
                  </div>
                  <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                    {campaign.niche}
                  </div>
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#3d6b45', fontWeight: 600 }}>
                  {campaign.budget}
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px', color: '#c084fc', fontWeight: 600 }}>
                  {campaign.matches}
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '14px' }}>
                  {campaign.applied}
                </div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#6b7280' }}>
                  {campaign.deadline}
                </div>
                <div><StatusBadge status={campaign.status} /></div>
                <div className="text-right">
                  <button className="px-4 py-2 bg-[#111827] text-white rounded text-xs hover:bg-black transition-colors" style={{ fontFamily: 'DM Mono, monospace' }}>
                    view →
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {showModal && <PostCampaignModal onClose={() => setShowModal(false)} />}
    </div>
  );
}