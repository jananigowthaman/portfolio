import { useEffect, useRef, useState } from 'react';
import { PLAYGROUND_BOXES } from '../data/portfolio';
import TechIcon from './TechIcon';

export default function PhysicsPlayground() {
  const stageRef = useRef(null);
  const boxRefs = useRef([]);
  const bodiesRef = useRef([]);
  const dragRef = useRef({ index: -1, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0, vx: 0, vy: 0 });
  const zeroGRef = useRef(false);

  const [zeroG, setZeroG] = useState(false);
  const [blastedCount, setBlastedCount] = useState(0);
  const [goneMap, setGoneMap] = useState({});

  useEffect(() => {
    zeroGRef.current = zeroG;
  }, [zeroG]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const getSize = () => (window.innerWidth < 640 ? 60 : window.innerWidth < 1024 ? 72 : 82);
    const rect = stage.getBoundingClientRect();
    const initialSize = getSize();

    bodiesRef.current = PLAYGROUND_BOXES.map((_, i) => ({
      x: 20 + ((i * 88) % Math.max(rect.width - initialSize - 40, 100)),
      y: 16 + Math.floor(i / 4) * 68,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 2,
      r: (Math.random() - 0.5) * 16,
      vr: (Math.random() - 0.5) * 1.2,
      size: initialSize,
      gone: false,
    }));

    const onResize = () => {
      const nextSize = getSize();
      bodiesRef.current.forEach((b) => {
        b.size = nextSize;
      });
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const step = () => {
      const bounds = stage.getBoundingClientRect();
      const w = bounds.width;
      const h = bounds.height;
      const bodies = bodiesRef.current;
      const drag = dragRef.current;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        if (b.gone) continue;

        if (drag.index !== i) {
          b.vy += zeroGRef.current ? 0 : 0.42;
          b.vx *= zeroGRef.current ? 0.996 : 0.992;
          b.vy *= zeroGRef.current ? 0.996 : 0.992;
          b.x += b.vx;
          b.y += b.vy;
          b.r += b.vr;
          b.vr *= 0.985;

          if (b.x < 0) {
            b.x = 0;
            b.vx = Math.abs(b.vx) * 0.78;
            b.vr += b.vy * 0.12;
          } else if (b.x + b.size > w) {
            b.x = w - b.size;
            b.vx = -Math.abs(b.vx) * 0.78;
            b.vr -= b.vy * 0.12;
          }

          if (b.y < 0) {
            b.y = 0;
            b.vy = Math.abs(b.vy) * 0.78;
          } else if (b.y + b.size > h) {
            b.y = h - b.size;
            b.vy = -Math.abs(b.vy) * 0.65;
            b.vx *= 0.94;
            b.vr = b.vx * 0.4;
          }
        }

        const el = boxRefs.current[i];
        if (el) {
          el.style.setProperty('--d', `${b.size}px`);
          el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.r}deg)`;
        }
      }

      for (let i = 0; i < bodies.length; i++) {
        if (bodies[i].gone) continue;
        for (let j = i + 1; j < bodies.length; j++) {
          if (bodies[j].gone) continue;
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 1;
          const minDist = a.size * 0.88;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;
            if (drag.index !== i) {
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              a.vx -= nx * 0.6;
              a.vy -= ny * 0.6;
            }
            if (drag.index !== j) {
              b.x += nx * overlap;
              b.y += ny * overlap;
              b.vx += nx * 0.6;
              b.vy += ny * 0.6;
            }
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const handlePointerDown = (index, e) => {
    e.stopPropagation();
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const b = bodiesRef.current[index];
    if (!b || b.gone) return;

    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current = {
      index,
      offsetX: px - b.x,
      offsetY: py - b.y,
      lastX: px,
      lastY: py,
      vx: 0,
      vy: 0,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (drag.index < 0 || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const b = bodiesRef.current[drag.index];
    if (!b) return;

    drag.vx = px - drag.lastX;
    drag.vy = py - drag.lastY;
    drag.lastX = px;
    drag.lastY = py;

    b.x = Math.max(0, Math.min(rect.width - b.size, px - drag.offsetX));
    b.y = Math.max(0, Math.min(rect.height - b.size, py - drag.offsetY));
    b.vx = drag.vx * 0.85;
    b.vy = drag.vy * 0.85;
  };

  const handlePointerUp = () => {
    dragRef.current.index = -1;
  };

  const blastBox = (index) => {
    const b = bodiesRef.current[index];
    if (!b || b.gone) return;
    b.gone = true;
    setGoneMap((prev) => ({ ...prev, [index]: true }));
    setBlastedCount((c) => c + 1);

    setTimeout(() => {
      if (!stageRef.current) return;
      const w = stageRef.current.clientWidth;
      b.x = Math.random() * Math.max(w - b.size, 80);
      b.y = 12;
      b.vx = (Math.random() - 0.5) * 8;
      b.vy = 2;
      b.gone = false;
      setGoneMap((prev) => ({ ...prev, [index]: false }));
    }, 950);
  };

  const handleShake = () => {
    bodiesRef.current.forEach((b) => {
      b.vx += (Math.random() - 0.5) * 22;
      b.vy -= 10 + Math.random() * 10;
      b.vr += (Math.random() - 0.5) * 10;
    });
  };

  const handleBlastAll = () => {
    bodiesRef.current.forEach((_, idx) => {
      setTimeout(() => blastBox(idx), idx * 35);
    });
  };

  const handleFloorShockwave = (e) => {
    if (e.target !== stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    bodiesRef.current.forEach((b) => {
      const dx = b.x + b.size / 2 - clickX;
      const dy = b.y + b.size / 2 - clickY;
      const dist = Math.max(Math.hypot(dx, dy), 40);
      const force = Math.min(26, 2200 / dist);
      b.vx += (dx / dist) * force;
      b.vy += (dy / dist) * force - 8;
    });
  };

  return (
    <section id="play" className="scroll-mt-24 bg-paper pt-20 md:pt-28">
      <div className="editorial-container pb-8">
        <span className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-accent">
          Interactive Playground
        </span>
        <h2 className="mt-3 font-display text-[clamp(2.2rem,5.5vw,4.5rem)] font-medium leading-[0.96] tracking-[0.02em] text-ink">
          Tools I build with,
          <br />
          loose on the page.
        </h2>
        <p className="mt-4 max-w-xl text-sm text-muted">
          Throw them about, knock them over, or double-tap to blast them — they always bounce
          back.
        </p>

        <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Drag &amp; throw
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Double-click to blast
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Click stage for shockwave
            </li>
          </ul>

          <div className="flex flex-wrap gap-2.5">
            <button type="button" onClick={handleShake} data-cursor-hover="true" className="pg-btn">
              Shake
            </button>
            <button
              type="button"
              onClick={() => setZeroG((z) => !z)}
              aria-pressed={zeroG}
              data-cursor-hover="true"
              className="pg-btn"
            >
              Zero-G
            </button>
            <button
              type="button"
              onClick={handleBlastAll}
              data-cursor-hover="true"
              className="pg-btn pg-btn--solid"
            >
              Blast all
            </button>
          </div>
        </div>
      </div>

      <div className="relative mt-2">
        <div
          ref={stageRef}
          onClick={handleFloorShockwave}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="pg-stage bg-ink/[0.02]"
          role="group"
          aria-label="Interactive physics playground of tech stack boxes"
        >
          {PLAYGROUND_BOXES.map((box, idx) => (
            <button
              key={box.id}
              ref={(el) => {
                boxRefs.current[idx] = el;
              }}
              type="button"
              onPointerDown={(e) => handlePointerDown(idx, e)}
              onDoubleClick={() => blastBox(idx)}
              className={`pg-box ${box.dark ? 'is-dark' : 'is-light'} ${
                goneMap[idx] ? 'opacity-0 pointer-events-none scale-50 transition-all duration-200' : ''
              }`}
              title={`${box.label} — drag or double-click`}
            >
              <span className="pg-box__face">
                <TechIcon name={box.label} size={22} colored={!box.dark} />
                <span className="text-[0.55rem] font-bold uppercase tracking-[0.1em] opacity-85">
                  {box.label}
                </span>
              </span>
            </button>
          ))}
        </div>

        <p className="pointer-events-none absolute right-[6%] top-4 z-10 flex items-baseline gap-2">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-muted">
            Blasted
          </span>
          <span className="font-display text-3xl font-bold text-ink tabular-nums">
            {blastedCount}
          </span>
        </p>
      </div>
    </section>
  );
}
