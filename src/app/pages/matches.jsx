'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { Search, Send, Bell } from 'lucide-react';

const matches = [
  { id: 1, campaign: 'Nike Running 2025', brand: 'Nike', payout: '$4,200', lastMessage: 'Amazing! We\'ll send over the contract details shortly.', timestamp: '2m ago', unread: false, status: 'active', initials: 'NK' },
  { id: 2, campaign: 'Zara Spring Drop', brand: 'Zara', payout: '$3,500', lastMessage: 'Thanks for accepting! When can we schedule a call?', timestamp: '15m ago', unread: true, status: 'active', initials: 'ZR' },
  { id: 3, campaign: 'Glossier Beauty Edit', brand: 'Glossier', payout: '$3,200', lastMessage: 'Perfect! Looking forward to working with you.', timestamp: '1h ago', unread: false, status: 'active', initials: 'GL' },
];

const messages = [
  { id: 1, type: 'system', text: '🎉 It\'s a Match! Chat unlocked.' },
  { id: 2, type: 'timestamp', text: 'Today, 2:45 PM' },
  { id: 3, type: 'brand', sender: 'Nike', text: 'Hi! We loved your profile. Would you be available for our spring campaign?' },
  { id: 4, type: 'creator', text: 'Thanks! I\'m definitely interested. Can you share more about the deliverables?' },
  { id: 5, type: 'brand', sender: 'Nike', text: 'Of course! We need 3 Instagram reels showcasing our running shoes in different urban settings. We\'ll provide the shoes and you have full creative control over the content.' },
  { id: 6, type: 'creator', text: 'Sounds great. Timeline works for me. Let\'s do it! 🎉' },
  { id: 7, type: 'timestamp', text: '2:52 PM' },
  { id: 8, type: 'brand', sender: 'Nike', text: 'Amazing! We\'ll send over the contract details shortly.', seen: true },
];

