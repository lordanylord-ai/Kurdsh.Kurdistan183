import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../context/WeddingConfigContext';
import { FloralCornerOrnament } from './GoldOrnament';
import envelopePearlImg from '../assets/images/envelope_fullbleed_pearl_1796588958047.jpg';

interface WelcomeCurtainProps {
  onStartOpening: () => void;
  onOpenComplete: () => void;
}

type CurtainPhase = 'idle' | 'rim' | 'petals' | 'seam' | 'parting';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  isBurst?: boolean;
  life?: number;
}

interface PetalGlowNode {
  id: string;
  x: string;
  y: string;
  size: number;
  delay: number;
}

/**
 * Staggered golden illumination spots + diamond starlights matching the exact
 * embossed floral bouquet positions on the 4 flaps of envelope_fullbleed_pearl.
 */
const TOP_FLAP_GLOWS: PetalGlowNode[] = [
  { id: 't1', x: '50%', y: '31%', size: 68, delay: 0.04 },
  { id: 't2', x: '42%', y: '18%', size: 90, delay: 0.24 },
  { id: 't3', x: '60%', y: '16%', size: 90, delay: 0.44 },
  { id: 't4', x: '50%', y: '10%', size: 104, delay: 0.64 },
  { id: 't5', x: '29%', y: '10%', size: 74, delay: 0.84 },
  { id: 't6', x: '72%', y: '10%', size: 74, delay: 0.96 },
];

const BOTTOM_FLAP_GLOWS: PetalGlowNode[] = [
  { id: 'b1', x: '50%', y: '69%', size: 70, delay: 0.1 },
  { id: 'b2', x: '40%', y: '82%', size: 92, delay: 0.34 },
  { id: 'b3', x: '60%', y: '81%', size: 92, delay: 0.52 },
  { id: 'b4', x: '50%', y: '89%', size: 106, delay: 0.72 },
  { id: 'b5', x: '26%', y: '89%', size: 76, delay: 0.92 },
  { id: 'b6', x: '74%', y: '89%', size: 76, delay: 1.04 },
];

const LEFT_FLAP_GLOWS: PetalGlowNode[] = [
  { id: 'l1', x: '13%', y: '50%', size: 80, delay: 0.2 },
  { id: 'l2', x: '11%', y: '33%', size: 70, delay: 0.58 },
  { id: 'l3', x: '12%', y: '67%', size: 72, delay: 0.82 },
];

const RIGHT_FLAP_GLOWS: PetalGlowNode[] = [
  { id: 'r1', x: '87%', y: '50%', size: 80, delay: 0.26 },
  { id: 'r2', x: '89%', y: '34%', size: 70, delay: 0.62 },
  { id: 'r3', x: '88%', y: '67%', size: 72, delay: 0.86 },
];

const FlapGoldenBlooms: React.FC<{
  nodes: PetalGlowNode[];
  petalPhase: boolean;
  seamPhase: boolean;
}> = ({ nodes, petalPhase, seamPhase }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-screen">
    {nodes.map((node, index) => (
      <React.Fragment key={node.id}>
        <motion.div
          initial={{ opacity: 0, scale: 0.45 }}
          animate={
            seamPhase
              ? { opacity: [0.6, 0.96, 0.78], scale: 1.15 }
              : petalPhase
                ? {
                    opacity: [0, 1, 0.5, 0.9],
                    scale: [0.5, 1.16, 0.98, 1.08],
                  }
                : { opacity: 0, scale: 0.45 }
          }
          transition={{
            duration: 0.9,
            delay: petalPhase && !seamPhase ? node.delay : 0,
            ease: 'easeOut',
          }}
          style={{
            position: 'absolute',
            left: node.x,
            top: node.y,
            width: `${node.size}px`,
            height: `${node.size}px`,
            transform: 'translate(-50%, -50%)',
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(255,250,218,0.98) 0%, rgba(248,204,98,0.7) 42%, rgba(212,175,55,0) 76%)',
            filter: 'blur(3px)',
          }}
        />
        {/* Crisp 4-point diamond star glint on key embossed blossoms */}
        {index % 2 === 0 && (
          <motion.svg
            viewBox="0 0 24 24"
            initial={{ opacity: 0, scale: 0, rotate: -30 }}
            animate={
              petalPhase
                ? {
                    opacity: [0, 1, 0.35],
                    scale: [0.2, 1.15, 0.65],
                    rotate: [0, 45, 70],
                  }
                : { opacity: 0, scale: 0 }
            }
            transition={{
              duration: 1.1,
              delay: petalPhase ? node.delay + 0.12 : 0,
              ease: 'easeOut',
            }}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              width: '18px',
              height: '18px',
              transform: 'translate(-50%, -50%)',
            }}
          >
            <path
              d="M12 0 L14.4 9.6 L24 12 L14.4 14.4 L12 24 L9.6 14.4 L0 12 L9.6 9.6 Z"
              fill="#FFFDF0"
            />
          </motion.svg>
        )}
      </React.Fragment>
    ))}
  </div>
);

