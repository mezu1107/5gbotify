const HudBar = () => {
  const stats = [
    { label: 'Latency', value: 'OFFLINE ∞ms' },
    { label: 'Crew', value: 'LOCKED' },
    { label: 'Signal', value: '0%' },
    { label: 'Orbit Sync', value: 'EVOLVING' },
    { label: 'Cycle ETA', value: 'Calc...' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b neon-border" style={{ background: 'rgba(5,5,5,0.92)', backdropFilter: 'blur(10px)' }}>
      <div className="flex items-center justify-between px-4 py-2 max-w-[1600px] mx-auto">
        {/* Logo */}
        <div className="text-neon text-glow-cyan font-bold tracking-[6px] text-lg md:text-2xl" style={{ fontFamily: 'Orbitron' }}>
          5GBOTIFY
        </div>

        {/* Center status */}
        <div className="hidden md:flex items-center gap-2 text-xs" style={{ fontFamily: 'Orbitron' }}>
          <span
            className="inline-block w-2 h-2 rounded-full bg-destructive"
            style={{ animation: 'live-pulse 1.5s ease-in-out infinite' }}
          />
          <span className="text-destructive text-glow-red tracking-widest">
            CORE EVOLUTION PROTOCOL — ACTIVE
          </span>
        </div>

        {/* Stats */}
        <div className="hidden lg:flex items-center gap-2">
          {stats.map((s) => (
            <div
              key={s.label}
              className="neon-border box-glow-cyan px-2 py-1 text-[10px] rounded-md"
              style={{ fontFamily: 'Rajdhani', background: 'rgba(0,255,200,0.03)' }}
            >
              <span className="text-muted-foreground">{s.label}:</span>{' '}
              <span className="text-neon font-bold">{s.value}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default HudBar;
