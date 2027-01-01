"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

/** A CSS 3D navigation instrument. Geometry remains visible without JavaScript. */
export default function NavigationSphere() {
  const reduced = useRef(true);
  const [paused, setPaused] = useState(false);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scene.current;
    if (!element || !window.IntersectionObserver) return;
    let visible = false;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reduced.current = preference.matches;
      element.dataset.ready = String(!preference.matches);
      element.dataset.active = String(
        visible && !document.hidden && !preference.matches,
      );
      if (preference.matches) {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    update();
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced.current || paused || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--tilt-x",
      `${-((event.clientY - bounds.top) / bounds.height - 0.5) * 16}deg`,
    );
    event.currentTarget.style.setProperty(
      "--tilt-y",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 20}deg`,
    );
  }

  function reset() {
    scene.current?.style.setProperty("--tilt-x", "0deg");
    scene.current?.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div
      ref={scene}
      className={`navsphere${paused ? " navsphere-paused" : ""}`}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      <div className="navsphere-space" aria-hidden="true">
        <div className="navsphere-halo" />
        <div className="navsphere-grid" />
        <div className="navsphere-perspective">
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
        </div>
        <div className="navsphere-crosshair">
          <span /> <span />
        </div>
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
        {paused ? "Resume motion" : "Pause motion"}
      </button>
    </div>
  );
}
