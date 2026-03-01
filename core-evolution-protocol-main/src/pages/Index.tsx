import { useState, useEffect, useCallback } from 'react';
import ParticleNetwork from '@/components/ParticleNetwork';
import HudBar from '@/components/HudBar';
import Countdown from '@/components/Countdown';
import StatusDashboard from '@/components/StatusDashboard';
import ActivityFeed from '@/components/ActivityFeed';
import UpgradeModal, { NotifyForm } from '@/components/UpgradeModal';

const Index = () => {
  const [isMagenta, setIsMagenta] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [operatorCount, setOperatorCount] = useState(1847);
  const [typedText, setTypedText] = useState('');
  const [progressWidth, setProgressWidth] = useState(68);
  const [glitch, setGlitch] = useState(true);

  const subtitle = "Rewiring the network for hyper-speed boosts and quantum earnings...";

  // Typing effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= subtitle.length) {
        setTypedText(subtitle.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 45);
    return () => clearInterval(interval);
  }, []);

  // Glitch on load
  useEffect(() => {
    const t = setTimeout(() => setGlitch(false), 2500);
    return () => clearTimeout(t);
  }, []);

  // Operator counter
  useEffect(() => {
    const interval = setInterval(() => {
      setOperatorCount((c) => c + Math.floor(Math.random() * 5) + 1);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Progress bar
  useEffect(() => {
    const interval = setInterval(() => {
      setProgressWidth((w) => Math.min(w + 0.05, 95));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.key === 'r' || e.key === 'R') window.location.reload();
    if (e.key === 'm' || e.key === 'M') setModalOpen((o) => !o);
    if (e.key === 'b' || e.key === 'B') {
      document.body.style.filter = 'brightness(3) hue-rotate(90deg)';
      setTimeout(() => { document.body.style.filter = ''; }, 300);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    // Console easter egg
    (window as any).boost = () => {
      alert('⚡ BOOST ACTIVATED — You are now a priority operator!');
      document.body.style.filter = 'brightness(2) saturate(2)';
      setTimeout(() => { document.body.style.filter = ''; }, 500);
    };
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className={`min-h-screen relative ${isMagenta ? 'theme-magenta' : ''} scanlines`}>
      {/* Global progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div
          className="h-full bg-neon transition-all duration-1000"
          style={{ width: `${progressWidth}%`, boxShadow: '0 0 10px hsl(174,100%,50%)' }}
        />
      </div>

      <ParticleNetwork />
      <HudBar />

      <main className={`relative z-10 pt-24 pb-16 ${glitch ? 'glitch-on-load' : ''}`}>
        {/* Hero */}
        <section className="flex flex-col items-center text-center px-4 py-12 md:py-20">
          <h1
            className="text-neon text-glow-cyan text-3xl sm:text-5xl md:text-6xl lg:text-[5.8rem] font-black tracking-[4px] md:tracking-[8px] leading-tight mb-6"
            style={{ fontFamily: 'Orbitron' }}
          >
            SYSTEM UPGRADE<br />PROTOCOL ACTIVE
          </h1>

          <p className="text-foreground text-lg md:text-xl h-8 mb-8" style={{ fontFamily: 'Rajdhani' }}>
            {typedText}
            <span
              className="inline-block w-0.5 h-5 ml-1 align-middle"
              style={{
                background: 'hsl(174,100%,50%)',
                animation: 'typing-cursor 0.8s step-end infinite',
              }}
            />
          </p>

          <div className="max-w-3xl text-muted-foreground text-sm md:text-base leading-relaxed mb-12 space-y-3" style={{ fontFamily: 'Rajdhani', lineHeight: '1.8' }}>
            <p>
              We are currently integrating next-gen security vaults, optimized earning algorithms,
              ultra-fast boost infrastructure, and expanded signal nodes.
            </p>
            <p className="text-foreground font-bold">
              Result: Stronger connections. Bigger daily rewards. Insane performance multipliers.
            </p>
            <p>
              The grid is evolving — the next era is loading now. Get ready, operators.
            </p>
          </div>
        </section>

        {/* Countdown */}
        <section className="py-8 md:py-12">
          <Countdown />
        </section>

        {/* Status Dashboard */}
        <section className="py-12 md:py-16">
          <h2
            className="text-neon text-glow-cyan text-xs md:text-sm tracking-[6px] text-center mb-8"
            style={{ fontFamily: 'Orbitron' }}
          >
            STATUS DASHBOARD
          </h2>
          <StatusDashboard />
        </section>

        {/* Engagement */}
        <section className="py-12 flex flex-col items-center gap-8 px-4">
          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 rounded-lg neon-border-strong text-neon text-xs font-bold tracking-[3px] transition-all hover:box-glow-cyan-strong hover:bg-neon hover:text-background"
              style={{ fontFamily: 'Orbitron' }}
            >
              REFRESH GRID
            </button>
            <button
              onClick={() => setIsMagenta((m) => !m)}
              className="px-6 py-2.5 rounded-lg text-xs font-bold tracking-[3px] transition-all hover:box-glow-cyan-strong"
              style={{
                fontFamily: 'Orbitron',
                border: '1px solid hsl(300,100%,50%,0.5)',
                color: 'hsl(300,100%,70%)',
              }}
            >
              SWITCH NEON
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="px-6 py-2.5 rounded-lg neon-border text-neon text-xs font-bold tracking-[3px] transition-all hover:box-glow-cyan-strong"
              style={{ fontFamily: 'Orbitron' }}
            >
              UPGRADE ROADMAP
            </button>
          </div>

          {/* Operator counter */}
          <p className="text-muted-foreground text-sm" style={{ fontFamily: 'Rajdhani' }}>
            Operators in queue:{' '}
            <span className="text-neon font-bold text-lg">{operatorCount.toLocaleString()} ↑</span>
          </p>

          {/* Notify form */}
          <div className="w-full max-w-md">
            <p className="text-center text-xs text-muted-foreground mb-3 tracking-widest" style={{ fontFamily: 'Orbitron' }}>
              GET PRIORITY ACCESS
            </p>
            <NotifyForm />
          </div>
        </section>

        {/* Activity Feed */}
        <section className="py-8">
          <ActivityFeed />
        </section>

        {/* Footer */}
        <footer className="text-center py-12 px-4 border-t neon-border" style={{ borderColor: 'hsl(180,60%,15%,0.3)' }}>
          <div className="flex justify-center gap-6 mb-6">
            {['Telegram', 'X / Twitter', 'Discord'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-muted-foreground text-sm hover:text-neon hover:text-glow-cyan transition-all"
                style={{ fontFamily: 'Rajdhani' }}
              >
                {social}
              </a>
            ))}
          </div>
          <p className="text-muted-foreground text-xs" style={{ fontFamily: 'Rajdhani' }}>
            Team 5gBotify • 24/7 Evolution Cycle • Estimated: ~30 hours • Stay boosted 🔥
          </p>
          <p className="text-muted-foreground text-[10px] mt-2 opacity-40" style={{ fontFamily: 'Rajdhani' }}>
            Keys: R = Refresh | M = Roadmap | B = Boost
          </p>
        </footer>
      </main>

      <UpgradeModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};

export default Index;
