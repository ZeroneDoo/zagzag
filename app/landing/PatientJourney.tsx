import { useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2 } from "lucide-react";
import { BrandLogo } from "../ui/BrandLogo";
import {
  Identity,
  Doctor,
  Fields,
  RecordPreview,
  Invoice,
  Queue,
  Report,
} from "./FeaturePreviews";
import { animatePreview } from "./motion";

const steps = [
  [
    "Pendaftaran Pasien",
    "Petugas mendaftarkan pasien dan memilih poli serta dokter.",
    "Terdaftar",
  ],
  [
    "Antrean Digital",
    "Pasien mendapat nomor antrean dan menunggu giliran.",
    "Menunggu",
  ],
  [
    "Pemeriksaan Awal",
    "Perawat mencatat keluhan dan hasil pemeriksaan awal.",
    "Sudah diperiksa",
  ],
  [
    "Konsultasi Dokter",
    "Dokter meninjau riwayat dan memeriksa pasien.",
    "Sudah dikonsultasikan",
  ],
  [
    "Rekam Medis Elektronik",
    "Hasil pemeriksaan tersimpan di rekam medis elektronik.",
    "Dokumen selesai",
  ],
  [
    "Billing dan Pembayaran",
    "Pasien meninjau tagihan dan membayar biaya layanan.",
    "Lunas",
  ],
  [
    "Laporan",
    "Laporan merangkum kunjungan dan transaksi.",
    "Pelayanan selesai",
  ],
];
function Content({ step }: { step: number }) {
  switch (step) {
    case 0:
      return (
        <>
          <Doctor />
          <Fields
            rows={[
              ["Poli tujuan", "Poli Umum"],
              ["Tanggal", "12 Oktober 2026"],
              ["Jam konsultasi", "08.00 WIB"],
            ]}
          />
        </>
      );
    case 1:
      return <Queue waiting />;
    case 2:
      return (
        <Fields
          rows={[
            ["Tekanan darah", "115/75 mmHg"],
            ["Suhu tubuh", "36,6 °C"],
            ["Nadi", "76 kali/menit"],
            ["Catatan perawat", "Batuk sejak dua hari lalu"],
          ]}
        />
      );
    case 3:
      return <RecordPreview consult />;
    case 4:
      return (
        <>
          <Doctor />
          <Fields
            rows={[
              ["Nomor dokumen", "RM-000128 · 12 Okt 2026"],
              ["Ringkasan", "Batuk ringan"],
              ["Rencana", "Pemantauan keluhan"],
            ]}
          />
          <div className="completion">
            <span />
          </div>
        </>
      );
    case 5:
      return <Invoice />;
    case 6:
      return <Report daily />;
  }
}
function Visit({ step }: { step: number }) {
  const panel = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = panel.current!;
        const tl = gsap.timeline();
        tl.from(".visit-body", {
          opacity: 0.55,
          y: 9,
          duration: 0.35,
          ease: "power2.out",
        });
        animatePreview(el, tl, 0.06);
      });
      return () => media.revert();
    },
    { scope: panel, dependencies: [step], revertOnUpdate: true },
  );
  return (
    <div className="visit" ref={panel}>
      <div className="between">
        <BrandLogo height={30} />
        <small>Simulasi · KJ-00128</small>
      </div>
      <div className="between visit-id">
        <Identity />
        <span>Poli Umum</span>
      </div>
      <div className="visit-body" key={step}>
        <h3>{steps[step][0]}</h3>
        <Content step={step} />
        <div className="confirmation">
          <CheckCircle2 size={16} />
          {steps[step][2]}
        </div>
      </div>
    </div>
  );
}
const compact = "(max-width: 900px), (max-height: 660px)";
function subscribe(update: () => void) {
  const mq = matchMedia(compact);
  mq.addEventListener("change", update);
  return () => mq.removeEventListener("change", update);
}
export function PatientJourney() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useSyncExternalStore(
    subscribe,
    () => matchMedia(compact).matches,
    () => false,
  );
  const [step, setStep] = useState(0);
  useGSAP(
    () => {
      if (mobile) return;
      const buttons = ref.current!.querySelectorAll(".step");
      let previous = -1;
      const sync = (trigger: ScrollTrigger) => {
        const next = Math.round(trigger.progress * (steps.length - 1));
        if (next !== previous) {
          previous = next;
          setStep(next);
        }
      };
      ScrollTrigger.create({
        trigger: buttons[0],
        endTrigger: buttons[steps.length - 1],
        start: "center 54%",
        end: "center 54%",
        onUpdate: sync,
        onRefresh: sync,
      });
    },
    { scope: ref, dependencies: [mobile], revertOnUpdate: true },
  );
  function choose(i: number, button: HTMLButtonElement) {
    if (mobile) {
      setStep(i);
      requestAnimationFrame(() => button.scrollIntoView({ block: "start" }));
    } else button.scrollIntoView({ block: "center" });
  }
  return (
    <section className="lp-section" id="alur-pelayanan" ref={ref}>
      <div className="section-heading">
        <h2>
          Satu perjalanan pasien. <br />
          Seluruh proses terhubung.
        </h2>
        <p>Ikuti perjalanan pasien dari pendaftaran hingga pembayaran.</p>
      </div>
      <div className="story">
        <ol>
          {steps.map(([title, description], i) => (
            <li key={title} className={i < step ? "passed" : ""}>
              {i < steps.length - 1 && (
                <svg
                  className="connector"
                  viewBox="0 0 40 150"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    pathLength={1}
                    d="M20 0V62L14 67L27 74L16 80L20 84V150"
                  />
                  <path
                    pathLength={1}
                    d="M20 0V62L14 67L27 74L16 80L20 84V150"
                  />
                </svg>
              )}
              <button
                className="step"
                aria-current={step === i ? "step" : undefined}
                onClick={(e) => choose(i, e.currentTarget)}
              >
                <span>0{i + 1}</span>
                <span>
                  <b>{title}</b>
                  <small>{description}</small>
                </span>
              </button>
              {mobile && step === i && <Visit step={step} />}
            </li>
          ))}
        </ol>
        {!mobile && <Visit step={step} />}
      </div>
    </section>
  );
}
