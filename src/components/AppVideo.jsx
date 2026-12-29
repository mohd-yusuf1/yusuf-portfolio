import { useEffect, useRef } from 'react';
import useReducedMotion from '../hooks/useReducedMotion';
import { withBase } from '../utils/paths';

// The browser may refuse to start a video; the poster stays visible then.
const play = (video) => video.play().catch(() => {});

// Loops a short silent clip while it is on screen. With `full`, plays the whole
// video with sound and controls instead.
export default function AppVideo({ clip, video, poster, label, full, onEnded }) {
  const ref = useRef(null);
  const wasFull = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) element.pause();
        else if (!full && !reducedMotion) play(element);
      },
      { threshold: 0.25 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [full, reducedMotion]);

  useEffect(() => {
    if (full && !wasFull.current) play(ref.current);
    wasFull.current = full;
  }, [full]);

  return (
    <video
      ref={ref}
      className={full ? 'is-full' : ''}
      src={withBase(full ? video : clip)}
      poster={withBase(poster)}
      aria-label={label}
      muted={!full}
      loop={!full}
      controls={full}
      playsInline
      preload="none"
      onEnded={onEnded}
    />
  );
}
