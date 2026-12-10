import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Responsive viewport scaling for the plugin window.
 * The UI is laid out on a fixed design canvas (DESIGN_WIDTH x DESIGN_HEIGHT, matching the
 * editor's default size) and uniformly scaled with transform: scale() so every control stays
 * visible when the host window is resized smaller (down to the 400x300 editor minimum).
 */
export const DESIGN_WIDTH = 1280;
export const DESIGN_HEIGHT = 800;

export default function ViewportScaler({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const update = () => {
      // Content may be taller than the design canvas (scrolling layouts): fit its real height.
      const contentH = Math.max(DESIGN_HEIGHT, canvasRef.current?.scrollHeight ?? DESIGN_HEIGHT);
      const s = Math.min(window.innerWidth / DESIGN_WIDTH, window.innerHeight / contentH);
      setScale(Number.isFinite(s) && s > 0 ? s : 1);
    };
    update();
    window.addEventListener('resize', update);
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
    if (ro && canvasRef.current) ro.observe(canvasRef.current);
    return () => {
      window.removeEventListener('resize', update);
      ro?.disconnect();
    };
  }, []);

  return (
    <div className="viewport-scale-shell">
      <div
        ref={canvasRef}
        className="viewport-scale-root"
        style={{ width: DESIGN_WIDTH, minHeight: DESIGN_HEIGHT, transform: `scale(${scale})`, transformOrigin: 'top left' }}
      >
        {children}
      </div>
    </div>
  );
}
