import { useState, useEffect } from 'react';

const statusCards = [
  { title: 'Firewall Reinforcement', value: '82% Deployed', bar: 82, color: 'hsl(174,100%,50%)' },
  { title: 'Algorithm Optimization', value: 'Phase 3 Active', bar: 65, color: 'hsl(197,100%,50%)' },
  { title: 'Boost Nodes', value: 'Charging 45%', bar: 45, color: 'hsl(155,100%,49%)' },
  { title: 'Data Vaults', value: 'Securing...', bar: 30, color: 'hsl(300,100%,50%)' },
  { title: 'Signal Bandwidth', value: 'Upgrading ×10', bar: 70, color: 'hsl(174,100%,50%)' },
  { title: 'Earning Cycles', value: 'Recalibrating', bar: 55, color: 'hsl(345,100%,50%)' },
];

const StatusDashboard = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-5xl mx-auto px-4">
      {statusCards.map((card, i) => (
        <div
          key={card.title}
          className="neon-border box-glow-cyan rounded-xl p-4 transition-all duration-300 hover:box-glow-cyan-strong hover:-translate-y-1"
          style={{
            background: 'rgba(10,10,10,0.85)',
            animationDelay: `${i * 0.1}s`,
          }}
        >
          <h3
            className="text-neon text-xs tracking-[3px] mb-1"
            style={{ fontFamily: 'Orbitron' }}
          >
            {card.title}
          </h3>
          <p className="text-foreground text-sm font-bold mb-3" style={{ fontFamily: 'Rajdhani' }}>
            {card.value}
          </p>
          <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <div
              className="h-full rounded-full transition-all duration-[2s] ease-out"
              style={{
                width: mounted ? `${card.bar}%` : '0%',
                background: card.color,
                boxShadow: `0 0 8px ${card.color}`,
                animation: 'bar-fill 2s ease-out',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatusDashboard;
