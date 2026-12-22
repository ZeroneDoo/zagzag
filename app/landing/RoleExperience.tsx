import Image from "next/image";
import { useRef, useState, useLayoutEffect } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import {
  Fields,
  Invoice,
  Mini,
  RecordPreview,
  Report,
} from "./FeaturePreviews";
import { hospitals } from "./data";

const roles = [
  [
    "Admin Rumah Sakit",
    "Mengelola data rumah sakit dan akses staf.",
    "Mengelola data operasional",
    "Mengatur pengguna",
    "Memantau aktivitas pelayanan",
  ],
  [
    "Petugas Pendaftaran",
    "Membantu pasien mendaftar dan mendapat nomor antrean.",
    "Mengelola data pasien",
    "Mendaftarkan kunjungan",
    "Mengatur antrean",
  ],
  [
    "Perawat",
    "Menyiapkan data pemeriksaan awal untuk dokter.",
    "Memanggil pasien",
    "Mencatat pemeriksaan awal",
    "Meneruskan pasien ke dokter",
  ],
  [
    "Dokter",
    "Memeriksa pasien dan mencatat hasil konsultasi.",
    "Meninjau riwayat pasien",
    "Melakukan pemeriksaan",
    "Mengisi rekam medis elektronik",
  ],
  [
    "Kasir",
    "Memastikan tagihan sesuai dengan layanan pasien.",
    "Memeriksa tagihan",
    "Memproses pembayaran",
    "Menerbitkan kuitansi",
  ],
  [
    "Manajemen",
    "Menilai kinerja lewat data kunjungan dan transaksi.",
    "Memantau kunjungan",
    "Menganalisis pendapatan",
    "Mengevaluasi pelayanan",
  ],
  [
    "Super Admin",
    "Memantau akses dan penggunaan Zagzag di tiap rumah sakit.",
    "Mengelola rumah sakit",
    "Mengatur tenant",
    "Memantau penggunaan platform",
  ],
];

function Workspace({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <>
          <b>{hospitals[0]}</b>
          <Fields
            rows={[
              ["Poli aktif", "12"],
              ["Pengguna aktif", "86"],
              ["Janji temu hari ini", "86"],
            ]}
          />
        </>
      );
    case 1:
      return <Mini module={1} />;
    case 2:
      return (
        <>
          <b>Pemeriksaan awal · A-024</b>
          <Fields
            rows={[
              ["Tekanan darah", "115/75 mmHg"],
              ["Suhu tubuh", "36,6 °C"],
              ["Nadi", "76 kali/menit"],
            ]}
          />
        </>
      );
    case 3:
      return <RecordPreview />;
    case 4:
      return <Invoice />;
    case 5:
      return <Report />;
    case 6:
      return (
        <>
          <b>Pengguna aktif per rumah sakit</b>
          <Fields
            rows={hospitals.map((name, i) => [name, ["86", "72", "54"][i]])}
          />
        </>
      );
  }
}
function RoleDetails({ index }: { index: number }) {
  const [name, description, ...tasks] = roles[index];
  return (
    <div className="role-details">
      <div>
        <h3>{name}</h3>
        <p>{description}</p>
        <ul>
          {tasks.map((t) => (
            <li key={t}>
              <Check size={18} />
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="role-work">
        <Workspace index={index} />
      </div>
    </div>
  );
}
export function RoleExperience() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const touch = useRef(0);
  const [{ index, previous }, setRole] = useState({ index: 3, previous: 3 });
  function select(i: number, focus = false) {
    const next = (i + roles.length) % roles.length;
    setRole((current) =>
      current.index === next
        ? current
        : { index: next, previous: current.index },
    );
    if (focus)
      track.current
        ?.querySelectorAll("button")
        [next].focus({ preventScroll: true });
  }
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 82%",
              once: true,
            },
            defaults: { ease: "power3.out" },
          })
          .from("h2 span", { yPercent: 110, duration: 0.9 })
          .from(
            ".portrait img",
            {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: 0.9,
              stagger: 0.09,
              clearProps: "clipPath",
            },
            0.15,
          );
      });
      return () => media.revert();
    },
    { scope: root },
  );
  useLayoutEffect(() => {
    const row = track.current!;
    const item = row.children[index] as HTMLElement;
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference)",
    ).matches;
    function position(animate: boolean) {
      const center = item.offsetLeft + (item.offsetWidth - row.clientWidth) / 2;
      const x = -Math.max(
        0,
        Math.min(center, row.scrollWidth - row.clientWidth),
      );
      gsap.to(row, {
        x,
        duration: animate ? 0.5 : 0,
        overwrite: true,
        ease: "power3.out",
      });
    }
    position(motion && previous !== index);
    let width = row.clientWidth;
    const observer = new ResizeObserver(() => {
      if (width !== row.clientWidth) {
        width = row.clientWidth;
        position(false);
      }
    });
    observer.observe(row);
    const ctx = gsap.context(() => {
      if (motion && previous !== index) {
        gsap.fromTo(
          ".role-old",
          { autoAlpha: 1 },
          { autoAlpha: 0, duration: 0.25 },
        );
        gsap.from(".role-current", {
          opacity: 0,
          y: 9,
          duration: 0.45,
          ease: "power3.out",
        });
      }
    }, root);
    return () => {
      observer.disconnect();
      gsap.killTweensOf(row);
      ctx.revert();
    };
  }, [index, previous]);
  return (
    <section id="tim-rumah-sakit" ref={root} className="people">
      <div className="lp-section">
        <div className="section-heading">
          <h2>
            <span>Satu platform untuk seluruh tim rumah sakit.</span>
          </h2>
          <p>Ruang kerja sesuai peran setiap anggota tim.</p>
        </div>
        <div
          className="portrait-window"
          onTouchStart={(e) => {
            touch.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = touch.current - e.changedTouches[0].clientX;
            if (Math.abs(dx) > 45) select(index + Math.sign(dx));
          }}
        >
          <div
            ref={track}
            className="portraits"
            role="group"
            aria-label="Pilih peran dengan panah kiri dan kanan"
          >
            {roles.map(([name], i) => (
              <button
                key={name}
                className="portrait"
                aria-pressed={i === index}
                tabIndex={i === index ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => {
                  const next = (
                    {
                      ArrowLeft: index - 1,
                      ArrowRight: index + 1,
                      Home: 0,
                      End: roles.length - 1,
                    } as Record<string, number>
                  )[e.key];
                  if (next !== undefined) {
                    e.preventDefault();
                    select(next, true);
                  }
                }}
              >
                <Image
                  src={"/staf" + i + ".webp"}
                  alt=""
                  width={400}
                  height={400}
                  unoptimized
                  draggable={false}
                />
                <span>{name}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="gallery-controls">
          <span>0{index + 1} / 07</span>
          <div>
            <span style={{ transform: "translateX(" + index * 100 + "%)" }} />
          </div>
          <button
            aria-label="Peran sebelumnya"
            onClick={() => select(index - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            aria-label="Peran berikutnya"
            onClick={() => select(index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
        <div className="role-stage" key={index}>
          {index !== previous && (
            <div className="role-old" aria-hidden>
              <RoleDetails index={previous} />
            </div>
          )}
          <div className="role-current" aria-live="polite">
            <RoleDetails index={index} />
          </div>
        </div>
      </div>
    </section>
  );
}
