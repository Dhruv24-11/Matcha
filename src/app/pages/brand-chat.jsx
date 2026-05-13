'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Search, Bell, Plus } from 'lucide-react';
import NotificationDropdown from '../components/notification-dropdown';
import PostCampaignModal from '../components/post-campaign-modal';

const matches = [
  { id: 1, creator: 'Sarah Williams', handle: '@sarahfitness', campaign: 'Nike Running 2025', payout: '$4,200', lastMessage: 'Sounds great. Timeline works for me. Let\'s do it! 🎉', timestamp: '2m ago', unread: false, status: 'active', initials: 'SW' },
  { id: 2, creator: 'Marcus Chen', handle: '@marcusstyle', campaign: 'Zara Spring Drop', payout: '$3,500', lastMessage: 'I\'d love to collaborate! Can we discuss the creative direction?', timestamp: '15m ago', unread: true, status: 'active', initials: 'MC' },
  { id: 3, creator: 'Emma Rodriguez', handle: '@emmaeats', campaign: 'Oatly Recipe Series', payout: '$2,800', lastMessage: 'Perfect! I have some great recipe ideas to share.', timestamp: '1h ago', unread: false, status: 'active', initials: 'ER' },
  { id: 4, creator: 'Jessica Park', handle: '@jessglows', campaign: 'Glossier Beauty Edit', payout: '$3,200', lastMessage: 'Thanks for the opportunity! When do we start?', timestamp: '3h ago', unread: true, status: 'active', initials: 'JP' },
];

const messages = [
  { id: 1, type: 'system', text: '🎉 It\'s a Match! Chat unlocked.' },
  { id: 2, type: 'timestamp', text: 'Today, 2:45 PM' },
  { id: 3, type: 'brand', text: 'Hi Sarah! We loved your profile. Would you be available for our spring campaign?' },
  { id: 4, type: 'creator', sender: 'Sarah Williams', text: 'Thanks! I\'m definitely interested. Can you share more about the deliverables?' },
  { id: 5, type: 'brand', text: 'Of course! We need 3 Instagram reels showcasing our running shoes in different urban settings. We\'ll provide the shoes and you have full creative control over the content.' },
  { id: 6, type: 'creator', sender: 'Sarah Williams', text: 'Sounds great. Timeline works for me. Let\'s do it! 🎉' },
  { id: 7, type: 'timestamp', text: '2:52 PM' },
  { id: 8, type: 'brand', text: 'Amazing! We\'ll send over the contract details shortly.', seen: true },
];

