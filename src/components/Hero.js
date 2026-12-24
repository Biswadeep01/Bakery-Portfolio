"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = () => ref.current?.style.setProperty("--y", `${window.scrollY}px`);
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, []);

  return (
    <header className="phero" id="home" ref={ref}>
      <img className="p-back" src="/assets/og-banner.webp" alt="" />
      <h1>Baked in layers, made in Burdwan</h1>
    </header>
  );
}