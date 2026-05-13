'use client';

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#e5e7eb]">
      <div className="max-w-[1100px] mx-auto px-12 py-4 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center">
          <a href="/" className="text-2xl" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800 }}>
            <span style={{ color: '#3d6b45' }}>mat</span>
            <span style={{ color: '#c084fc' }}>cha</span>
          </a>
        </div>

        <div className="flex gap-8 items-center flex-wrap">
          <a href="#how" className="uppercase tracking-[0.2em] whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 400 }}>
            how it works
          </a>
          <a href="#brands" className="uppercase tracking-[0.2em] whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 400 }}>
            for brands
          </a>
          <a href="#creators" className="uppercase tracking-[0.2em] whitespace-nowrap" style={{ fontFamily: 'DM Mono, monospace', fontSize: '11px', fontWeight: 400 }}>
            for creators
          </a>
        </div>

        <div className="flex gap-2">
          <a
            href="/auth"
            className="px-6 py-2 rounded-md border border-[#e5e7eb] whitespace-nowrap hover:bg-[#f9fafb] transition-colors"
            style={{ background: 'white', color: '#111827', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 400 }}
          >
            sign in
          </a>
          <a
            href="/auth"
            className="px-6 py-2 rounded-md text-white whitespace-nowrap hover:bg-[#0f172a] transition-colors"
            style={{ background: '#111827', fontFamily: 'DM Sans, sans-serif', fontSize: '14px', fontWeight: 400 }}
          >
            get started
          </a>
        </div>
      </div>
    </nav>
  );
}