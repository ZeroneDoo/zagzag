"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import "./ScrollToTop.css";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let shown = false;
    function update() {
      const next = window.scrollY > 300;
      if (next !== shown) {
        shown = next;
        setVisible(next);
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      className="scroll-to-top"
      aria-label="Kembali ke atas"
      aria-hidden={!visible}
      disabled={!visible}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
        })
      }
    >
      <ArrowUp aria-hidden size={22} />
    </button>
  );
}
