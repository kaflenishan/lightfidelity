import { useRef } from 'react';
import { Play } from 'lucide-react';

const CHAPTERS = [
  { label: '01 · Introduction to Li-Fi', time: 0, display: '00:00' },
  { label: '02 · Transmitter & Light Modulation', time: 22, display: '00:22' },
  { label: '03 · Solar Receiver & Audio Output', time: 48, display: '00:48' },
  { label: '04 · Future Applications', time: 72, display: '01:12' },
];

export default function DocumentaryTheater() {
  const videoRef = useRef(null);

  const jumpToTime = (seconds) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    vid.play().catch(() => {});
  };

  return (
    <section id="documentary" className="section section--alt" style={{ paddingTop: 24 }}>
      <div className="container">
        <div className="section__header">
          <span className="section__kicker">Short Documentary</span>
          <h2 className="section__title">Lify Introduction</h2>
          <p className="section__lead">
            A 95-second documentary explaining how our Li-Fi model transmits wireless audio using
            visible light—recorded for this exhibition.
          </p>
        </div>

        <div className="doc-grid">
          <div className="doc-player-wrap">
            <video
              ref={videoRef}
              className="doc-video"
              controls
              playsInline
              preload="metadata"
              poster="/media/lifi-doc-thumbnail.jpg"
            >
              <source src="/media/lifi-documentary.mp4" type="video/mp4" />
              Your browser does not support HTML5 video playback.
            </video>
          </div>

          <aside className="doc-meta-card">
            <div className="doc-meta-card__badge">
              <Play size={12} />
              <span>01:35 · 1080p Exhibition Cut</span>
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>
              Quick Chapter Jump
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
              Select a segment below to jump straight to that part of the demonstration.
            </p>

            <ul className="doc-chapters">
              {CHAPTERS.map((ch) => (
                <li key={ch.label}>
                  <button
                    type="button"
                    className="doc-chapter-btn"
                    onClick={() => jumpToTime(ch.time)}
                  >
                    <span>{ch.label}</span>
                    <span className="doc-chapter-time">{ch.display}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
