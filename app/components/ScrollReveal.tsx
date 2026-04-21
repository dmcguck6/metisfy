"use client";

import { useEffect } from "react";

// Observes all elements with class "reveal" and adds "revealed" when they enter the viewport.
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    function observe() {
      document.querySelectorAll(".reveal").forEach((el) => {
        if (!el.classList.contains("revealed")) observer.observe(el);
      });
    }

    // Initial pass
    observe();

    // Re-run on navigation (Next.js soft nav updates the DOM)
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => { observer.disconnect(); mo.disconnect(); };
  }, []);

  return null;
}