const FullBleedEnvelopeSurface: React.FC<{ src: string }> = ({ src }) => (
  <img
    src={src || envelopePearlImg}
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center select-none"
    style={{ filter: 'brightness(1.02) contrast(1.02)' }}
  />
);

export const WelcomeCurtain: React.FC<WelcomeCurtainProps> = ({
  onStartOpening,
  onOpenComplete,
}) => {
  const { config, palette } = useWeddingConfig();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const phaseRef = useRef<CurtainPhase>('idle');
  const [phase, setPhase] = useState<CurtainPhase>('idle');

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  // Ambient floating golden bokeh + celebratory champagne stardust burst on open
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!config.showGoldenSparkles) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particleCount = prefersReducedMotion ? 8 : 30;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -0.15 - Math.random() * 0.25,
      radius: 1.0 + Math.random() * 1.9,
      alpha: 0.2 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    let burstSpawned = false;
    let rafId = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      if (
        !prefersReducedMotion &&
        !burstSpawned &&
        (phaseRef.current === 'seam' || phaseRef.current === 'parting')
      ) {
        burstSpawned = true;
        const cx = width / 2;
        const cy = height / 2;
        for (let i = 0; i < 46; i++) {
          const angle = (Math.PI * 2 * i) / 46 + (Math.random() - 0.5) * 0.35;
          const speed = 1.4 + Math.random() * 3.8;
          particles.push({
            x: cx,
            y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 1.1,
            radius: 1.4 + Math.random() * 2.6,
            alpha: 0.92,
            phase: Math.random() * Math.PI * 2,
            isBurst: true,
            life: 1,
          });
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.isBurst) {
            p.vx *= 0.975;
            p.vy = p.vy * 0.975 + 0.018;
            p.life = (p.life ?? 1) - 0.013;
            if ((p.life ?? 0) <= 0) {
              particles.splice(i, 1);
              continue;
            }
          } else {
            if (p.y < -10) {
              p.y = height + 10;
              p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            if (p.x > width + 10) p.x = -10;
          }
        }

        const shimmer = 0.5 + 0.5 * Math.sin(time * 0.0028 + p.phase);
        const baseAlpha = p.isBurst
          ? p.alpha * (p.life ?? 1)
          : p.alpha * (0.4 + 0.6 * shimmer);

        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 4.4
        );
        grad.addColorStop(0, `rgba(255, 249, 218, ${baseAlpha})`);
        grad.addColorStop(0.45, `rgba(218, 178, 66, ${baseAlpha * 0.58})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 4.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [config.showGoldenSparkles]);

  const handleTriggerOpen = () => {
    if (phase !== 'idle') return;
    onStartOpening();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      setPhase('parting');
      const t = window.setTimeout(() => onOpenComplete(), 350);
      timersRef.current.push(t);
      return;
    }

    // Phase 1: Molten golden specular glint sweeps around the wax seal rim
    setPhase('rim');

    // Phase 2: Sequential embossed flower illumination + diamond glints
    const tPetals = window.setTimeout(() => {
      setPhase('petals');
    }, 520);

    // Phase 3: Warm golden light pours along X-creases + satin inner liner reveals
    const tSeam = window.setTimeout(() => {
      setPhase('seam');
    }, 1780);

    // Phase 4: 3D flaps unfold like couture stationery into the misty swan hero
    const tParting = window.setTimeout(() => {
      setPhase('parting');
    }, 2350);

    const tComplete = window.setTimeout(() => {
      onOpenComplete();
    }, 3650);

    timersRef.current.push(tPetals, tSeam, tParting, tComplete);
  };

  const isRim = phase !== 'idle';
  const isPetals = phase === 'petals' || phase === 'seam' || phase === 'parting';
  const isSeam = phase === 'seam' || phase === 'parting';
  const isParting = phase === 'parting';

  return (
    <motion.section
      key="welcome-curtain"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden select-none flex items-center justify-center"
      aria-label="پەڕەی پێشوازی بانگهێشتنامە"
    >
      {/* Ambient blush-ivory surround on wide desktop screens; fades transparent during parting */}
      <motion.div
        animate={{ opacity: isParting ? 0 : 1 }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 48%, ${palette.heroTop} 0%, ${palette.heroMid} 58%, ${palette.blushGlow} 100%)`,
        }}
        aria-hidden="true"
      />

      {/* Centered 9:16 Luxury 3D VIP Envelope Stage */}
      <div
        className="relative h-full w-full sm:max-w-[540px] overflow-hidden sm:shadow-[0_28px_90px_rgba(92,70,34,0.28)]"
        style={{ perspective: '1600px', transformStyle: 'preserve-3d' }}
      >
        {/* Champagne-Gold Silk Inner Envelope Liner Revealed During Seam & Parting */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: isParting ? 0 : isSeam ? 0.96 : 0,
            scale: isParting ? 1.05 : 1,
          }}
          transition={{ duration: isParting ? 0.72 : 0.45, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, #FFFDF4 0%, #FCECC4 36%, #E8CA82 72%, #D4AF37 100%)',
          }}
          aria-hidden="true"
        >
          {/* Subtle silk diamond lattice inside the liner */}
          <div
            className="absolute inset-4 rounded-2xl border border-[#FFF7DE]/60"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 50%, rgba(255,253,245,0.65) 0%, transparent 65%)',
            }}
          />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <radialGradient id="seamCenterBurst" cx="50%" cy="50%" r="54%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <stop offset="28%" stopColor="#FFE599" stopOpacity="0.95" />
                <stop offset="68%" stopColor="#E6B852" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </radialGradient>
              <filter id="seamBlur">
                <feGaussianBlur stdDeviation="2.6" />
              </filter>
            </defs>
            <rect width="100" height="100" fill="url(#seamCenterBurst)" />
            <g filter="url(#seamBlur)">
              <line x1="0" y1="0" x2="100" y2="100" stroke="#FFF2C2" strokeWidth="4.6" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="#FFF2C2" strokeWidth="4.6" />
            </g>
          </svg>
        </motion.div>

        {/* Left Envelope Flap */}
        <motion.div
          animate={
            isParting
              ? { x: '-26%', rotateY: -36, scale: 1.07, opacity: 0 }
              : isSeam
                ? { x: '-1.6%', rotateY: -4, scale: 1, opacity: 1 }
                : { x: '0%', rotateY: 0, scale: 1, opacity: 1 }
          }
          transition={{
            duration: isParting ? 1.05 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            clipPath: 'polygon(0 0, 50.4% 50%, 0 100%)',
            transformOrigin: 'left center',
          }}
        >
          <FullBleedEnvelopeSurface src={config.envelopeImage} />
          <FlapGoldenBlooms
            nodes={LEFT_FLAP_GLOWS}
            petalPhase={isPetals}
            seamPhase={isSeam}
          />
        </motion.div>

        {/* Right Envelope Flap */}
        <motion.div
          animate={
            isParting
              ? { x: '26%', rotateY: 36, scale: 1.07, opacity: 0 }
              : isSeam
                ? { x: '1.6%', rotateY: 4, scale: 1, opacity: 1 }
                : { x: '0%', rotateY: 0, scale: 1, opacity: 1 }
          }
          transition={{
            duration: isParting ? 1.05 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            clipPath: 'polygon(100% 0, 49.6% 50%, 100% 100%)',
            transformOrigin: 'right center',
          }}
        >
          <FullBleedEnvelopeSurface src={config.envelopeImage} />
          <FlapGoldenBlooms
            nodes={RIGHT_FLAP_GLOWS}
            petalPhase={isPetals}
            seamPhase={isSeam}
          />
        </motion.div>

        {/* Bottom Envelope Flap */}
        <motion.div
          animate={
            isParting
              ? { y: '26%', rotateX: -32, scale: 1.07, opacity: 0 }
              : isSeam
                ? { y: '1.6%', rotateX: -4, scale: 1, opacity: 1 }
                : { y: '0%', rotateX: 0, scale: 1, opacity: 1 }
          }
          transition={{
            duration: isParting ? 1.08 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            clipPath: 'polygon(0 100%, 50% 49.2%, 100% 100%)',
            transformOrigin: 'bottom center',
          }}
        >
          <FullBleedEnvelopeSurface src={config.envelopeImage} />
          <FlapGoldenBlooms
            nodes={BOTTOM_FLAP_GLOWS}
            petalPhase={isPetals}
            seamPhase={isSeam}
          />
        </motion.div>

        {/* Top Envelope Flap */}
        <motion.div
          animate={
            isParting
              ? { y: '-26%', rotateX: 38, scale: 1.07, opacity: 0 }
              : isSeam
                ? { y: '-1.6%', rotateX: 5, scale: 1, opacity: 1 }
                : { y: '0%', rotateX: 0, scale: 1, opacity: 1 }
          }
          transition={{
            duration: isParting ? 1.08 : 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 50% 50.8%)',
            transformOrigin: 'top center',
          }}
        >
          <FullBleedEnvelopeSurface src={config.envelopeImage} />
          <FlapGoldenBlooms
            nodes={TOP_FLAP_GLOWS}
            petalPhase={isPetals}
            seamPhase={isSeam}
          />
        </motion.div>

        {/* Subtle Hairline Golden VIP Frame + Corner Filigree on the Envelope */}
        <motion.div
          animate={{ opacity: isParting ? 0 : 1 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C8A24A]/30"
          aria-hidden="true"
        >
          <FloralCornerOrnament position="top-right" tone="light" />
          <FloralCornerOrnament position="top-left" tone="light" />
          <FloralCornerOrnament position="bottom-right" tone="light" />
          <FloralCornerOrnament position="bottom-left" tone="light" />
        </motion.div>

        {/* Glowing Diagonal X-Crease Light Lines (00:05-00:06) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isParting ? 0 : isSeam ? 1 : 0 }}
          transition={{ duration: 0.42 }}
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            <defs>
              <radialGradient id="creaseGold" cx="50%" cy="50%" r="54%">
                <stop offset="0%" stopColor="#FFFCE6" stopOpacity="1" />
                <stop offset="36%" stopColor="#FFD873" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </radialGradient>
            </defs>
            <line
              x1="0"
              y1="0"
              x2="100"
              y2="100"
              stroke="url(#creaseGold)"
              strokeWidth="1.4"
            />
            <line
              x1="100"
              y1="0"
              x2="0"
              y2="100"
              stroke="url(#creaseGold)"
              strokeWidth="1.4"
            />
          </svg>
        </motion.div>

        {/* Soft Ivory Blending Cushion under Center Seal */}
        <motion.div
          animate={{ opacity: isParting ? 0 : 0.92 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-xl"
          style={{
            background:
              'radial-gradient(circle, rgba(246, 241, 232, 0.96) 0%, rgba(244, 238, 227, 0.72) 55%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Ambient Golden Light Sweep while idle */}
        {phase === 'idle' && (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="animate-light-sweep absolute -inset-y-1/2 w-1/2"
              style={{
                background:
                  'linear-gradient(90deg, transparent 0%, rgba(255, 232, 163, 0.28) 50%, transparent 100%)',
              }}
            />
          </div>
        )}

        {/* Center Golden Wax Seal + VIP "بیکەوە" Button */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6 text-center">
          {/* Delicate VIP Bismillah whisper at the upper crown of the envelope */}
          <motion.p
            dir="rtl"
            lang="ar"
            animate={
              isParting
                ? { opacity: 0, y: -18 }
                : isSeam
                  ? { opacity: 0.35 }
                  : { opacity: 0.88, y: 0 }
            }
            transition={{ duration: 0.45 }}
            className="absolute top-12 sm:top-16 inset-x-0 font-display text-base sm:text-lg font-bold text-[#75541B] drop-shadow-[0_1px_0_rgba(255,255,255,0.9)]"
          >
            {config.bismillah}
          </motion.p>

          {/* Wax Seal: elevates gently then floats up & dissolves like golden stardust */}
          <motion.div
            animate={
              isParting
                ? {
                    y: [0, -90, -132],
                    scale: [1.05, 1.14, 1.22],
                    opacity: [0.95, 0.45, 0],
                  }
                : isSeam
                  ? { y: -4, scale: 1.07, opacity: 1 }
                  : isRim
                    ? { y: 0, scale: [1, 0.96, 1.04], opacity: 1 }
                    : { y: 0, scale: 1, opacity: 1 }
            }
            transition={
              isParting
                ? { duration: 1.22, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }
                : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
            }
            className="relative flex flex-col items-center"
          >
            {/* Radiant Backlit Halo behind Golden Wax Seal */}
            <motion.div
              animate={
                isParting
                  ? { scale: 3.1, opacity: 0 }
                  : isSeam
                    ? { scale: 2.7, opacity: 1 }
                    : isRim
                      ? { scale: 1.45, opacity: 0.9 }
                      : { scale: [1, 1.1, 1], opacity: [0.24, 0.5, 0.24] }
              }
              transition={
                isRim
                  ? { duration: 0.55 }
                  : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255, 236, 162, 0.98) 0%, rgba(212, 175, 55, 0.52) 55%, transparent 78%)',
              }}
            />

            {/* Orbiting Diamond Star Sparkle on Idle & Rim */}
            {!isParting && (
              <span
                className="animate-sparkle-twinkle pointer-events-none -top-1 right-1 absolute text-[#FFF6C8] text-sm drop-shadow-[0_0_8px_rgba(212,175,55,0.95)]"
                aria-hidden="true"
              >
                ✦
              </span>
            )}

            <button
              type="button"
              onClick={handleTriggerOpen}
              aria-label={`${config.openButtonShortKu} - ${config.openButtonKu}`}
              className="relative group w-28 h-28 sm:w-34 sm:h-34 rounded-full cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D4AF37]/60"
            >
              <svg
                viewBox="0 0 140 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full drop-shadow-[0_14px_28px_rgba(88,68,36,0.32)]"
              >
                <defs>
                  <radialGradient id="waxOuter" cx="34%" cy="28%" r="72%">
                    <stop offset="0%" stopColor="#FFFDF5" />
                    <stop offset="40%" stopColor="#F7E8C3" />
                    <stop offset="78%" stopColor="#DFBF78" />
                    <stop offset="100%" stopColor="#B8903D" />
                  </radialGradient>
                  <radialGradient id="waxInner" cx="44%" cy="40%" r="62%">
                    <stop offset="0%" stopColor="#EBD296" />
                    <stop offset="68%" stopColor="#FBF3DF" />
                    <stop offset="100%" stopColor="#D7B46A" />
                  </radialGradient>
                  <linearGradient id="rimGlintGrad" x1="0" y1="0" x2="140" y2="140">
                    <stop offset="0%" stopColor="#FFFDF2" stopOpacity="1" />
                    <stop offset="45%" stopColor="#FFD76A" stopOpacity="0.98" />
                    <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Sculpted Organic Golden Wax Perimeter */}
                <path
                  d="M70 6 C88 5 102 12 115 24 C128 36 135 53 134 71 C133 90 126 106 113 118 C100 130 85 135 68 134 C50 133 34 127 22 114 C10 101 5 86 6 68 C7 49 14 33 27 21 C40 9 53 7 70 6 Z"
                  fill="url(#waxOuter)"
                  stroke="#FFF7DE"
                  strokeWidth="1.6"
                />
                {/* Raised Inner Lip Shadow */}
                <circle
                  cx="70"
                  cy="70"
                  r="49"
                  stroke="#9B7424"
                  strokeOpacity="0.45"
                  strokeWidth="2.4"
                />
                {/* Recessed Wax Face */}
                <circle
                  cx="70"
                  cy="70"
                  r="46.5"
                  fill="url(#waxInner)"
                  stroke="#C9A34E"
                  strokeWidth="1.8"
                />
                {/* Fine Gold Hairline Filigree Ring */}
                <circle
                  cx="70"
                  cy="70"
                  r="42.5"
                  stroke="#8C651C"
                  strokeOpacity="0.42"
                  strokeWidth="0.9"
                />

                {/* Rotating Golden Specular Rim Glint */}
                {isRim && !isParting && (
                  <motion.circle
                    cx="70"
                    cy="70"
                    r="58"
                    stroke="url(#rimGlintGrad)"
                    strokeWidth="5.2"
                    strokeLinecap="round"
                    strokeDasharray="106 260"
                    initial={{ rotate: -40, opacity: 0 }}
                    animate={{ rotate: 340, opacity: [0, 1, 0.95, 0.35] }}
                    transition={{ duration: 0.95, ease: 'easeInOut' }}
                    style={{ transformOrigin: '70px 70px' }}
                  />
                )}
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
                <span
                  dir="ltr"
                  className="font-editorial text-2xl sm:text-3xl font-bold text-[#5E4112] tracking-tight leading-none drop-shadow-[0_1px_0_rgba(255,255,255,0.75)]"
                >
                  {config.monogramText}
                </span>
                <span className="font-display text-[11px] font-semibold text-[#75541B] mt-0.5 truncate max-w-[82px]">
                  {config.groom} &amp; {config.bride}
                </span>
              </div>
            </button>
          </motion.div>

          {/* Frosted Embossed VIP "بیکەوە" Button */}
          <motion.div
            animate={
              isParting
                ? { opacity: 0, y: 16, scale: 0.95 }
                : phase !== 'idle'
                  ? { opacity: 0.9, y: 0, scale: 0.98 }
                  : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.34, ease: 'easeOut' }}
            className="flex flex-col items-center mt-5"
          >
            <motion.button
              type="button"
              onClick={handleTriggerOpen}
              disabled={phase !== 'idle'}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="embossed-button min-h-[46px] min-w-[148px] px-9 py-2.5 rounded-xl text-[#4A381C] font-display font-bold text-base sm:text-lg cursor-pointer transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88A36]"
            >
              {phase === 'idle'
                ? config.openButtonShortKu
                : config.openingStatusTextKu}
            </motion.button>

            <p className="mt-3 font-display text-xs sm:text-sm font-medium text-[#7A6240]/95 drop-shadow-[0_1px_0_rgba(255,255,255,0.95)]">
              {config.welcomeTitleKu}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Golden Dust + Celebratory Sparkle Burst Overlay */}
      <motion.canvas
        ref={canvasRef}
        animate={{ opacity: isParting ? 0.85 : 1 }}
        transition={{ duration: 0.45 }}
        className="pointer-events-none fixed inset-0 w-full h-full z-20"
        aria-hidden="true"
      />
    </motion.section>
  );
};
