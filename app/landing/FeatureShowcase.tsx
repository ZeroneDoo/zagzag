import "./sections.css";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { Mini } from "./FeaturePreviews";
import { modules } from "./data";
import { animatePreview } from "./motion";

const cards = [
  {
    n: 1,
    title: "Manajemen Pasien",
    copy: "Cari dan kelola data pasien.",
  },
  {
    n: 3,
    title: "Jadwal Dokter",
    copy: "Atur jadwal dan ketersediaan dokter.",
  },
  {
    n: 6,
    title: "Antrean Digital",
    copy: "Pantau antrean pasien secara langsung.",
  },
  {
    n: 9,
    title: "Rekam Medis Elektronik",
    copy: "Catat hasil pemeriksaan dan riwayat pasien.",
  },
  {
    n: 10,
    title: "Billing dan Pembayaran",
    copy: "Kelola tagihan dan pembayaran pasien.",
  },
  {
    n: 13,
    title: "Laporan dan Analitik",
    copy: "Pantau kinerja pelayanan.",
  },
];
export function FeatureShowcase({ open }: { open: (name: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = ref.current!;
        gsap
          .timeline({
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          })
          .from("h2 span", { yPercent: 110, duration: 0.8, ease: "power3.out" })
          .from(
            ".section-heading p",
            { y: 16, opacity: 0, duration: 0.6 },
            0.2,
          );
        el.querySelectorAll<HTMLElement>("article").forEach((card, i) => {
          const delay = window.innerWidth > 800 ? (i % 2) * 0.12 : 0;
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 90%", once: true },
            delay,
          });
          tl.from(card, {
            y: 32,
            scale: 0.98,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });
          animatePreview(card, tl, 0.46);
        });
      });
      return () => media.revert();
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id="fitur" className="lp-section">
      <div className="section-heading">
        <h2>
          <span>
            Semua yang dibutuhkan rumah sakit, <br />
            dalam satu platform.
          </span>
        </h2>
        <p>Semua kebutuhan operasional rumah sakit dalam satu sistem.</p>
      </div>
      <div className="bento">
        {cards.map(({ n, title, copy }) => (
          <article key={n}>
            <div className="tile">
              <h3>
                <button onClick={() => open(modules[n][0])}>
                  {title}
                  <ArrowUpRight />
                </button>
              </h3>
              <p>{copy}</p>
              <div className="mini">
                <Mini module={n} showTrendLine={false} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
