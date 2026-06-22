"use client";

import { useEffect, useRef, useState } from "react";

const TRAIL_LENGTH = 15;

export default function CustomCursor() {
  // Array of refs for the trail particles
  const trailRefs = useRef<(HTMLDivElement | null)[]>(Array(TRAIL_LENGTH).fill(null));
  const requestRef = useRef<number>(0);
  
  const mousePos = useRef({ x: -100, y: -100 });
  const trailPos = useRef<{ x: number; y: number }[]>(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: -100, y: -100 }))
  );

  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsTouchDevice(false);
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", onMouseMove);

    const render = () => {
      let targetX = mousePos.current.x;
      let targetY = mousePos.current.y;

      trailPos.current.forEach((pt, i) => {
        // The first particle follows the mouse quickly, the rest follow the previous particle
        // We use a spring-like interpolation
        const ease = 0.35;
        pt.x += (targetX - pt.x) * ease;
        pt.y += (targetY - pt.y) * ease;

        targetX = pt.x;
        targetY = pt.y;

        const el = trailRefs.current[i];
        if (el) {
          // Normal trailing comet effect
          const scale = 1 - i / TRAIL_LENGTH;
          // Tumble effect (rotate based on position)
          const rotation = (pt.x + pt.y) * 2;
          el.style.transform = `translate3d(${pt.x - 6}px, ${pt.y - 6}px, 0) scale(${scale * 1.5}) rotate(${rotation}deg)`;
          el.style.backgroundColor = "var(--primary)";
          el.style.mixBlendMode = "normal";
          el.style.borderRadius = "4px"; // rounded diamonds
        }
      });

      requestRef.current = requestAnimationFrame(render);
    };

    requestRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(requestRef.current);
    };
  }, []);

  if (isTouchDevice) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `* { cursor: none !important; }` }} />
      
      {/* 15 Trail Particles */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="fixed top-0 left-0 w-[12px] h-[12px] pointer-events-none z-[99999]"
          style={{
            background: "var(--primary)",
            willChange: "transform, background-color, border-radius",
            boxShadow: i === 0 ? "0 0 10px var(--primary)" : "none", // Only the head glows
          }}
        />
      ))}
    </>
  );
}
