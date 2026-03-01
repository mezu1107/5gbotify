import { useState } from 'react';

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
}

const roadmapItems = [
  '⚡ Ultra-fast payout processing (< 30s)',
  '🔐 Quantum-resistant security vaults',
  '🎨 Complete UI/UX overhaul — HUD v4.0',
  '📡 Expanded signal coverage — 200+ nodes',
  '💰 New earning multiplier tiers (×5, ×10, ×25)',
  '🤖 AI-powered boost optimization engine',
  '🌐 Cross-chain wallet integration',
  '📊 Real-time analytics dashboard v2',
];

const UpgradeModal = ({ open, onClose }: UpgradeModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)' }}
      onClick={onClose}
    >
      <div
        className="neon-border-strong box-glow-cyan-strong rounded-2xl p-6 md:p-8 max-w-lg w-full relative"
        style={{ background: 'rgba(8,8,8,0.97)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-muted-foreground hover:text-neon transition-colors text-xl"
        >
          ✕
        </button>
        <h2
          className="text-neon text-glow-cyan text-lg tracking-[4px] mb-6"
          style={{ fontFamily: 'Orbitron' }}
        >
          UPGRADE ROADMAP
        </h2>
        <ul className="space-y-3">
          {roadmapItems.map((item, i) => (
            <li
              key={i}
              className="text-foreground text-sm pl-2 border-l-2 border-neon"
              style={{ fontFamily: 'Rajdhani', borderColor: 'hsl(174,100%,50%,0.3)' }}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default UpgradeModal;

export const NotifyForm = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 4000);
      setEmail('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md mx-auto">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="operator@email.com"
        required
        className="w-full px-4 py-2.5 rounded-lg neon-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:box-glow-cyan transition-all"
        style={{ background: 'rgba(0,255,200,0.04)', fontFamily: 'Rajdhani' }}
      />
      <button
        type="submit"
        className="whitespace-nowrap px-5 py-2.5 rounded-lg text-xs font-bold tracking-[2px] transition-all hover:box-glow-cyan-strong bg-neon text-background"
        style={{ fontFamily: 'Orbitron' }}
      >
        QUEUE PING
      </button>
      {submitted && (
        <span className="text-neon text-xs animate-fade-in" style={{ fontFamily: 'Rajdhani' }}>
          ✓ Ping queued — you'll be first online!
        </span>
      )}
    </form>
  );
};
