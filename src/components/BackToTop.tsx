import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const { language } = useLanguage();

  const getScrollTop = () =>
    window.scrollY ??
    window.pageYOffset ??
    document.scrollingElement?.scrollTop ??
    document.documentElement.scrollTop ??
    document.body.scrollTop ??
    0;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = getScrollTop();
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight
      );
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const maxScroll = Math.max(1, docHeight - viewportHeight);

      setVisible(scrollTop > 280);
      setProgress(Math.min(1, Math.max(0, scrollTop / maxScroll)));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, []);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
    setIsScrolling(false);
  }, []);

  const handleClick = () => {
    stopAnimation();

    const startY = getScrollTop();
    if (startY <= 0) return;

    const rootEl = document.documentElement;
    const bodyEl = document.body;
    const scroller = (document.scrollingElement as HTMLElement | null) || rootEl;

    const prevRootBehavior = rootEl.style.scrollBehavior;
    const prevBodyBehavior = bodyEl.style.scrollBehavior;
    rootEl.style.scrollBehavior = 'auto';
    bodyEl.style.scrollBehavior = 'auto';

    const startTime = performance.now();
    // Deliberate, gradual duration so the page glides smoothly from bottom to top on both desktop & mobile
    const duration = Math.min(1450, Math.max(750, startY * 0.36));

    const cancelOnUserInput = (event: Event) => {
      // Ignore residual trackpad momentum or finger lift immediately after tapping the button
      if (performance.now() - startTime < 160) return;
      if (event.target instanceof Node && buttonRef.current?.contains(event.target)) return;
      stopAnimation();
    };

    window.addEventListener('wheel', cancelOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
    window.addEventListener('keydown', cancelOnUserInput, { passive: true });

    cleanupRef.current = () => {
      rootEl.style.scrollBehavior = prevRootBehavior;
      bodyEl.style.scrollBehavior = prevBodyBehavior;
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
      window.removeEventListener('keydown', cancelOnUserInput);
    };

    setIsScrolling(true);

    // Gentle start, steady glide, soft deceleration at the top
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const nextY = startY * (1 - easeInOutCubic(t));

      scroller.scrollTop = nextY;
      window.scrollTo(0, nextY);

      if (t < 1 && nextY > 0.5) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        scroller.scrollTop = 0;
        window.scrollTo(0, 0);
        stopAnimation();
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const label = language === 'vi' ? 'Quay lại đầu trang' : 'Back to top';
  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`group ojx-no-print fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-30 w-11 h-11 rounded-full bg-[#274E91] hover:bg-[#1E3D73] active:scale-95 text-white shadow-lg shadow-slate-900/20 flex items-center justify-center cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#274E91] ${
        visible
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto'
          : 'opacity-0 translate-y-4 scale-90 pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 44 44"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#9DB8E8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <ArrowUp
        className={`relative z-10 w-4 h-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolling ? '-translate-y-0.5' : 'group-hover:-translate-y-0.5'
        }`}
      />
    </button>
  );
}
