import { useEffect, useRef, useState } from 'react';
import { FRAMES, SCROLL_STAGES } from '../data/lifiData';

export default function ScrollHeroModel() {
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const lastDrawnRef = useRef(-1);
  const currentFrameRef = useRef(0);

  const [frameIndex, setFrameIndex] = useState(0);

  const drawResponsiveFrame = (index) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displayW = canvas.clientWidth;
    const displayH = canvas.clientHeight;
    if (displayW === 0 || displayH === 0) return;

    const targetW = Math.round(displayW * dpr);
    const targetH = Math.round(displayH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fill studio background so portrait mobile/tablet screens blend seamlessly
    ctx.fillStyle = '#c8cbcf';
    ctx.fillRect(0, 0, displayW, displayH);

    // Landscape: object-fit cover. Portrait (mobile/tablet): fit full width so TX & RX stay visible
    const isPortrait = displayW < displayH;
    const scale = isPortrait
      ? Math.min(displayW / img.naturalWidth, displayH / img.naturalHeight)
      : Math.max(displayW / img.naturalWidth, displayH / img.naturalHeight);

    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const offsetX = (displayW - drawW) / 2;
    const offsetY = isPortrait
      ? (displayH - drawH) * 0.62
      : (displayH - drawH) / 2;

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
    lastDrawnRef.current = index;
  };

  // Preload all 60 frames and draw frame 0 immediately when ready
  useEffect(() => {
    let cancelled = false;
    imagesRef.current = FRAMES.map((src, idx) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (!cancelled && idx === currentFrameRef.current && lastDrawnRef.current !== idx) {
          drawResponsiveFrame(idx);
        }
      };
      return img;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // 60fps requestAnimationFrame scroll loop; only redraws when frameIndex changes
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const track = trackRef.current;
      if (!track) return;

      const rect = track.getBoundingClientRect();
      const totalScrollable = track.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const scrolled = Math.min(Math.max(-rect.top, 0), totalScrollable);
      const ratio = scrolled / totalScrollable;
      const nextIndex = Math.min(
        FRAMES.length - 1,
        Math.max(0, Math.round(ratio * (FRAMES.length - 1)))
      );

      currentFrameRef.current = nextIndex;

      if (nextIndex !== lastDrawnRef.current) {
        setFrameIndex(nextIndex);
        drawResponsiveFrame(nextIndex);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    const onResize = () => {
      lastDrawnRef.current = -1;
      drawResponsiveFrame(currentFrameRef.current);
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeStage =
    SCROLL_STAGES.find(
      (stage) => frameIndex >= stage.range[0] && frameIndex <= stage.range[1]
    ) || SCROLL_STAGES[0];

  return (
    <section
      id="top"
      ref={trackRef}
      className="scroll-canvas-hero"
      aria-label="Interactive Li-Fi hardware 60-frame scroll animation"
    >
      <div className="scroll-canvas-hero__sticky">
        <canvas
          ref={canvasRef}
          className="scroll-canvas-hero__canvas"
          aria-label={`Li-Fi 3D model frame ${frameIndex + 1} of ${FRAMES.length}`}
        />

        <div className="scroll-canvas-hero__vignette" aria-hidden="true" />

        <div className="container scroll-canvas-hero__overlay-top">
          <div className="scroll-canvas-hero__pill">
            <span>{activeStage.eyebrow}</span>
            <span>·</span>
            <span>
              Frame {String(frameIndex + 1).padStart(2, '0')} / {FRAMES.length}
            </span>
          </div>
          <h1 className="scroll-canvas-hero__title">{activeStage.title}</h1>
          <p className="scroll-canvas-hero__subtitle">{activeStage.subtitle}</p>
        </div>
      </div>
    </section>
  );
}
