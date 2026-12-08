import { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, Waves } from 'lucide-react';

export default function OpticalLinkSimulator() {
  const [beamBlocked, setBeamBlocked] = useState(false);
  const [distance, setDistance] = useState(1.5);
  const [ambientLight, setAmbientLight] = useState(20);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let id = 0;
    let last = performance.now();
    const tick = (now) => {
      const dt = (now - last) / 1000;
      last = now;
      setPhase((p) => (p + dt * 6) % (Math.PI * 2));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);

  const rawStrength = Math.max(0, 100 - (distance - 0.5) * 12 - ambientLight * 0.45);
  const signalStrength = beamBlocked ? 0 : Math.round(rawStrength);
  const snrDb = beamBlocked ? '0.0 dB' : `${Math.max(4, (rawStrength * 0.34).toFixed(1))} dB`;

  // Generate modulated waveform path
  const wavePoints = Array.from({ length: 48 }, (_, i) => {
    const x = (i / 47) * 260;
    const amp = beamBlocked ? 1.5 : Math.max(4, (signalStrength / 100) * 24);
    const y = 32 + Math.sin(i * 0.55 + phase) * amp * Math.cos(i * 0.14);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <section id="simulator" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__kicker">Interactive Exhibition Lab</span>
          <h2 className="section__title">Test the Optical Light Link</h2>
          <p className="section__lead">
            Place a virtual obstacle in the beam path or increase ambient room glare to see why
            Li-Fi is physically confined to the room and immune to outside eavesdropping.
          </p>
        </div>

        <div className="sim-panel">
          <div className="sim-stage">
            <svg
              viewBox="0 0 800 210"
              width="100%"
              height="auto"
              role="img"
              aria-label="Li-Fi transmitter to receiver optical beam visualization"
            >
              <defs>
                <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.95" />
                  <stop
                    offset="100%"
                    stopColor="#38bdf8"
                    stopOpacity={beamBlocked ? 0.05 : Math.max(0.25, signalStrength / 100)}
                  />
                </linearGradient>
              </defs>

              {/* Transmitter */}
              <rect x="34" y="68" width="118" height="74" rx="10" fill="#e5e7eb" />
              <rect x="52" y="54" width="62" height="14" rx="4" fill="#ef4444" />
              <rect x="152" y="88" width="16" height="34" rx="4" fill="#1f2937" />
              <text x="93" y="164" textAnchor="middle" fill="#9aa7ba" fontSize="12" fontFamily="JetBrains Mono, monospace">
                TX (LED + LENS)
              </text>

              {/* Light Beam Cone */}
              <polygon
                points={
                  beamBlocked
                    ? '168,94 395,78 395,132 168,116'
                    : '168,94 612,56 612,154 168,116'
                }
                fill="url(#beamGrad)"
                opacity={beamBlocked ? 0.45 : Math.max(0.25, signalStrength / 110)}
              />

              {/* Modulated Pulse Line */}
              {!beamBlocked && (
                <line
                  x1="172"
                  y1="105"
                  x2="608"
                  y2="105"
                  stroke="#93c5fd"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  strokeDashoffset={-phase * 14}
                />
              )}

              {/* Obstacle */}
              {beamBlocked && (
                <g>
                  <rect x="386" y="42" width="24" height="126" rx="6" fill="#ef4444" />
                  <text
                    x="398"
                    y="28"
                    textAnchor="middle"
                    fill="#fca5a5"
                    fontSize="12"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    OBSTACLE BLOCKING BEAM
                  </text>
                </g>
              )}

              {/* Receiver */}
              <rect x="614" y="52" width="142" height="106" rx="12" fill="#f3f4f6" />
              <rect x="622" y="68" width="16" height="74" rx="4" fill="#1e293b" />
              <circle cx="694" cy="105" r="24" fill="#374151" />
              <circle cx="694" cy="105" r="10" fill="#111827" />
              <text x="685" y="180" textAnchor="middle" fill="#9aa7ba" fontSize="12" fontFamily="JetBrains Mono, monospace">
                RX (SOLAR + AMP)
              </text>
            </svg>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                marginTop: '14px',
                paddingTop: '14px',
                borderTop: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {beamBlocked ? (
                  <ShieldAlert size={20} color="#f87171" />
                ) : (
                  <ShieldCheck size={20} color="#34d399" />
                )}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: beamBlocked ? '#fca5a5' : '#6ee7b7',
                  }}
                >
                  {beamBlocked
                    ? 'LINK INTERRUPTED — ZERO LEAKAGE'
                    : `SIGNAL LOCKED · ${signalStrength}% STRENGTH · SNR ${snrDb}`}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Waves size={16} color="#93c5fd" />
                <svg width="260" height="64" viewBox="0 0 260 64" aria-hidden="true">
                  <path
                    d={wavePoints}
                    fill="none"
                    stroke={beamBlocked ? '#f87171' : '#60a5fa'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="sim-controls">
            <div className="sim-control">
              <div className="sim-control__head">
                <span>Line-of-Sight Path</span>
                <span className="sim-control__val">{beamBlocked ? 'Blocked' : 'Clear'}</span>
              </div>
              <button
                type="button"
                className={`sim-toggle-btn ${beamBlocked ? 'sim-toggle-btn--blocked' : ''}`}
                onClick={() => setBeamBlocked((b) => !b)}
              >
                {beamBlocked ? 'Remove Obstacle' : 'Block Light Beam'}
              </button>
            </div>

            <div className="sim-control">
              <div className="sim-control__head">
                <span>TX–RX Distance</span>
                <span className="sim-control__val">{distance.toFixed(1)} m</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="5.0"
                step="0.1"
                value={distance}
                onChange={(e) => setDistance(parseFloat(e.target.value))}
                className="sim-slider"
                aria-label="Transmitter to receiver distance in meters"
              />
            </div>

            <div className="sim-control">
              <div className="sim-control__head">
                <span>Ambient Room Glare</span>
                <span className="sim-control__val">{ambientLight}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="80"
                step="5"
                value={ambientLight}
                onChange={(e) => setAmbientLight(parseInt(e.target.value, 10))}
                className="sim-slider"
                aria-label="Ambient room glare percentage"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
