import { useState, useEffect, useRef } from 'react';

const fakeLogs = [
  'Operator #472 joined the queue',
  'Boost request processed for Node-X9',
  'Signal relay calibrated: +15dBm',
  'Node sync complete — Sector 7',
  'Firewall patch v3.8 deployed',
  'Earning cycle #1204 recalibrated',
  'Operator #891 queued for priority',
  'Data vault encryption: AES-512 active',
  'Bandwidth upgrade: 10Gbps → 100Gbps',
  'Orbit sync handshake established',
  'Operator #213 boost confirmed ×5',
  'New security protocol loaded',
];

const ActivityFeed = () => {
  const [logs, setLogs] = useState<string[]>([fakeLogs[0]]);
  const feedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let idx = 1;
    const interval = setInterval(() => {
      setLogs((prev) => [...prev.slice(-8), fakeLogs[idx % fakeLogs.length]]);
      idx++;
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [logs]);

  return (
    <div className="w-full max-w-md mx-auto">
      <h3 className="text-neon text-xs tracking-[4px] mb-3 text-center" style={{ fontFamily: 'Orbitron' }}>
        LIVE ACTIVITY FEED
      </h3>
      <div
        ref={feedRef}
        className="neon-border rounded-lg p-3 h-40 overflow-y-auto space-y-1"
        style={{ background: 'rgba(5,5,5,0.9)' }}
      >
        {logs.map((log, i) => (
          <div key={i} className="text-xs flex items-start gap-2" style={{ fontFamily: 'Rajdhani' }}>
            <span className="text-neon opacity-50">▸</span>
            <span className="text-muted-foreground">{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
