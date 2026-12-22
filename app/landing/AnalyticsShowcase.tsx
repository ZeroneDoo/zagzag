import { useId, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Clock3,
  ClipboardCheck,
  Users,
} from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import {
  facilities,
  number,
  periods,
  reports,
  rupiah,
  specialties,
  type ReportData,
} from "./analytics-data";
import { animateNumbers } from "./motion";

function Trend({
  change,
  minutes = false,
}: {
  change: number;
  minutes?: boolean;
}) {
  if (!change) return <span className="comparison good">Tetap</span>;
  const Arrow = change > 0 ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className={
        "comparison " + ((minutes ? change <= 0 : change >= 0) ? "good" : "")
      }
    >
      <Arrow size={15} />
      {change > 0 ? "+" : ""}
      {number(change)}
      {minutes ? " menit" : "%"}
    </span>
  );
}
function Series({
  data,
  money = false,
}: {
  data: ReportData;
  money?: boolean;
}) {
  const id = useId();
  const [point, setPoint] = useState<number | null>(null);
  const points = data.points,
    format = money ? rupiah : number;
  const values = points.map((p) => (money ? p.revenue : p.visits));
  const total = money ? data.revenue : data.visits;
  const max = Math.max(...values) * 1.1;
  const step = 600 / points.length;
  const y = values.map((v) => 150 - (v / max) * 145);
  const line = y
    .map((h, i) =>
      i
        ? "C" +
          i * step +
          " " +
          y[i - 1] +
          " " +
          i * step +
          " " +
          h +
          " " +
          (i + 0.5) * step +
          " " +
          h
        : "M" + step / 2 + " " + h,
    )
    .join(" ");
  const title = money ? "Pendapatan" : "Kunjungan pasien";
  return (
    <div className="insight">
      <h4>{title}</h4>
      <div className="metric-line">
        <strong>
          {money && "Rp"}
          <span data-value={total}>{number(total)}</span>
        </strong>
        <Trend change={money ? data.revenueChange : data.visitChange} />
      </div>
      <div
        className="series"
        role="group"
        aria-label={title + " " + format(total)}
        onPointerLeave={() => setPoint(null)}
      >
        <svg viewBox="0 0 600 150" preserveAspectRatio="none" aria-hidden>
          {money ? (
            values.map((_, i) => (
              <rect
                className="income-bar"
                key={i}
                x={(i + 0.21) * step}
                y={y[i]}
                width={step * 0.58}
                height={150 - y[i]}
                rx={5}
                fill={
                  point === i ? "var(--primary-dark)" : "var(--primary-light)"
                }
              />
            ))
          ) : (
            <>
              <defs>
                <linearGradient id={id} x2="0" y2="1">
                  <stop stopColor="#2f72f0" stopOpacity=".28" />
                  <stop offset="1" stopColor="#2f72f0" stopOpacity=".01" />
                </linearGradient>
              </defs>
              <path
                d={line + " L" + (600 - step / 2) + " 150 H" + step / 2 + "Z"}
                fill={"url(#" + id + ")"}
              />
              <path
                className="visit-line"
                d={line}
                stroke="var(--primary)"
                fill="none"
                strokeWidth={3}
              />
            </>
          )}
        </svg>
        {points.map(({ label, range }, i) => (
          <button
            key={i}
            aria-label={
              range + ", " + format(values[i]) + (money ? "" : " kunjungan")
            }
            onFocus={() => setPoint(i)}
            onBlur={() => setPoint(null)}
            onPointerEnter={() => setPoint(i)}
            onClick={() => setPoint(i)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setPoint(null);
            }}
          >
            <span>{label}</span>
            {!money && (point ?? values.length - 1) === i && (
              <span className="focus-point" style={{ top: y[i] / 1.5 + "%" }} />
            )}
          </button>
        ))}
        {point !== null && (
          <div
            className="series-tip"
            role="tooltip"
            style={{
              left:
                "clamp(88px, " +
                ((point + 0.5) / values.length) * 100 +
                "%, 100% - 88px)",
              top: y[point] / 1.5 + "%",
            }}
          >
            {points[point].range}
            <br />
            {format(values[point])}
            {money ? "" : " kunjungan"}
          </div>
        )}
      </div>
    </div>
  );
}

