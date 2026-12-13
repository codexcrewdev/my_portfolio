
"use client";

import { useEffect, useRef } from "react";
import "./CustomCursor.css";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    let mouseX = -100;
    let mouseY = -100;
    let animationFrame = 0;

    const updateTheme = () => {
      const element = document.elementFromPoint(mouseX, mouseY);

      const darkSection = element?.closest(
        ".section-dark, .site-footer"
      );

      cursor.classList.toggle(
        "cursor-on-dark",
        Boolean(darkSection)
      );
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;

      cursor.classList.add("cursor-active");

      updateTheme();
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(updateTheme);
    };

    const handleMouseLeave = () => {
      cursor.classList.remove("cursor-active");
    };

    const handleMouseEnter = () => {
      cursor.classList.add("cursor-active");
      updateTheme();
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
    });

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeave
    );

    document.documentElement.addEventListener(
      "mouseenter",
      handleMouseEnter
    );

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);

      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );

      document.documentElement.removeEventListener(
        "mouseenter",
        handleMouseEnter
      );

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="split-cursor"
      aria-hidden="true"
    >
      <span className="cursor-pointer" />

      <span className="cursor-orbit">
        <span />
        <span />
      </span>
    </div>
  );
}
