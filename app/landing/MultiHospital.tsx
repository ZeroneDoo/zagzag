import { useRef, useState } from "react";
import {
  Building2,
  Hospital,
  Building,
  Network,
  Settings2,
  Database,
} from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { BrandLogo } from "../ui/BrandLogo";
import { facilities, number } from "./analytics-data";
import { AnalyticsShowcase } from "./AnalyticsShowcase";
import { animateNumbers } from "./motion";
import "./management.css";

const capabilities = [
  ["Pengelolaan Terpusat", "Pantau seluruh rumah sakit dari satu tempat."],
  ["Konfigurasi Mandiri", "Atur pengguna dan poli tiap rumah sakit."],
  [
    "Pemisahan Data",
    "Dalam simulasi, tiap rumah sakit mengelola data secara terpisah.",
  ],
];
function Links({
  unit,
  vertical = false,
}: {
  unit: number;
  vertical?: boolean;
}) {
  const paths = vertical
    ? [
        "M32 160H10V46Q10 42 15 42H68",
        "M32 160H68",
        "M32 160H10V274Q10 278 15 278H68",
      ]
    : [
        "M450 0V18Q450 40 422 40H169Q145 40 145 65V100",
        "M450 0V100",
        "M450 0V18Q450 40 478 40H731Q755 40 755 65V100",
      ];
  return (
    <svg
      aria-hidden
      className={vertical ? "vertical-lines" : "wide-lines"}
      preserveAspectRatio="none"
      viewBox={vertical ? "0 0 68 320" : "0 0 900 100"}
    >
      {paths.map((d, i) => (
        <g key={i} className={unit === i ? "linked" : ""}>
          <path d={d} fill="none" stroke="currentColor" strokeWidth={2} />
          <circle r={vertical ? 3 : 4} fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}
export function MultiHospital() {
  const [{ unit, previous }, changeUnit] = useState({ unit: 0, previous: 0 });
  function setUnit(next: number) {
    changeUnit((current) =>
      current.unit === next ? current : { unit: next, previous: current.unit },
    );
  }
  const ref = useRef<HTMLElement>(null);
  const facility = facilities[unit];
  const entered = useRef(false);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
          defaults: { ease: "power3.out" },
        });
        tl.from("h2 span", { yPercent: 110, duration: 0.8 })
          .from(".hub", { scale: 0.75, opacity: 0, duration: 0.6 }, 0.25)
          .from(".network path", { drawSVG: "0%", duration: 0.85 }, 0.5)
          .from(
            ".facility",
            {
              opacity: 0,
              y: 15,
              stagger: 0.1,
              clearProps: "opacity,transform",
            },
            0.8,
          );
        ref.current!.querySelectorAll(".network g").forEach((group) => {
          const path = group.querySelector("path")!;
          tl.fromTo(
            group.querySelector("circle"),
            { opacity: 0 },
            {
              opacity: 1,
              motionPath: { path },
              duration: 1.45,
              ease: "power1.inOut",
            },
            1,
          ).to(
            group.querySelector("circle"),
            { opacity: 0, duration: 0.25 },
            2.45,
          );
        });
      });
      return () => media.revert();
    },
    { scope: ref },
  );
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current!.querySelector<HTMLElement>(".facility-info")!;
        const first = !entered.current;
        const tl = gsap.timeline({
          scrollTrigger: first
            ? { trigger: el, start: "top 95%", once: true }
            : undefined,
          onStart: () => {
            entered.current = true;
          },
        });
        tl.from(".facility-info .current-name", {
          opacity: 0,
          y: 4,
          duration: 0.42,
        });
        if (!first && previous !== unit)
          tl.fromTo(
            ".previous-name",
            { autoAlpha: 1 },
            { autoAlpha: 0, duration: 0.26 },
            0,
          );
        animateNumbers(el, tl, 0, first ? 1 : 0.46);
      });
      return () => media.revert();
    },
    { scope: ref, dependencies: [unit, previous], revertOnUpdate: true },
  );
  return (
    <>
      <section className="management" id="multi-rumah-sakit" ref={ref}>
        <div className="lp-section">
          <div className="section-heading">
            <h2>
              <span>
                Banyak rumah sakit.
                <br /> Satu platform pengelolaan.
              </span>
            </h2>
            <p>Kelola beberapa rumah sakit melalui satu platform.</p>
          </div>
          <div className="network">
            <div className="hub">
              <BrandLogo variant="icon" height={36} />
            </div>
            <Links unit={unit} />
            <Links unit={unit} vertical />
            <div
              className="facility-list"
              role="group"
              aria-label="Pilih rumah sakit"
            >
              {[Hospital, Building2, Building].map((Icon, i) => (
                <button
                  className="facility"
                  key={i}
                  aria-pressed={i === unit}
                  onClick={() => setUnit(i)}
                >
                  <Icon />
                  <span>
                    {facilities[i].name}
                    <small>
                      {facilities[i].location} · <span>Aktif</span>
                    </small>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="facility-info" key={unit} aria-live="polite">
            <h3>
              <span className="previous-name" aria-hidden>
                {facilities[previous].name}
              </span>
              <span className="current-name">{facility.name}</span>
              <small>Data simulasi</small>
            </h3>
            {[
              facility.stats[0],
              facility.doctors,
              facility.departments,
              facility.week[6],
            ].map((value, i) => (
              <div key={i}>
                <strong
                  data-value={value}
                  data-previous={
                    [
                      facilities[previous].stats[0],
                      facilities[previous].doctors,
                      facilities[previous].departments,
                      facilities[previous].week[6],
                    ][i]
                  }
                >
                  {number(value)}
                </strong>
                <small>
                  {["Pasien", "Dokter", "Poli", "Kunjungan hari ini"][i]}
                </small>
              </div>
            ))}
          </div>
          <div className="capabilities">
            {[Network, Settings2, Database].map((Icon, i) => (
              <div key={i}>
                <Icon />
                <h3>{capabilities[i][0]}</h3>
                <p>{capabilities[i][1]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <AnalyticsShowcase unit={unit} select={setUnit} />
    </>
  );
}