export default function Matches() {
  const navigate = useNavigate();
  const [selectedMatch, setSelectedMatch] = useState(matches[0]);
  const [messageText, setMessageText] = useState('');
  const [filterTab, setFilterTab] = useState('all');
  const [activeTab, setActiveTab] = useState('Matches');
  const [showNotifications, setShowNotifications] = useState(false);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === 'Dashboard') navigate('/creator-dashboard');
    if (tab === 'Feed') navigate('/creator');
  };

  return (
    <div className="h-screen flex bg-[#0d0d0d]">
      {/* Sidebar */}
      <div className="w-[320px] flex-shrink-0 border-r border-[#1e1e1e] flex flex-col h-screen bg-[#0d0d0d]">
        {/* Top Nav in Sidebar */}
        <div className="px-4 py-4 border-b border-[#1e1e1e]">
          <div className="flex items-center justify-between mb-4">
            <a href="/" className="text-lg" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
              <span style={{ color: '#3d6b45' }}>mat</span><span style={{ color: '#c084fc' }}>cha</span>
            </a>
            <div className="flex items-center gap-2">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 hover:bg-[#1c1c1e] rounded-lg transition-colors">
                <Bell size={18} color="#666" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
                  style={{ background: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '9px', fontWeight: 500 }}>2</span>
              </button>
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                style={{ background: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '12px' }}>JD</div>
            </div>
          </div>
          <div className="flex gap-1.5">
            {['Dashboard', 'Feed', 'Matches'].map((tab) => (
              <button 
                key={tab} 
                onClick={() => handleTabChange(tab)} 
                className="px-3 py-1.5 rounded transition-colors text-xs"
                style={{ 
                  backgroundColor: activeTab === tab ? 'rgba(192, 132, 252, 0.1)' : 'transparent', 
                  color: activeTab === tab ? '#c084fc' : '#666', 
                  fontFamily: 'DM Sans, sans-serif',
                  border: activeTab === tab ? '1px solid rgba(192, 132, 252, 0.3)' : '1px solid transparent'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-3 border-b border-[#1e1e1e]">
          <div className="flex items-center gap-2 mb-3">
            <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>// matches</div>
            <span className="px-2 py-0.5 rounded" style={{ background: 'rgba(192, 132, 252, 0.2)', color: '#c084fc', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 500 }}>{matches.length}</span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={14} color="#666" />
            <input type="text" placeholder="search matches..." className="w-full pl-9 pr-3 py-2 border border-[#2a2a2a] rounded text-sm focus:border-[#c084fc] focus:outline-none bg-[#1c1c1e] text-white placeholder:text-[#666]"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px' }} />
          </div>
        </div>
        <div className="px-4 py-2 border-b border-[#1e1e1e] flex gap-4">
          {['all', 'pending', 'active', 'completed'].map((tab) => (
            <button key={tab} onClick={() => setFilterTab(tab)} className="pb-1 capitalize transition-colors"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', color: filterTab === tab ? '#c084fc' : '#666', borderBottom: filterTab === tab ? '2px solid #c084fc' : '2px solid transparent' }}>
              {tab}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          {matches.map((match, i) => (
            <motion.div key={match.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
              onClick={() => setSelectedMatch(match)} className="relative px-4 py-3 border-b border-[#1e1e1e] cursor-pointer hover:bg-[#1c1c1e] transition-colors"
              style={{ background: selectedMatch?.id === match.id ? 'rgba(192, 132, 252, 0.1)' : 'transparent', borderLeft: selectedMatch?.id === match.id ? '3px solid #c084fc' : '3px solid transparent' }}>
              {match.unread && <div className="absolute left-1 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#c084fc]" />}
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(192, 132, 252, 0.2)', color: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', fontWeight: 600 }}>
                  {match.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <div className="mb-0.5 text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '13px' }}>{match.campaign}</div>
                      <div className="uppercase tracking-[0.1em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#666' }}>{match.brand}</div>
                    </div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#34d399', fontWeight: 500 }}>{match.payout}</div>
                  </div>
                  <p className="truncate mb-1" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 300, color: '#8a8f9e', lineHeight: 1.4 }}>
                    {match.lastMessage}
                  </p>
                  <div className="text-right" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#666' }}>{match.timestamp}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-screen bg-[#111111]">
        {selectedMatch ? (
          <>
            <div className="bg-[#0d0d0d] border-b border-[#1e1e1e] px-6 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(192, 132, 252, 0.2)', color: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 600 }}>
                  {selectedMatch.initials}
                </div>
                <div>
                  <div className="text-white" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '15px' }}>{selectedMatch.campaign}</div>
                  <div className="uppercase tracking-[0.1em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>{selectedMatch.brand}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="px-3 py-1.5 rounded-full" style={{ background: 'rgba(52, 211, 153, 0.2)', color: '#34d399', fontFamily: 'DM Mono, monospace', fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>
                  active
                </div>
                <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '12px', color: '#34d399', fontWeight: 500 }}>{selectedMatch.payout}</span>
                <button className="px-4 py-2 bg-[#1c1c1e] border border-[#2a2a2a] rounded text-xs hover:bg-[#25272f] transition-colors text-[#8a8f9e]"
                  style={{ fontFamily: 'DM Mono, monospace' }}>view brief</button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <div className="flex flex-col gap-3 max-w-[800px]">
                {messages.map((msg, i) => (
                  <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                    {msg.type === 'system' && (
                      <div className="flex justify-center">
                        <div className="px-4 py-2 rounded-full" style={{ background: 'rgba(192, 132, 252, 0.2)', border: '1px solid rgba(192, 132, 252, 0.3)', fontFamily: 'DM Sans, sans-serif', fontSize: '12px', color: '#c084fc' }}>
                          {msg.text}
                        </div>
                      </div>
                    )}
                    {msg.type === 'timestamp' && (
                      <div className="text-center my-2" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#666' }}>{msg.text}</div>
                    )}
                    {msg.type === 'brand' && (
                      <div className="flex gap-2 items-start">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: 'rgba(192, 132, 252, 0.2)', color: '#c084fc', fontFamily: 'DM Sans, sans-serif', fontSize: '11px', fontWeight: 600 }}>
                          {selectedMatch.initials}
                        </div>
                        <div className="max-w-[70%]">
                          <div className="mb-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#c084fc' }}>{msg.sender}</div>
                          <div className="px-4 py-3 bg-[#1c1c1e] border border-[#2a2a2a] rounded-xl rounded-tl-none"
                            style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.6, color: '#e5e7eb' }}>
                            {msg.text}
                          </div>
                          {msg.seen && <div className="text-right mt-1" style={{ fontFamily: 'DM Mono, monospace', fontSize: '9px', color: '#666' }}>seen</div>}
                        </div>
                      </div>
                    )}
                    {msg.type === 'creator' && (
                      <div className="flex justify-end">
                        <div className="px-4 py-3 bg-[#c084fc] text-[#0d0d0d] rounded-xl rounded-tr-none max-w-[70%]"
                          style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px', lineHeight: 1.6 }}>
                          {msg.text}
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="bg-[#0d0d0d] border-t border-[#1e1e1e] px-6 py-3.5">
              <div className="flex gap-3">
                <input type="text" value={messageText} onChange={(e) => setMessageText(e.target.value)} placeholder="type a message..."
                  className="flex-1 px-4 py-2 border border-[#2a2a2a] rounded-lg focus:border-[#c084fc] focus:outline-none bg-[#1c1c1e] text-white placeholder:text-[#666]"
                  style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '14px' }} />
                <button className="px-6 py-2 bg-[#c084fc] text-[#0d0d0d] rounded-lg hover:brightness-110 transition-colors flex items-center gap-2"
                  style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', textTransform: 'uppercase', fontWeight: 600 }}>
                  send →
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center">
            <h3 className="text-xl mb-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, color: '#666' }}>select a match</h3>
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '13px', fontWeight: 300, color: '#666' }}>to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
}