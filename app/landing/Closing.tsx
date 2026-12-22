import { useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { BrandLogo } from "../ui/BrandLogo";
import { modules } from "./data";
import { animatePulse } from "./motion";
import "./closing.css";

const questions = [
  [
    "Apa itu Zagzag?",
    "Zagzag merupakan platform Sistem Informasi Manajemen Rumah Sakit yang dirancang untuk menghubungkan proses administrasi, pelayanan medis, dan pengelolaan operasional rumah sakit dalam satu sistem.",
  ],
  [
    "Apa saja fitur yang tersedia di Zagzag?",
    "Zagzag dirancang dengan berbagai modul, termasuk manajemen pasien, jadwal dokter, pendaftaran, antrean digital, rekam medis elektronik, billing, pelaporan, dan Digital Trust.",
  ],
  [
    "Apakah Zagzag mendukung pengelolaan banyak rumah sakit?",
    "Zagzag dirancang dengan konsep multi-tenant yang memungkinkan pengelolaan beberapa rumah sakit dengan konfigurasi dan data operasional masing-masing. Anda dapat mencoba simulasinya pada bagian Multi Rumah Sakit.",
  ],
  [
    "Apakah setiap pengguna memiliki hak akses berbeda?",
    "Setiap peran dirancang memiliki ruang kerja dan hak akses sesuai tanggung jawabnya, mulai dari petugas pendaftaran, perawat, dokter, kasir, hingga manajemen rumah sakit.",
  ],
  [
    "Bagaimana alur pelayanan rawat jalan di Zagzag?",
    "Pelayanan dimulai dari pendaftaran pasien, pengambilan nomor antrean, pemeriksaan awal, konsultasi dokter, pencatatan rekam medis, hingga pembayaran dan pelaporan.",
  ],
  [
    "Apa itu Digital Trust?",
    "Digital Trust merupakan konsep pengelolaan kepercayaan digital yang mencakup tanda tangan elektronik, persetujuan dokumen, verifikasi, dan riwayat aktivitas. Fitur yang ditampilkan saat ini merupakan simulasi.",
  ],
  [
    "Apakah Zagzag mendukung integrasi dengan sistem eksternal?",
    "Integrasi dengan sistem eksternal merupakan bagian dari rencana pengembangan Zagzag. Prototipe saat ini berfokus pada demonstrasi alur pelayanan dan antarmuka aplikasi.",
  ],
  [
    "Apakah Zagzag dapat diakses melalui berbagai perangkat?",
    "Prototipe Zagzag dapat dijelajahi melalui peramban di komputer, laptop, tablet, dan ponsel dengan tampilan yang menyesuaikan ukuran layar.",
  ],
  [
    "Bagaimana cara mencoba demo Zagzag?",
    "Klik tombol Lihat Demo untuk menjelajahi pratinjau aplikasi menggunakan data simulasi.",
  ],
];
type DemoProps = { showDemo: () => void };

export function FAQSection({ showDemo }: DemoProps) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(0);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 83%",
              once: true,
            },
            defaults: { ease: "power3.out" },
          })
          .from("h2 span", { yPercent: 108, duration: 0.8 })
          .from(
            ".question",
            {
              opacity: 0,
              y: 14,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.15,
          );
      });
      let timer: number;
      const observer = new ResizeObserver(() => {
        clearTimeout(timer);
        timer = window.setTimeout(() => ScrollTrigger.refresh(), 100);
      });
      observer.observe(root.current!.querySelector(".questions")!);
      return () => {
        clearTimeout(timer);
        observer.disconnect();
        media.revert();
      };
    },
    { scope: root },
  );
  return (
    <section id="faq" className="lp-section faq" ref={root}>
      <div className="section-heading">
        <span className="faq-label">Pertanyaan umum</span>
        <h2>
          <span>Ada yang ingin Anda ketahui?</span>
        </h2>
        <p>Temukan jawaban atas pertanyaan seputar Zagzag.</p>
        <button className="btn" onClick={showDemo}>
          Lihat Demo <ArrowRight />
        </button>
      </div>
      <div className="questions">
        {questions.map(([q, a], i) => {
          const expanded = active === i;
          return (
            <div className="question" key={q}>
              <h3>
                <button
                  aria-expanded={expanded}
                  aria-controls={"jawaban-" + i}
                  onClick={() => setActive(expanded ? null : i)}
                  onKeyDown={(e) => {
                    const target = (
                      {
                        ArrowDown: (i + 1) % questions.length,
                        ArrowUp: (i + questions.length - 1) % questions.length,
                        Home: 0,
                        End: questions.length - 1,
                      } as Record<string, number>
                    )[e.key];
                    if (target !== undefined) {
                      e.preventDefault();
                      root.current
                        ?.querySelectorAll<HTMLButtonElement>(
                          ".question button",
                        )
                        [target].focus();
                    }
                  }}
                >
                  {q}
                  <Plus aria-hidden />
                </button>
              </h3>
              <div
                className="answer"
                aria-hidden={!expanded}
                id={"jawaban-" + i}
              >
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function FinalCTA({ showDemo }: DemoProps) {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 89%",
              once: true,
            },
            defaults: { duration: 0.7, ease: "power3.out" },
          })
          .from(root.current, { opacity: 0, y: 24 })
          .from(
            ".closing-ecg path",
            { drawSVG: "0%", opacity: 0.12, duration: 1.1 },
            0.1,
          )
          .from("h2 span span", { yPercent: 110, stagger: 0.09 }, 0.16)
          .from("p", { opacity: 0, y: 12 }, 0.34)
          .from(".btn", { opacity: 0, y: 12, stagger: 0.08 }, 0.44);
        root
          .current!.querySelectorAll<SVGSVGElement>(".closing-ecg")
          .forEach(animatePulse);
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <section id="mulai-demo" className="closing" ref={root}>
      {[0, 1].map((n) => (
        <svg key={n} className="closing-ecg" viewBox="0 0 245 126" aria-hidden>
          <path
            d="M0 65H48Q55 65 59 58T70 65H86L96 82L110 12L125 115L138 52L147 65H245"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          />
          <circle cx={177} cy={65} r={4} />
        </svg>
      ))}
      <h2>
        <span>
          <span>Saatnya menghadirkan pelayanan</span>
        </span>{" "}
        <span>
          <span>
            rumah sakit yang <mark>lebih terhubung.</mark>
          </span>
        </span>
      </h2>
      <p>Jelajahi kemudahan pengelolaan rumah sakit bersama Zagzag.</p>
      <div className="closing-buttons">
        <button className="btn" onClick={showDemo}>
          Lihat Demo Aplikasi <ArrowRight />
        </button>
        <a className="btn" href="#fitur">
          Jelajahi Fitur <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

const subscribe = () => () => {};
export function LandingFooter({
  showDemo,
  open,
}: { open: (label: string) => void } & DemoProps) {
  const root = useRef<HTMLElement>(null);
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".footer-columns>div", {
          scrollTrigger: {
            trigger: root.current,
            start: "top 94%",
            once: true,
          },
          y: 12,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          clearProps: "transform,opacity",
        });
      });
      return () => media.revert();
    },
    { scope: root },
  );
  return (
    <footer ref={root}>
      <div className="lp-section">
        <div className="footer-columns">
          <div>
            <a href="#beranda">
              <BrandLogo height={36} />
            </a>
            <p>
              Platform terintegrasi untuk pelayanan dan operasional rumah sakit.
            </p>
          </div>
          <div>
            <h3>Produk</h3>
            <a href="#produk">Tentang Produk</a>
            <a href="#alur-pelayanan">Alur Pelayanan</a>
            <a href="#tim-rumah-sakit">Tim Rumah Sakit</a>
            <button onClick={showDemo}>
              Lihat Demo <ArrowUpRight size={15} />
            </button>
          </div>
          <div>
            <h3>Fitur</h3>
            {[1, 6, 9, 10].map((n, i) => (
              <button key={n} onClick={() => open(modules[n][0])}>
                {
                  [
                    "Manajemen Pasien",
                    "Antrean Digital",
                    "Rekam Medis Elektronik",
                    "Billing dan Pembayaran",
                  ][i]
                }
              </button>
            ))}
            <a href="#analitik">Laporan dan Analitik</a>
          </div>
          <div>
            <h3>Platform</h3>
            <a href="#multi-rumah-sakit">Multi Rumah Sakit</a>
            <a href="#digital-trust">Digital Trust</a>
            <button onClick={() => open(modules[16][0])}>Hak Akses</button>
            <a href="#faq">FAQ</a>
          </div>
        </div>
        <div className="footer-base">
          <span>© {year} Zagzag</span>
          <p>
            Prototype aplikasi. Seluruh data yang ditampilkan merupakan data
            simulasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
