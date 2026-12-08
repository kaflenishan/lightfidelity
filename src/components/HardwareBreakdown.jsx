import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RECEIVER_PARTS, TRANSMITTER_PARTS } from '../data/lifiData';

export default function HardwareBreakdown() {
  const [unit, setUnit] = useState('transmitter');
  const [selectedId, setSelectedId] = useState(TRANSMITTER_PARTS[0].id);

  const parts = unit === 'transmitter' ? TRANSMITTER_PARTS : RECEIVER_PARTS;

  const handleUnitChange = (nextUnit) => {
    setUnit(nextUnit);
    const nextList = nextUnit === 'transmitter' ? TRANSMITTER_PARTS : RECEIVER_PARTS;
    setSelectedId(nextList[0].id);
  };

  return (
    <section id="architecture" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__kicker">Hardware Architecture</span>
          <h2 className="section__title">Inside Our Li-Fi Audio Prototype</h2>
          <p className="section__lead">
            Inspect every component from the exploded 3D model above. The transmitter converts
            wireless audio into modulated light; the receiver harvests those photons back into sound.
          </p>
        </div>

        <div className="hardware-tabs" role="tablist" aria-label="Select hardware unit">
          <button
            type="button"
            role="tab"
            aria-selected={unit === 'transmitter'}
            className={`hardware-tab ${unit === 'transmitter' ? 'hardware-tab--active' : ''}`}
            onClick={() => handleUnitChange('transmitter')}
          >
            Transmitter Unit (6 Parts)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={unit === 'receiver'}
            className={`hardware-tab ${unit === 'receiver' ? 'hardware-tab--active' : ''}`}
            onClick={() => handleUnitChange('receiver')}
          >
            Receiver Unit (8 Parts)
          </button>
        </div>

        <div className="hardware-grid">
          {parts.map((part) => (
            <button
              key={part.id}
              type="button"
              className={`part-card ${selectedId === part.id ? 'part-card--active' : ''}`}
              onClick={() => setSelectedId(part.id)}
            >
              <div className="part-card__role">{part.role}</div>
              <div className="part-card__name">{part.name}</div>
              <p className="part-card__detail">{part.detail}</p>
            </button>
          ))}
        </div>

        <div className="signal-chain" aria-label="End-to-end optical signal path">
          <div className="signal-chain__step">
            <span className="signal-chain__badge">1. Input</span>
            <span>Bluetooth Audio</span>
          </div>
          <ArrowRight size={16} color="#6c7788" />
          <div className="signal-chain__step">
            <span className="signal-chain__badge">2. Modulate</span>
            <span>Main PCB</span>
          </div>
          <ArrowRight size={16} color="#6c7788" />
          <div className="signal-chain__step">
            <span className="signal-chain__badge">3. Emit</span>
            <span>LED + Lens Beam</span>
          </div>
          <ArrowRight size={16} color="#6c7788" />
          <div className="signal-chain__step">
            <span className="signal-chain__badge">4. Harvest</span>
            <span>Solar Panel &amp; Sensor</span>
          </div>
          <ArrowRight size={16} color="#6c7788" />
          <div className="signal-chain__step">
            <span className="signal-chain__badge">5. Output</span>
            <span>Amp PCB &rarr; Speakers</span>
          </div>
        </div>
      </div>
    </section>
  );
}
