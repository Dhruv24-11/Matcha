'use client';

import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

const notifications = [
  { id: 1, text: '@sarah.creates matched your Nike campaign', time: '2m ago', unread: true },
  { id: 2, text: '@mike.vlogs matched your Zara campaign', time: '18m ago', unread: true },
  { id: 3, text: '14 new applicants on Apple Music Drop', time: '1h ago', unread: true },
  { id: 4, text: 'Glossier campaign deliverable submitted', time: '3h ago', unread: false },
  { id: 5, text: 'Your Oatly campaign draft is ready to launch', time: '5h ago', unread: false },
];

export default function NotificationDropdown({ onClose }) {
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <motion.div
      ref={dropdownRef}
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      className="absolute right-0 top-full mt-2 w-[320px] bg-white border border-[#e5e7eb] rounded-lg shadow-2xl overflow-hidden z-50"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#e5e7eb]">
        <div className="uppercase tracking-[0.15em]" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
          // notifications
        </div>
        <span
          className="px-2 py-0.5 rounded"
          style={{
            background: '#f5f3ff',
            color: '#c084fc',
            fontFamily: 'DM Mono, monospace',
            fontSize: '10px',
            fontWeight: 500,
          }}
        >
          3 unread
        </span>
      </div>

      <div className="max-h-[400px] overflow-y-auto">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex gap-3 px-4 py-3 border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors cursor-pointer"
          >
            <div
              className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
              style={{ background: notif.unread ? '#3d6b45' : '#d1d5db' }}
            />
            <div className="flex-1">
              <p
                className="mb-1"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontSize: '13px',
                  lineHeight: 1.5,
                  color: notif.unread ? '#111827' : '#6b7280',
                  fontWeight: notif.unread ? 400 : 300,
                }}
              >
                {notif.text}
              </p>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
                {notif.time}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
