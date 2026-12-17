"use client";

import { useEffect, useRef, useState } from "react";

export type RevealVariant = "box3d" | "sheet3d" | "wipe" | "pixel";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  variant?: RevealVariant;
}

export function RevealOnScroll({
  children,
  className = "",
  delayMs = 0,
  variant = "box3d",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let revealed = false;
    const isInViewport = () => {
      const rect = node.getBoundingClientRect();
      return rect.top < window.innerHeight * 0.98 && rect.bottom > 0;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealed = true;
            setVisible(true);
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
          }
        }
      },
      { rootMargin: "0px 0px -12px 0px", threshold: 0.01 }
    );

    const onScroll = () => {
      if (!revealed && isInViewport()) {
        revealed = true;
        setVisible(true);
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    const rafId = window.requestAnimationFrame(() => {
      if (isInViewport()) {
        revealed = true;
        setVisible(true);
        return;
      }
      observer.observe(node);
      window.addEventListener("scroll", onScroll, { passive: true });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      <div
        data-visible={visible ? "true" : "false"}
        data-variant={variant}
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
        className={`reveal-base h-full ${visible ? "reveal-visible" : ""}`}
      >
        {children}
      </div>
    </div>
  );
}
