'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Bell, Plus } from 'lucide-react';
import StatusBadge from '../components/status-badge';
import PostCampaignModal from '../components/post-campaign-modal';
import NotificationDropdown from '../components/notification-dropdown';

const campaigns = [
  { id: 1, name: 'Nike Running 2025', niche: 'Sport/Fitness', budget: '$4,200', matches: 3, applied: 12, deadline: 'Mar 28', status: 'LIVE' },
  { id: 2, name: 'Zara Spring Drop', niche: 'Fashion/Lifestyle', budget: '$3,500', matches: 5, applied: 21, deadline: 'Apr 2', status: 'LIVE' },
  { id: 3, name: 'Oatly Recipe Series', niche: 'Food/Wellness', budget: '$2,800', matches: 0, applied: 0, deadline: 'Apr 10', status: 'DRAFT' },
  { id: 4, name: 'Apple Music Drop', niche: 'Music/Culture', budget: '$6,000', matches: 8, applied: 34, deadline: 'Mar 15', status: 'CLOSED' },
  { id: 5, name: 'Glossier Beauty Edit', niche: 'Beauty/Skincare', budget: '$3,200', matches: 2, applied: 9, deadline: 'Apr 5', status: 'LIVE' },
];

const matchData = [2, 5, 3, 8, 6, 4, 9];
const applicantData = [8, 18, 12, 28, 22, 15, 34];

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [showModal, setShowModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [campaignFilter, setCampaignFilter] = useState('all');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Campaigns') navigate('/brand-campaigns');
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
                <button key={tab} onClick={() => handleTabChange(tab)} className="px-4 py-2 rounded transition-colors"
                  style={{ backgroundColor: activeTab === tab ? '#f0fdf4' : 'transparent', color: activeTab === tab ? '#3d6b45' : '#9ca3af', fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }}>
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

      <div className="px-8 pt-8">
        <div className="mb-8">
          <div className="uppercase tracking-[0.2em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// brand dashboard</div>
          <h1 className="text-4xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#111827' }}>Good morning, <span style={{ color: '#3d6b45' }}>Nike.</span></h1>
        </div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-3 mb-7">
          {[
            { label: 'active campaigns', value: '3', color: '#3d6b45', sub: '+1 this week' },
            { label: 'total matches', value: '18', color: '#c084fc', sub: '+5 this week' },
            { label: 'total spent', value: '$19.7k', color: '#111827', sub: 'across 4 camps' },
            { label: 'avg match rate', value: '68%', color: '#34d399', sub: 'above avg' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} whileHover={{ y: -2 }}
              className="bg-white border border-[#e5e7eb] p-4 transition-all">
              <div className="uppercase tracking-[0.15em] mb-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>{stat.label}</div>
              <div className="text-3xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: stat.color }}>{stat.value}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#a3c4a8' }}>{stat.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Campaigns Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white border border-[#e5e7eb] mb-8">
          <div className="flex items-center justify-between p-5 border-b border-[#e5e7eb]">
            <div>
              <div className="uppercase tracking-[0.15em] mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// campaigns</div>
              <h2 className="text-xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>Active Campaigns</h2>
            </div>
            <div className="flex gap-2">
              {['all', 'live', 'draft', 'closed'].map((filter) => (
                <button key={filter} onClick={() => setCampaignFilter(filter)} className="px-3 py-1.5 text-xs rounded transition-colors capitalize"
                  style={{ background: campaignFilter === filter ? '#111827' : 'white', color: campaignFilter === filter ? 'white' : '#6b7280',
                    border: campaignFilter === filter ? 'none' : '1px solid #e5e7eb', fontFamily: 'DM Mono, monospace' }}>
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-7 gap-4 px-5 py-3 bg-[#fafafa] border-b border-[#e5e7eb]">
            {['campaign', 'budget', 'matches', 'applied', 'deadline', 'status', ''].map((col) => (
              <div key={col} className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>{col}</div>
            ))}
          </div>
          {campaigns.map((campaign, i) => (
            <motion.div key={campaign.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              className="grid grid-cols-7 gap-4 px-5 py-4 border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors items-center">
              <div>
                <div className="mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '14px' }}>{campaign.name}</div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>{campaign.niche}</div>
              </div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#3d6b45', fontWeight: 500 }}>{campaign.budget}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>{campaign.matches}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px' }}>{campaign.applied}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#6b7280' }}>{campaign.deadline}</div>
              <div><StatusBadge status={campaign.status} /></div>
              <div className="text-right">
                <button className="px-3 py-1.5 bg-[#111827] text-white rounded text-xs hover:bg-black transition-colors" style={{ fontFamily: 'DM Mono, monospace' }}>
                  view →
                </button>
              </div>
            </motion.div>
          ))}
          <div className="flex items-center justify-between px-5 py-4">
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#6b7280' }}>{campaigns.length} campaigns</span>
            <button onClick={() => setShowModal(true)} className="px-4 py-2 bg-white border border-[#3d6b45] text-[#3d6b45] rounded text-xs hover:bg-[#f0fdf4] transition-colors"
              style={{ fontFamily: 'DM Mono, monospace' }}>+ post new campaign</button>
          </div>
        </motion.div>
      </div>

      {showModal && <PostCampaignModal onClose={() => setShowModal(false)} />}
    </div>
  );
}