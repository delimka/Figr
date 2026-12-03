import { useEffect, useRef, type RefObject } from 'react';
import { cn } from '@/lib/utils';

/**
 * Animated welding scene behind the home hero. The arc is placed at `anchor`, an empty element in the
 * hero layout, so the composition follows the responsive grid. The canvas carries the intro camera
 * move (`hero-scene` and `intro-camera` in globals.css). The engine loads after first paint, pauses
 * off screen, and shows a single still frame when the visitor prefers reduced motion.
 */
export function WeldingScene({ anchor, className }: { anchor: RefObject<HTMLElement | null>; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let disposed = false;
    let cleanup = () => {};

    void import('./welding-engine').then(({ createWeldingScene }) => {
      if (disposed) return;
      const scene = createWeldingScene(canvas);
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let frame = 0;
      let last = 0;
      let visible = true;
      let ready = false;

      const measure = () => {
        const parent = canvas.offsetParent;
        const target = anchor.current?.getBoundingClientRect();
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
        if (!(parent instanceof HTMLElement) || !target || !width || !height) return;
        // Offsets ignore the intro camera transform, so the layout is measured in its final position.
        const frame = parent.getBoundingClientRect();
        const originX = frame.left + canvas.offsetLeft;
        const originY = frame.top + canvas.offsetTop;
        // Phones and tablets: the arc ends up in the top right corner above the copy.
        // Desktops: the arc sits in the right column.
        const compact = frame.width < 1024;
        const scale = Math.min(1.1, Math.max(0.62, frame.width / 1440));
        const left = target.left - originX;
        const top = target.top - originY;
        const arcX = left + target.width * (compact ? 0.78 : 0.4);
        const arcY = top + target.height * (compact ? 0.62 : 0.6);
        scene.resize({
          width,
          height,
          arcX,
          arcY,
          // The plate runs to the bottom edge of the hero.
          edgeY: height,
          top: -canvas.offsetTop,
          torchAngle: compact ? -0.62 : -1.0,
          scale,
          dpr: Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2),
          compact,
          quietLeft: compact ? 0 : left,
        });
        canvas.style.setProperty('--arc-x', `${arcX}px`);
        canvas.style.setProperty('--arc-y', `${arcY}px`);
        scene.warmUp(ready ? 0.6 : 2.4);
        ready = true;
        scene.draw();
        canvas.dataset.ready = 'true';
      };

      const loop = (now: number) => {
        frame = 0;
        if (!visible || reducedMotion.matches) return;
        scene.frame(last ? (now - last) / 1000 : 1 / 60);
        last = now;
        frame = requestAnimationFrame(loop);
      };
      const start = () => {
        if (frame || !visible || reducedMotion.matches || document.hidden) return;
        last = 0;
        frame = requestAnimationFrame(loop);
      };
      const stop = () => {
        cancelAnimationFrame(frame);
        frame = 0;
      };

      const resizeObserver = new ResizeObserver(() => measure());
      resizeObserver.observe(canvas);
      const intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      });
      intersectionObserver.observe(canvas);
      const onVisibility = () => (document.hidden ? stop() : start());
      const onMotionChange = () => (reducedMotion.matches ? stop() : start());
      document.addEventListener('visibilitychange', onVisibility);
      reducedMotion.addEventListener('change', onMotionChange);

      measure();
      start();

      cleanup = () => {
        stop();
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener('visibilitychange', onVisibility);
        reducedMotion.removeEventListener('change', onMotionChange);
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [anchor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn(
        // Static glow at the arc until the first frame is drawn (and for visitors without JavaScript).
        'hero-scene intro-camera bg-steel-950 bg-[radial-gradient(ellipse_at_64%_42%,rgba(255,140,60,0.28),transparent_40%)] lg:bg-[radial-gradient(ellipse_at_76%_60%,rgba(255,140,60,0.28),transparent_38%)]',
        className,
      )}
    />
  );
}
