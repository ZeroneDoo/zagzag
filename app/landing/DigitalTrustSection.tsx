import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import {
  ClipboardCheck,
  FilePenLine,
  History,
  Hospital,
  RotateCcw,
  ScanLine,
} from "lucide-react";
import { hospitals, patient } from "./data";
gsap.registerPlugin(useGSAP, ScrollTrigger, DrawSVGPlugin);
const capabilities = [
  [
    "Tanda Tangan Elektronik",
    "Simulasikan tanda tangan elektronik pada dokumen medis.",
  ],
  ["Verifikasi Dokumen", "Periksa status dokumen lewat kode QR demo."],
  ["Persetujuan Digital", "Ikuti tahapan persetujuan dokumen."],
  ["Riwayat Aktivitas", "Lacak perubahan dan persetujuan dokumen."],
];
const events = [
  "Dokumen dibuat",
  "Pemeriksaan difinalisasi",
  "Dokumen ditandatangani",
  "Verifikasi simulasi berhasil",
];

function DemoQR() {
  return (
    <div className="demo-code">
      <svg
        viewBox="-2 -2 25 25"
        role="img"
        aria-label="Ilustrasi kode QR simulasi"
      >
        {[
          [0, 0],
          [14, 0],
          [0, 14],
        ].map(([x, y]) => (
          <g key={x + "-" + y} transform={"translate(" + x + " " + y + ")"}>
            <path fillRule="evenodd" d="M0 0h7v7H0z M1 1h5v5H1z M2 2h3v3H2z" />
          </g>
        ))}
        {Array.from({ length: 441 }, (_, i) => {
          const x = i % 21,
            y = Math.floor(i / 21);
          if (
            (x < 8 && y < 8) ||
            (x < 8 && y > 12) ||
            (x > 12 && y < 8) ||
            (i * 37 + x * y * 11) % 13 < 6
          )
            return null;
          return <rect key={i} x={x} y={y} width="1" height="1" />;
        })}
      </svg>
      <div className="scan" />
    </div>
  );
}
function MedicalDocument() {
  return (
    <>
      <div className="paper">
        <div className="between hospital">
          <span>
            <Hospital size={24} />
            {hospitals[0]}
          </span>
          <small>RJ-00128</small>
        </div>
        <div className="watermark">DOKUMEN SIMULASI</div>
        <h3>Ringkasan Pelayanan Rawat Jalan</h3>
        <dl>
          {[
            ["Nama pasien", patient],
            ["Rekam medis", "RM-000128"],
            ["Kunjungan", "KJ-00128"],
            ["Poli", "Poli Umum"],
          ].map(([k, v]) => (
            <div key={k} className="doc-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="doc-row summary">
          <b>Ringkasan konsultasi</b>
          <p>
            Batuk ringan sejak dua hari lalu. Suhu tubuh 36,6 °C. Rencana tindak
            lanjut berupa pemantauan keluhan.
          </p>
        </div>
        <div className="between signing">
          <DemoQR />
          <div>
            Dokter pemeriksa
            <svg className="signature" viewBox="0 0 180 66" aria-hidden>
              <path
                d="M5 50 C26 46 75 -8 56 6 S18 65 41 56 Q59 49 75 23 Q51 61 78 40 T92 39 Q87 56 107 37 C140 8 155 7 127 28 S80 58 119 46 Q128 42 136 44 T171 34 M35 60 Q91 51 168 51"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
            <strong>dr. Aditya Putra</strong>
          </div>
        </div>
        <div className="verification" aria-live="polite">
          <span>Menunggu Tanda Tangan</span>
          <span>Ditandatangani</span>
          <span>
            <svg viewBox="0 0 20 20" aria-hidden>
              <path
                d="M2 11L8 16L18 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
            </svg>
            <strong>Terverifikasi · Simulasi</strong>
          </span>
        </div>
      </div>
      <div className="audit">
        <b>Riwayat Aktivitas</b>
        <ol>
          {events.map((event, i) => (
            <li key={event}>
              <time>{["08.15", "08.20", "08.25", "08.26"][i]}</time>
              {event}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
export function DigitalTrustSection() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power2.out" },
        });
        timeline.current = tl;
        tl.from(".paper", { y: 26, scale: 0.97, opacity: 0, duration: 0.8 }, 0)
          .from(
            ".doc-row",
            { y: 8, opacity: 0, stagger: 0.12, duration: 0.5 },
            0.35,
          )
          .from(".audit", { y: 14, opacity: 0 }, 0.6)
          .set(".verification span", { autoAlpha: 0 }, 0)
          .set(".verification span:first-child", { autoAlpha: 1 }, 1.3)
          .from(
            ".signature path",
            { drawSVG: "0%", duration: 1.75, ease: "power1.inOut" },
            1.65,
          )
          .set(".verification span:first-child", { autoAlpha: 0 }, 3.4)
          .set(".verification span:nth-child(2)", { autoAlpha: 1 }, 3.4)
          .from(".demo-code", { autoAlpha: 0, scale: 0.92, duration: 0.4 }, 3.6)
          .fromTo(
            ".scan",
            { top: "0%", opacity: 0 },
            { top: "98%", opacity: 1, duration: 0.95, ease: "power1.inOut" },
            4,
          )
          .to(".scan", { opacity: 0, duration: 0.16 }, 4.95)
          .set(".verification span:nth-child(2)", { autoAlpha: 0 }, 5.1)
          .set(".verification span:last-child", { autoAlpha: 1 }, 5.1)
          .from(".verification path", { drawSVG: "0%", duration: 0.38 }, 5.1)
          .from(".verification strong", { opacity: 0, duration: 0.25 }, 5.44);
        [0.85, 1.4, 3.45, 5.72].forEach((t, i) =>
          tl.from(
            ".audit li:nth-child(" + (i + 1) + ")",
            { autoAlpha: 0, y: 7, duration: 0.4 },
            t,
          ),
        );
        ScrollTrigger.create({
          trigger: stage.current,
          start: "top 73%",
          end: "bottom top",
          animation: tl,
          toggleActions: "play pause resume pause",
        });
        return () => {
          timeline.current = null;
        };
      });
      return () => media.revert();
    },
    { scope: root },
  );
  function replay() {
    const el = stage.current!;
    if (el.getBoundingClientRect().top > innerHeight * 0.5)
      el.scrollIntoView({ block: "center" });
    timeline.current?.restart();
  }
  return (
    <section id="digital-trust" className="trust" ref={root}>
      <div className="lp-section">
        <div className="section-heading">
          <h2>Kepercayaan digital dalam setiap dokumen medis.</h2>
          <p>
            Kelola, tandatangani, dan verifikasi dokumen medis secara digital.
          </p>
          <ul>
            {[FilePenLine, ScanLine, ClipboardCheck, History].map((Icon, i) => (
              <li key={i}>
                <Icon />
                <div>
                  <b>{capabilities[i][0]}</b>
                  <small>{capabilities[i][1]}</small>
                </div>
              </li>
            ))}
          </ul>
          <button className="btn" onClick={replay}>
            <RotateCcw />
            Ulangi Simulasi
          </button>
        </div>
        <div ref={stage} className="doc-stage">
          <MedicalDocument />
        </div>
      </div>
    </section>
  );
}
