import { useEffect, useRef, useState } from 'react';
import './LoadingScreen.css';

const HERO_IMAGE = '/images/rosette-hero.jpg';
const SEEN_KEY = 'rosette-intro-seen';

const END_FRAME = { left: -0.0031, top: -0.0228, width: 1.0032, height: 0.9903 };

function shouldPlay() {
  return (
    window.location.pathname === '/' &&
    !sessionStorage.getItem(SEEN_KEY) &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function findPhoto(image: HTMLImageElement) {
  const hero = document.querySelector('.hero');
  if (!hero || !image.naturalWidth) return null;

  const box = hero.getBoundingClientRect();
  const scale = Math.max(
    box.width / image.naturalWidth,
    box.height / image.naturalHeight
  );
  const width = image.naturalWidth * scale;
  const height = image.naturalHeight * scale;

  const positionX = parseFloat(getComputedStyle(hero).backgroundPositionX) / 100;

  return {
    left: box.left + (box.width - width) * (Number.isNaN(positionX) ? 0.5 : positionX),
    top: box.top + (box.height - height) / 2,
    width,
    height,
  };
}

function LoadingScreen() {
  const [visible, setVisible] = useState(shouldPlay);
  const [leaving, setLeaving] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!visible) return;

    const video = videoRef.current!;
    const photo = photoRef.current!;
    let frame = 0;

    const draw = () => {
      const target = findPhoto(photo);

      const cover = Math.max(window.innerWidth / 864, window.innerHeight / 480);
      const start = {
        left: (window.innerWidth - 864 * cover) / 2,
        top: (window.innerHeight - 480 * cover) / 2,
        width: 864 * cover,
        height: 480 * cover,
      };
      const end = target
        ? {
            left: target.left + END_FRAME.left * target.width,
            top: target.top + END_FRAME.top * target.height,
            width: END_FRAME.width * target.width,
            height: END_FRAME.height * target.height,
          }
        : start;

      let t = Math.min(1, Math.max(0, (video.currentTime - 3) / 3.5));
      t = t * t * (3 - 2 * t);
      const mix = (from: number, to: number) => `${from + (to - from) * t}px`;

      video.style.left = mix(start.left, end.left);
      video.style.top = mix(start.top, end.top);
      video.style.width = mix(start.width, end.width);
      video.style.height = mix(start.height, end.height);

      if (target) {
        photo.style.left = `${target.left}px`;
        photo.style.top = `${target.top}px`;
        photo.style.width = `${target.width}px`;
        photo.style.height = `${target.height}px`;
        photo.style.opacity = t > 0.3 ? '1' : '0';
      }

      frame = requestAnimationFrame(draw);
    };

    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    draw();

    const leave = () => setLeaving(true);

    let timer = window.setTimeout(leave, 6000);

    const started = () => {
      setPlaying(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(leave, 14000);
    };

    video.addEventListener('playing', started);
    video.muted = true;
    video.play().catch(leave);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      video.removeEventListener('playing', started);
      document.documentElement.style.overflow = '';
    };
  }, [visible]);

  useEffect(() => {
    if (!leaving) return;

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(SEEN_KEY, 'yes');
      setVisible(false);
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [leaving]);

  if (!visible) return null;

  return (
    <div
      className={`loading-screen${playing ? ' playing' : ''}${leaving ? ' leaving' : ''}`}
    >
      <img ref={photoRef} className="loading-photo" src={HERO_IMAGE} alt="" />

      <video
        ref={videoRef}
        className="loading-video"
        src="/images/videos/pour.mp4"
        muted
        playsInline
        preload="auto"
        onEnded={() => setLeaving(true)}
        onError={() => setLeaving(true)}
      />

      <p className="loading-caption">Something lovely is brewing...</p>

      <button type="button" className="loading-skip" onClick={() => setLeaving(true)}>
        Skip
      </button>
    </div>
  );
}

export default LoadingScreen;