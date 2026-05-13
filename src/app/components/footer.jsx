'use client';

export default function Footer() {
  return (
    <footer className="bg-[#fafafa] border-t border-[#e5e7eb] py-8 px-12">
      <div className="max-w-[1100px] mx-auto flex items-center justify-between">
        <div className="text-2xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
          <span style={{ color: '#3d6b45' }}>mat</span>
          <span style={{ color: '#c084fc' }}>cha</span>
        </div>

        <div className="text-center" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
          © 2025 matcha — hinge for brand deals ✦ built for hackathon
        </div>

        <div className="flex gap-4" style={{ fontFamily: 'DM Mono, monospace', fontSize: '10px', color: '#9ca3af' }}>
          <a href="#" className="hover:text-[#111827] transition-colors">
            privacy
          </a>
          <span>·</span>
          <a href="#" className="hover:text-[#111827] transition-colors">
            terms
          </a>
        </div>
      </div>
    </footer>
  );
}