export default function BrandChat() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Chat');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedMatch, setSelectedMatch] = useState(matches[0]);
  const [messageText, setMessageText] = useState('');
  const [filterTab, setFilterTab] = useState('all');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Dashboard') navigate('/dashboard');
    if (tab === 'Campaigns') navigate('/brand-campaigns');
    if (tab === 'Matches') navigate('/brand-matches');
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Sidebar */}
      <div className="w-[320px] flex-shrink-0 border-r border-[#e5e7eb] flex flex-col h-screen">
        {/* Top Nav in Sidebar */}
        <div className="px-4 py-4 border-b border-[#e5e7eb]">
          <div className="flex items-center justify-between mb-4">
            <a href="/" className="text-lg" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span style={{ color: '#3d6b45' }}>mat</span>
              <span style={{ color: '#c084fc' }}>cha</span>
            </a>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <Bell size={18} color="#6b7280" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ background: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '9px', fontWeight: 500 }}>3</span>
              </button>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '12px' }}>NK</div>
            </div>
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {['Dashboard', 'Campaigns', 'Matches', 'Chat'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => handleTabChange(tab)} 
                className="px-3 py-1.5 rounded transition-colors text-xs"
                style={{ 
                  backgroundColor: activeTab === tab ? '#f0fdf4' : 'transparent', 
                  color: activeTab === tab ? '#3d6b45' : '#9ca3af', 
                  fontFamily: 'DM Sans, sans-serif',
                  border: activeTab === tab ? '1px solid #3d6b45' : '1px solid transparent'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-3 border-b border-[#e5e7eb]">
          <div className="flex items-center gap-2 mb-3">
            <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>// messages</div>
            <span className="px-2 py-0.5 rounded" style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500 }}>
              {matches.filter(m => m.unread).length}
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={14} color="#9ca3af" />
            <input type="text" placeholder="search messages..." className="w-full pl-9 pr-3 py-2 border border-[#e5e7eb] rounded text-sm focus:border-[#3d6b45] focus:outline-none"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px' }} />
          </div>
        </div>
        <div className="px-4 py-2 border-b border-[#e5e7eb] flex gap-4">
          {['all', 'unread', 'active'].map((tab) => (
            <button key={tab} onClick={() => setFilterTab(tab)} className="pb-1 capitalize transition-colors"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: filterTab === tab ? '#3d6b45' : '#9ca3af', borderBottom: filterTab === tab ? '2px solid #3d6b45' : '2px solid transparent' }}>
              {tab}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          {matches.map((match, i) => (
            <motion.div key={match.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedMatch(match)} className="relative px-4 py-3 border-b border-[#e5e7eb] cursor-pointer hover:bg-[#f9fafb] transition-colors"
              style={{ background: selectedMatch?.id === match.id ? '#f0fdf4' : 'white', borderLeft: selectedMatch?.id === match.id ? '3px solid #3d6b45' : '3px solid transparent' }}>
              {match.unread && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#c084fc]" />}
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 600 }}>
                  {match.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <div className="mb-0.5" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '13px' }}>{match.creator}</div>
                      <div className="uppercase tracking-[0.1em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>{match.handle}</div>
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#c084fc', fontWeight: 500 }}>{match.payout}</div>
                  </div>
                  <div className="mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#3d6b45' }}>{match.campaign}</div>
                  <p className="truncate mb-1" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: '#6b7280', lineHeight: 1.4 }}>
                    {match.lastMessage}
                  </p>
                  <div className="text-right" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>{match.timestamp}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-screen bg-[#fafafa]">
        {selectedMatch ? (
          <>
            <div className="bg-white border-b border-[#e5e7eb] px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 600 }}>
                  {selectedMatch.initials}
                </div>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '15px' }}>{selectedMatch.creator}</div>
                  <div className="uppercase tracking-[0.1em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>{selectedMatch.handle}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-full" style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>
                  {selectedMatch.campaign}
                </div>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#c084fc', fontWeight: 500 }}>{selectedMatch.payout}</span>
                <button className="px-4 py-2 bg-white border border-[#e5e7eb] rounded text-xs hover:bg-gray-50 transition-colors"
                  style={{ fontFamily: 'DM Mono, monospace', color: '#6b7280' }}>view profile</button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="flex flex-col gap-3 max-w-[800px]">
                {messages.map((msg, i) => (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    {msg.type === 'system' && (
                      <div className="flex justify-center">
                        <div className="px-4 py-2 rounded-full" style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#3d6b45' }}>
                          {msg.text}
                        </div>
                      </div>
                    )}
                    {msg.type === 'timestamp' && (
                      <div className="text-center my-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>{msg.text}</div>
                    )}
                    {msg.type === 'creator' && (
                      <div className="flex gap-2 items-start">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: '#f0fdf4', color: '#3d6b45', fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600 }}>
                          {selectedMatch.initials}
                        </div>
                        <div className="max-w-[70%]">
                          <div className="mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#3d6b45' }}>{msg.sender}</div>
                          <div className="px-4 py-3 bg-white border border-[#e5e7eb] rounded-xl rounded-tl-none"
                            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.6, color: '#111827' }}>
                            {msg.text}
                          </div>
                          {msg.seen && <div className="text-right mt-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#9ca3af' }}>seen</div>}
                        </div>
                      </div>
                    )}
                    {msg.type === 'brand' && (
                      <div className="flex justify-end">
                        <div className="px-4 py-3 bg-[#3d6b45] text-white rounded-xl rounded-tr-none max-w-[70%]"
                          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.6 }}>
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-white border-t border-[#e5e7eb] px-6 py-3.5">
              <div className="flex gap-3">
                <input type="text" value={messageText} onChange={(e) => setMessageText(e.target.value)} placeholder="type a message..."
                  className="flex-1 px-4 py-2 border border-[#e5e7eb] rounded-lg focus:border-[#3d6b45] focus:outline-none"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }} />
                <button className="px-6 py-2 bg-[#3d6b45] text-white rounded-lg hover:bg-[#2d5535] transition-colors flex items-center gap-2"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', textTransform: 'uppercase' }}>
                  send →
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <h3 className="text-xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#9ca3af' }}>select a conversation</h3>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#9ca3af' }}>to start chatting</p>
          </div>
        )}
      </div>

      {showModal && <PostCampaignModal onClose={() => setShowModal(false)} />}
      {showNotifications && <NotificationDropdown onClose={() => setShowNotifications(false)} />}
    </div>
  );
}
