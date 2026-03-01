import { useState, useEffect } from 'react';

const Countdown = () => {
  const [seconds, setSeconds] = useState(() => {
    const stored = sessionStorage.getItem('countdown_start');
    if (stored) {
      const elapsed = Math.floor((Date.now() - parseInt(stored)) / 1000);
      return Math.max(0, 108000 - elapsed);
    }
    sessionStorage.setItem('countdown_start', Date.now().toString());
    return 108000; // 30 hours
  });

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(interval);
  }, []);

  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  const progress = ((108000 - seconds) / 108000) * 100;

  return (
    <div className="flex flex-col items-center gap-6">
      <p className="text-neon tracking-[8px] text-sm md:text-base" style={{ fontFamily: 'Orbitron' }}>
        GRID RECONNECT IN
      </p>

      {/* Circular progress ring */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="90" fill="none" stroke="hsl(180,60%,15%)" strokeWidth="2" />
          <circle
            cx="100" cy="100" r="90" fill="none"
            stroke="hsl(174,100%,50%)"
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * 90}`}
            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 8px hsl(174,100%,50%))' }}
          />
        </svg>

        <div className="text-center z-10">
          <div
            className="text-neon text-glow-cyan text-3xl md:text-5xl font-black tracking-[10px] md:tracking-[15px]"
            style={{ fontFamily: 'Orbitron', animation: 'pulse-glow 3s ease-in-out infinite' }}
          >
            {pad(d)}:{pad(h)}:{pad(m)}:{pad(s)}
          </div>
          <p className="text-muted-foreground text-xs mt-2 tracking-widest" style={{ fontFamily: 'Rajdhani' }}>
            DD : HH : MM : SS
          </p>
        </div>
      </div>
    </div>
  );
};

export default Countdown;