function Departments({ shares }: { shares: number[] }) {
  const [active, setActive] = useState(0);
  const colors = ["#2f72f0", "#189b88", "#719ffa", "#92a1b8"];
  return (
    <div className="insight">
      <h4>Distribusi kunjungan per poli</h4>
      <div className="distribution">
        <div className="department-ring">
          <svg viewBox="0 0 120 120" aria-hidden>
            {shares.map((v, i) => (
              <circle
                key={i}
                cx={60}
                cy={60}
                r={47}
                pathLength={100}
                fill="none"
                stroke={colors[i]}
                strokeWidth={i === active ? 20 : 14}
                strokeDasharray={v - 0.55 + " 100"}
                strokeDashoffset={
                  -shares.slice(0, i).reduce((a, b) => a + b, 0)
                }
                onPointerEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              />
            ))}
          </svg>
          <strong>{shares[active]}%</strong>
        </div>
        <div>
          {specialties.map((label, i) => (
            <button
              key={label}
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <span style={{ background: colors[i] }} />
              {label}
              <b>{shares[i]}%</b>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
function Metrics({ data }: { data: ReportData }) {
  const ratio = (data.fresh / (data.fresh + data.returning)) * 100;
  return (
    <div className="insight breakdown">
      <h4>
        <Users />
        Klasifikasi pasien
      </h4>
      <div className="split-meter">
        <span style={{ width: ratio + "%" }} />
      </div>
      <div className="between">
        <span>
          Baru · <span data-value={data.fresh}>{number(data.fresh)}</span>
        </span>
        <span>
          Kembali ·{" "}
          <span data-value={data.returning}>{number(data.returning)}</span>
        </span>
      </div>
      <h4>
        <Clock3 />
        Rata-rata waktu tunggu
      </h4>
      <div className="metric-line">
        <strong>
          <span data-value={data.wait}>{data.wait}</span> menit
        </strong>
        <Trend change={data.waitChange} minutes />
      </div>
      <h4>
        <ClipboardCheck />
        Status kunjungan
      </h4>
      <div className="between">
        <span>
          Selesai ·{" "}
          <span data-value={data.completed}>{number(data.completed)}</span>
        </span>
        <span>
          Aktif · <span data-value={data.active}>{data.active}</span>
        </span>
      </div>
    </div>
  );
}
export function AnalyticsShowcase({
  unit,
  select,
}: {
  unit: number;
  select: (i: number) => void;
}) {
  const [period, setPeriod] = useState(0);
  const root = useRef<HTMLElement>(null);
  const entered = useRef(false);
  const data = reports[unit][period];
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
          })
          .from("h2 span", { yPercent: 105, duration: 0.8, ease: "power3.out" })
          .from(".analytics-work", { opacity: 0, y: 24, duration: 0.8 }, 0.18);
      });
      return () => media.revert();
    },
    { scope: root },
  );
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const el = root.current!.querySelector<HTMLElement>(".metrics")!;
        const first = !entered.current;
        const tl = gsap.timeline({
          scrollTrigger: first
            ? { trigger: el, start: "top 94%", once: true }
            : undefined,
          onStart: () => {
            entered.current = true;
          },
        });
        tl.from(
          ".visit-line",
          { drawSVG: "0%", duration: first ? 1.2 : 0.5 },
          0,
        )
          .from(
            ".income-bar",
            {
              scaleY: 0,
              transformOrigin: "center bottom",
              duration: first ? 0.65 : 0.32,
              stagger: first ? 0.07 : 0.02,
            },
            0,
          )
          .from(
            ".department-ring",
            { scale: 0.9, opacity: 0, duration: first ? 0.8 : 0.4 },
            0,
          )
          .from(
            ".split-meter",
            { scaleX: 0, transformOrigin: "left", duration: first ? 0.9 : 0.5 },
            0,
          );
        animateNumbers(el, tl, 0, first ? 1 : 0.5);
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [data], revertOnUpdate: true },
  );
  return (
    <section className="analytics" id="analitik" ref={root}>
      <div className="lp-section">
        <div className="section-heading">
          <h2>
            <span>
              Dari data menjadi keputusan
              <br /> yang lebih terarah.
            </span>
          </h2>
          <p>Pantau kinerja rumah sakit melalui visualisasi data.</p>
        </div>
        <div className="analytics-work">
          <div className="work-head">
            <div>
              <h3>Laporan dan Analitik</h3>
              <small>Data simulasi · Hingga 12 Oktober 2026</small>
            </div>
            <select
              aria-label="Rumah sakit laporan"
              value={unit}
              onChange={(e) => select(+e.target.value)}
            >
              {facilities.map(({ name }, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
            <select
              aria-label="Periode laporan"
              value={period}
              onChange={(e) => setPeriod(+e.target.value)}
            >
              {periods.map((name, i) => (
                <option key={name} value={i}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div className="metrics" key={unit + "-" + period}>
            <Series data={data} />
            <Series data={data} money />
            <Departments shares={data.shares} />
            <Metrics data={data} />
          </div>
          <small>
            Perubahan dibandingkan dengan periode sebelumnya. Grafik menampilkan
            tanggal akhir setiap interval.
          </small>
        </div>
      </div>
    </section>
  );
}
