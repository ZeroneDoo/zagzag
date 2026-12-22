"use client";
import { useState, useEffect, useRef } from "react";
import {
  Eye,
  Menu,
  ArrowRight,
  ChevronDown,
  Play,
  ArrowDown,
} from "lucide-react";
import { ScrollToTop } from "./ui/ScrollToTop";
import { PreviewDialog } from "./ui/dialog";
import { BrandLogo } from "./ui/BrandLogo";
import { Dashboard, Floats } from "./landing/dashboard";
import { links, modules, groups, icons } from "./landing/data";
import { useEntrance } from "./landing/motion";

import { FeatureShowcase } from "./landing/FeatureShowcase";
import { RoleExperience } from "./landing/RoleExperience";
import { FAQSection, FinalCTA, LandingFooter } from "./landing/Closing";
import { MultiHospital } from "./landing/MultiHospital";
import { DigitalTrustSection } from "./landing/DigitalTrustSection";
import "./landing/people.css";
import { PatientJourney } from "./landing/PatientJourney";
import { Mini } from "./landing/FeaturePreviews";

const trustDescription =
  "Dokumen medis dapat dilengkapi tanda tangan elektronik, kode QR, dan riwayat persetujuan. Verifikasi di sini hanya ilustrasi.";
const examples = [
  "1.248 pasien terdaftar",
  "Rina Pratiwi · RM-000128",
  "dr. Aditya Putra · Poli Umum",
  "Senin · 08.00–11.00",
  "Poli Umum · Ruang 01",
  "Rina Pratiwi · Poli Umum",
  "A-024 · Loket 3",
  "Suhu tubuh · 36,6 °C",
  "Konsultasi · 08.00",
  "RM-000128 · Kunjungan 12 Oktober",
  "Konsultasi · Rp150.000",
  "Lunas · Rp225.000",
  "86 janji temu hari ini",
  "Kunjungan naik 8,2%",
  "Jam layanan · 07.00–18.00",
  "RS Nusa Sehat · RS Taman Asri",
  "Perawat · Catat tanda vital",
  "RM-000128 · Simulasi verifikasi",
  "08.25 · Catatan disetujui dokter",
  "Arif Wijaya · Administrator",
];
function Features({ open }: { open: (s: string) => void }) {
  return (
    <div className="features">
      {groups.map((group, i) => (
        <div key={group}>
          <h3>{group}</h3>
          {modules.slice(i * 5, i * 5 + 5).map(([label, desc], j) => {
            const Icon = icons[i * 5 + j];
            const destination =
              i * 5 + j === 15
                ? "multi-rumah-sakit"
                : [12, 13].includes(i * 5 + j)
                  ? "analitik"
                  : null;
            if (destination)
              return (
                <div className="menu-destination" key={label}>
                  <a href={"#" + destination} onClick={() => open("")}>
                    <Icon />
                    <span>
                      {label}
                      <small>{desc}</small>
                    </span>
                  </a>
                  <button
                    aria-label={"Pratinjau " + label}
                    onClick={() => open(label)}
                  >
                    <Eye size={17} />
                  </button>
                </div>
              );
            return (
              <button key={label} onClick={() => open(label)}>
                <Icon />
                <span>
                  {label}
                  <small>{desc}</small>
                </span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
function featurePreview(feature: number) {
  return (
    <>
      <p>
        {modules[feature][0] === "Digital Trust"
          ? trustDescription
          : modules[feature][1]}
      </p>
      {[1, 3, 6, 9, 10, 13].includes(feature) ? (
        <div className="mini dialog-mini">
          <Mini module={feature} />
        </div>
      ) : (
        <div className="sample">
          Contoh simulasi<b>{examples[feature]}</b>
        </div>
      )}
    </>
  );
}
const demo = "Demo Zagzag";
export default function Page() {
  const root = useRef<HTMLDivElement>(null),
    header = useRef<HTMLElement>(null),
    toggle = useRef<HTMLButtonElement>(null);
  const [visible, setVisible] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const [dialog, setDialog] = useState(""),
    [menu, setMenu] = useState(false);
  useEntrance(root);
  useEffect(() => {
    const anchors = header.current?.querySelectorAll<HTMLElement>(
      "nav a,nav [data-section]",
    );
    const sections = [
      "mulai-demo",
      "faq",
      "analitik",
      "multi-rumah-sakit",
      "digital-trust",
      "tim-rumah-sakit",
      "alur-pelayanan",
      "fitur",
      "produk",
    ].map((id) => document.getElementById(id)!);
    let active = "";
    function scroll() {
      const id =
        sections.find((el) => el.getBoundingClientRect().top <= 150)?.id ??
        "beranda";
      if (id !== active) {
        active = id;
        anchors?.forEach((a) => {
          if (a.getAttribute("href") === "#" + id || a.dataset.section === id)
            a.setAttribute("aria-current", "location");
          else a.removeAttribute("aria-current");
        });
      }
      header.current?.classList.toggle("scrolled", scrollY > 24);
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setMenu(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && menu) {
        setMenu(false);
        toggle.current?.focus();
      }
    }
    scroll();
    window.addEventListener("scroll", scroll);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [menu]);
  function open(s: string) {
    setMenu(false);
    if (s) {
      if (!visible)
        trigger.current = menu
          ? toggle.current
          : (document.activeElement as HTMLElement);
      setDialog(s);
    }
    setVisible(Boolean(s));
  }
  const nav = (mobile: boolean) =>
    links.map(([id, label]) =>
      id === "beranda" ||
      id === "faq" ||
      id === "alur-pelayanan" ||
      id === "digital-trust" ||
      (id === "fitur" && mobile) ? (
        <a key={id} href={"#" + id} onClick={() => open("")}>
          {label}
        </a>
      ) : id === "fitur" && !mobile ? (
        <span key={id} className="feature-nav">
          <a href="#fitur" onClick={() => open("")}>
            Fitur
          </a>
          <button
            aria-label="Buka menu fitur"
            ref={toggle}
            aria-expanded={menu}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setMenu(true);
                requestAnimationFrame(() =>
                  header.current
                    ?.querySelector<HTMLButtonElement>(".mega button")
                    ?.focus(),
                );
              }
            }}
            onClick={() => setMenu(!menu)}
          >
            <ChevronDown size={15} />
          </button>
        </span>
      ) : (
        <button
          key={id}
          data-section={id}
          onClick={() => open(id === "produk" ? demo : label)}
        >
          {label}
        </button>
      ),
    );
  const login = (
    <button className="login" onClick={() => open("Masuk")}>
      Masuk
    </button>
  );
  const primary = (
    <button className="btn" onClick={() => open(demo)}>
      Lihat Demo <ArrowRight />
    </button>
  );
  const showDemo = () => open(demo);
  const feature = modules.findIndex(([label]) => label === dialog);
  return (
    <div ref={root} id="beranda">
      <header
        ref={header}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false);
        }}
      >
        <a href="#beranda" onClick={() => setMenu(false)}>
          <BrandLogo height="var(--navbar-logo-height)" />
        </a>
        <nav>{nav(false)}</nav>
        <div className="row">
          {login}
          {primary}
          <button
            className="hamburger"
            aria-label="Buka navigasi"
            onClick={() => open("Navigasi")}
          >
            <Menu />
          </button>
        </div>
        {menu && (
          <div className="mega">
            <Features open={open} />
          </div>
        )}
      </header>
      <main>
        <div className="hero">
          <div className="grid-bg" />
          {[0, 1].map((n) => (
            <svg
              key={n}
              className={"pulse pulse" + n}
              aria-hidden
              viewBox="0 0 340 145"
            >
              <path
                d="M0 82H100L112 69L125 95L141 13L159 133L174 62L185 82H320"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="238" cy="82" r="5" />
            </svg>
          ))}
          <div className="intro">
            <h1>
              <span>
                <span>Satu Sistem untuk Seluruh</span>
              </span>{" "}
              <span>
                <span>Pelayanan Rumah Sakit.</span>
              </span>
            </h1>
            <p>
              Kelola pelayanan pasien, rekam medis, dan pembayaran dalam satu
              platform.
            </p>
            <div className="actions">
              {primary}
              <a className="btn secondary" href="#fitur">
                Jelajahi Fitur <ArrowDown />
              </a>
            </div>
          </div>
          <figure id="produk">
            <div className="frame">
              <Dashboard />
            </div>
            <Floats />
            <figcaption>
              Pratinjau Zagzag · Seluruh data merupakan simulasi
            </figcaption>
          </figure>
        </div>
        <FeatureShowcase open={open} />
        <PatientJourney />
        <RoleExperience />
        <DigitalTrustSection />
        <MultiHospital />
        <FAQSection showDemo={showDemo} />
        <FinalCTA showDemo={showDemo} />
      </main>
      <LandingFooter open={open} showDemo={showDemo} />
      <ScrollToTop />
      <PreviewDialog
        title={dialog}
        visible={visible}
        expandable={dialog === demo}
        restoreFocus={() => trigger.current?.focus({ preventScroll: true })}
        drawer={dialog === "Navigasi"}
        close={() => open("")}
      >
        {dialog === "Navigasi" ? (
          <nav>
            <div>
              <BrandLogo height={32} />
            </div>
            {nav(true)}
            <button onClick={() => open("Fitur")}>Semua modul</button>
            {login}
            {primary}
          </nav>
        ) : dialog === "Fitur" ? (
          <Features open={open} />
        ) : dialog === demo ? (
          <>
            <div className="demo-intro">
              <BrandLogo variant="icon" />
              <p>
                Pilih rumah sakit atau cari pasien contoh di tabel janji temu.
                Semua data bersifat fiktif.
              </p>
            </div>
            <Dashboard preview={featurePreview} />
          </>
        ) : (
          <div className="detail">
            {dialog === "Masuk" ? (
              <>
                <BrandLogo height={34} />
                <p>
                  Simulasi tampilan masuk. Kolom dinonaktifkan dan tidak ada
                  data yang disimpan.
                </p>
                <label>
                  Email
                  <input disabled placeholder="Alamat email" />
                </label>
                <label>
                  Kata sandi
                  <input disabled placeholder="••••••••" />
                </label>
              </>
            ) : feature >= 0 ? (
              featurePreview(feature)
            ) : null}
            <button className="btn" onClick={() => open(demo)}>
              <Play />
              Lihat Demo
            </button>
          </div>
        )}
      </PreviewDialog>
    </div>
  );
}
