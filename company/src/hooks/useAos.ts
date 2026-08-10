"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const useAos = (options = {}) => {
  useEffect(() => {
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!prefersReducedMotion) {
      AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        offset: 80,
        delay: 50,
        ...options,
      });
    }

    return () => {
      AOS.refresh();
    };
  }, [options]);
};
