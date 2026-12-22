import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import type { RefObject } from "react";
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);
export function useEntrance(scope: RefObject<HTMLDivElement | null>) {
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const select = gsap.utils.selector(scope);
        const tl = gsap.timeline({
          defaults: { duration: 0.78, ease: "power3.out" },
        });
        tl.from("header", {
          y: -20,
          opacity: 0,
          clearProps: "transform,opacity",
        })
          .from("h1 span span", { yPercent: 105, stagger: 0.09 }, 0.05)
          .from(".intro p", { y: 16, opacity: 0 }, 0.24)
          .from(".actions .btn", { y: 16, opacity: 0, stagger: 0.09 }, 0.33)
          .from(".frame", { scale: 0.94, y: 25, opacity: 0 }, 0.38)
          .from(".float", { y: 20, opacity: 0, stagger: 0.13 }, 0.72)
          .from(
            ".spark polyline,.tone3 path[stroke],.trend,.pulse path",
            { drawSVG: "0%", duration: 1.25 },
            0.55,
          );
        tl.from(
          ".tone1 rect",
          { scaleY: 0, transformOrigin: "center bottom", stagger: 0.05 },
          0.65,
        )
          .from(".tone2 rect", { opacity: 0, stagger: 0.045 }, 0.7)
          .from(".tone3 path[fill^=url]", { opacity: 0 }, 0.8);
        select(".pulse").forEach(animatePulse);
        select(".number").forEach((el: HTMLElement) => {
          const value = Number(el.textContent?.replaceAll(".", ""));
          const count = { n: 0 };
          tl.to(
            count,
            {
              n: value,
              duration: 1,
              onUpdate() {
                el.textContent = Math.round(count.n).toLocaleString("id-ID");
              },
            },
            0.42,
          );
        });
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.5,
            },
          })
          .to("figure", { scale: 1.035, ease: "none" }, 0)
          .to(".intro", { y: -32, opacity: 0.45 }, 0)
          .to(".new", { yPercent: -22 }, 0)
          .to(".available", { yPercent: 20 }, 0);
      });
      return () => media.revert();
    },
    { scope },
  );
}

export function animatePreview(
  root: HTMLElement,
  tl: gsap.core.Timeline,
  start = 0,
) {
  function reveal(selector: string, options: gsap.TweenVars, offset = 0) {
    const items = root.querySelectorAll(selector);
    if (items.length)
      tl.from(
        items,
        { duration: 0.48, stagger: 0.075, ease: "power2.out", ...options },
        start + offset,
      );
  }
  reveal(".field,.patient-row,.calendar>span,.slots span,.confirmation", {
    opacity: 0,
    y: 8,
  });
  reveal(
    ".calendar>span:first-child",
    { backgroundColor: "#fff", color: "#475569" },
    0.4,
  );
  reveal(".patient-row:nth-child(2)", { backgroundColor: "#fff" }, 0.6);
  reveal(".completion span", {
    scaleX: 0,
    transformOrigin: "left",
    duration: 0.9,
  });
  reveal(".report rect", { scaleY: 0, transformOrigin: "center bottom" });
  reveal(".report path", { drawSVG: "0%", duration: 1 }, 0.2);
  reveal(".queue strong,.signal", { scale: 0.85, opacity: 0 });
  root
    .querySelectorAll<HTMLElement>("[data-start],[data-before],[data-type]")
    .forEach((el) => {
      const end = el.textContent ?? "";
      const { start: from, before, type } = el.dataset;
      const state = { progress: 0 };
      tl.to(
        state,
        {
          progress: 1,
          duration: 0.88,
          ease: "power2.out",
          onUpdate() {
            const t = state.progress;
            if (from !== undefined)
              el.textContent = Math.round(
                +from + (Number(end.replaceAll(".", "")) - Number(from)) * t,
              ).toLocaleString("id-ID");
            else if (type !== undefined)
              el.textContent = end.slice(0, Math.ceil(end.length * t));
            else el.textContent = t < 0.95 ? (before ?? "") : end;
          },
          onInterrupt() {
            el.textContent = end;
          },
        },
        start,
      );
    });
}

export function animateNumbers(
  root: HTMLElement,
  tl: gsap.core.Timeline,
  start: number,
  duration: number,
) {
  root.querySelectorAll<HTMLElement>("[data-value]").forEach((el) => {
    const value = Number(el.dataset.value);
    const state = {
      amount: duration < 1 ? Number(el.dataset.previous ?? 0) : 0,
    };
    const render = () => {
      el.textContent = Math.round(state.amount).toLocaleString("id-ID");
    };
    tl.to(
      state,
      {
        amount: value,
        duration,
        ease: "power2.out",
        onUpdate: render,
        onInterrupt: () => {
          el.textContent = value.toLocaleString("id-ID");
        },
      },
      start,
    );
  });
}
export function animatePulse(svg: Element) {
  const path = svg.querySelector("path")!;
  gsap.to(svg.querySelector("circle"), {
    motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
    duration: 5,
    ease: "none",
    repeat: -1,
    repeatDelay: 1.5,
    delay: 1,
    scrollTrigger: {
      trigger: svg,
      toggleActions: "play pause resume pause",
    },
  });
}
