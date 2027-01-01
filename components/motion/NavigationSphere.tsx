"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

/** A CSS 3D navigation instrument. Geometry remains visible without JavaScript. */
export default function NavigationSphere() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(pointerX, { stiffness: 45, damping: 20 });
  const rotateY = useSpring(pointerY, { stiffness: 45, damping: 20 });

  useEffect(() => {
    const element = scene.current;
    if (!element || !window.IntersectionObserver) return;
    let visible = true;
    const update = () => {
      element.dataset.active = String(visible && !document.hidden);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || paused || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(-((event.clientY - bounds.top) / bounds.height - 0.5) * 22);
    pointerY.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 28);
  }

  function reset() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      ref={scene}
      className={`navsphere${paused ? " navsphere-paused" : ""}`}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <div className="navsphere-coordinates" aria-hidden="true">
        <span>INTERNAL REFERENCE SYSTEM</span>
        <span>FL370 / INWARD</span>
      </div>
      <div className="navsphere-space" aria-hidden="true">
        <div className="navsphere-halo" />
        <div className="navsphere-grid" />
        <motion.div
          className="navsphere-perspective"
          style={{ rotateX, rotateY }}
        >
          <div className="navsphere-instrument">
            <div className="navsphere-orbit navsphere-orbit-one">
              <i />
            </div>
            <div className="navsphere-orbit navsphere-orbit-two">
              <i />
            </div>
            <div className="navsphere-orbit navsphere-orbit-three" />
            <div className="navsphere-axis">
              {Array.from({ length: 12 }, (_, index) => (
                <div
                  key={index}
                  className="navsphere-meridian"
                  style={{ transform: `rotateY(${index * 15}deg)` }}
                />
              ))}
              {[-60, -30, 0, 30, 60].map((latitude) => {
                const radians = (latitude * Math.PI) / 180;
                return (
                  <div
                    key={latitude}
                    className="navsphere-latitude"
                    style={{
                      transform: `rotateX(90deg) translateZ(${Math.sin(radians) * 130}px) scale(${Math.cos(radians)})`,
                    }}
                  />
                );
              })}
              <div className="navsphere-core" />
            </div>
            <span className="navsphere-axis-label">N</span>
          </div>
        </motion.div>
        <div className="navsphere-crosshair">
          <span /> <span />
        </div>
      </div>
      <div className="navsphere-telemetry" aria-hidden="true">
        <span>
          <i /> SIGNAL WITHIN
        </span>
        <span>OBSERVE · INTEGRATE · REMEMBER</span>
      </div>
      <button
        type="button"
        className="motion-control"
        aria-pressed={paused}
        onClick={() => {
          reset();
          setPaused(!paused);
        }}
      >
        {paused ? "RESUME MOTION" : "PAUSE MOTION"}
      </button>
    </div>
  );
}
