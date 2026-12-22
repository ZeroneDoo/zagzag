import { facilities } from "./analytics-data";
import Image from "next/image";
import { useState, useId } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronDown,
  Hospital,
  Search,
  Users,
  Clock3,
  Wallet,
  PanelLeft,
  UserPlus,
  CheckCircle2,
} from "lucide-react";
import { icons, modules, hospitals, patient } from "./data";

import { BrandLogo } from "../ui/BrandLogo";

function Photo({ n }: { n: number }) {
  return <Image width={80} height={80} src={"/staf" + n + ".webp"} alt="" />;
}
const stats = ["Total Pasien", "Janji Temu", "Antrean Aktif", "Pendapatan"];
function Spark({ i, value }: { i: number; value: number }) {
  const id = useId();
  return (
    <svg className="spark" viewBox="0 0 86 40" aria-hidden>
      {i === 0 ? (
        <polyline
          points="0,31 11,24 18,28 30,16 39,21 48,14 56,18 68,6 75,10 86,2"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
        />
      ) : i === 1 ? (
        [12, 20, 16, 27, 21, 34, 29].map((h, j) => (
          <rect
            key={j}
            x={j * 12}
            y={38 - h}
            width="8"
            height={h}
            rx="2"
            fill="currentColor"
            opacity={j === 5 ? 1 : 0.65}
          />
        ))
      ) : i === 2 ? (
        Array.from({ length: 10 }, (_, j) => (
          <rect
            key={j}
            x={j * 8.7}
            y="24"
            width="6"
            height="12"
            rx="2"
            fill="currentColor"
            opacity={j < Math.round(value / 3) ? 1 : 0.2}
          />
        ))
      ) : (
        <>
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".45" />
              <stop offset="1" stopColor="currentColor" stopOpacity=".04" />
            </linearGradient>
          </defs>
          <path
            d="M0 32 Q10 33 18 23 T35 21 T54 14 T71 10 L86 2 V40 H0Z"
            fill={"url(#" + id + ")"}
          />
          <path
            d="M0 32 Q10 33 18 23 T35 21 T54 14 T71 10 L86 2"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </>
      )}
    </svg>
  );
}
function Stats({ unit }: { unit: number }) {
  const values = facilities[unit].stats;
  return (
    <div className="stats">
      {[Users, CalendarDays, Clock3, Wallet].map((Icon, i) => (
        <div key={i} className={"stat tone" + i}>
          <div className="row">
            <i>
              <Icon />
            </i>
            {stats[i]}
          </div>
          <strong>
            {i === 3 && "Rp"}
            <span className="number">{values[i].toLocaleString("id-ID")}</span>
            {i === 3 && " jt"}
          </strong>
          <small>
            <ArrowUpRight size={14} />
            {["12,5", "8,2", "4,3", "9,6"][i]}%
          </small>
          <Spark i={i} value={values[i]} />
        </div>
      ))}
    </div>
  );
}
function Visits({ unit }: { unit: number }) {
  const id = useId();
  const days = ["Sel", "Rab", "Kam", "Jum", "Sab", "Min", "Sen"];
  const visits = facilities[unit].week;
  const line = visits
    .map((v, i) =>
      i === 0
        ? "M0 " + (240 - v)
        : "C" +
          (i * 100 - 50) +
          " " +
          (240 - visits[i - 1]) +
          " " +
          (i * 100 - 50) +
          " " +
          (240 - v) +
          " " +
          i * 100 +
          " " +
          (240 - v),
    )
    .join(" ");
  const [active, setActive] = useState<number | null>(null);
  const point = active ?? 0;
  return (
    <div className="panel">
      <div className="between">
        <b>Kunjungan Pasien</b>
        <span className="row">
          7 hari terakhir <CalendarDays />
        </span>
      </div>
      <div className="plot">
        <div>
          {[240, 180, 120, 60, 0].map((v) => (
            <div key={v}>{v}</div>
          ))}
        </div>
        <svg
          viewBox="0 0 600 240"
          preserveAspectRatio="none"
          aria-label="Grafik kunjungan pasien selama tujuh hari"
        >
          <defs>
            <linearGradient id={id} x2="0" y2="1">
              <stop stopColor="var(--primary)" stopOpacity=".22" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={line + "L600 240 H0Z"} fill={"url(#" + id + ")"} />
          <path
            className="trend"
            d={line}
            stroke="var(--primary)"
            strokeWidth="3"
            fill="none"
          />
        </svg>
        <section
          className="points"
          aria-label="Kunjungan harian"
          onPointerLeave={() => setActive(null)}
        >
          {days.map((d, i) => (
            <button
              key={d}
              aria-label={d + ", " + visits[i] + " kunjungan"}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setActive(null);
              }}
            />
          ))}
          <span
            className="guide"
            aria-hidden
            style={{
              left: (point / 6) * 100 + "%",
              opacity: active === null ? 0 : 1,
            }}
          >
            <span
              className="dot"
              style={{ bottom: (visits[point] / 240) * 100 + "%" }}
            >
              <span
                role="tooltip"
                className={point === 0 ? "first" : point === 6 ? "last" : ""}
              >
                {days[point]} · {visits[point]} pasien
              </span>
            </span>
          </span>
        </section>
      </div>
      <div className="between ml-8">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}
const sidebar = [0, 1, 2, 3, 5, 6, 9, 10, 12, 14];
const appointments = [
  [patient, "Fajar Akbar", "Bima Putra", "Siti Amalia"],
  ["Laila Putri", "Ahmad Yusuf", "Indah Dewi", "Rudi Wijaya"],
  ["Andi Satria", "Mira Dewi", "Ratna Ayu", "Deni Saputra"],
];
export function Dashboard({
  preview,
}: {
  preview?: (index: number) => React.ReactNode;
}) {
  const demo = !!preview;
  const [unit, setUnit] = useState(0),
    [query, setQuery] = useState(""),
    [selected, setSelected] = useState(0);
  const names = appointments[unit]
    .map((name, i) => ({ name, i }))
    .filter(({ name }) =>
      name.toLowerCase().includes(query.trim().toLowerCase()),
    );
  return (
    <div className="dashboard">
      <aside>
        <BrandLogo height={34} />
        <small>MENU UTAMA</small>
        {sidebar.map((n) => {
          const Icon = icons[n];
          const content = (
            <>
              <Icon />
              {n === 9 ? "Rekam Medis" : modules[n][0]}
            </>
          );
          return demo ? (
            <button
              key={n}
              className="row"
              aria-pressed={selected === n}
              onClick={() => setSelected(n)}
            >
              {content}
            </button>
          ) : (
            <div key={n} className="row">
              {content}
            </div>
          );
        })}
      </aside>
      <div className="min-w-0">
        <div className="top between">
          <div className="row">
            <PanelLeft />
            <Hospital />
            {demo ? (
              <select
                aria-label="Pilih rumah sakit"
                value={unit}
                onChange={(e) => {
                  setUnit(+e.target.value);
                  setQuery("");
                }}
              >
                {hospitals.map((s, i) => (
                  <option key={s} value={i}>
                    {s}
                  </option>
                ))}
              </select>
            ) : (
              <>
                {hospitals[unit]}
                <ChevronDown />
              </>
            )}
          </div>
          {!demo && (
            <span className="row search">
              <Search />
              Cari pasien, dokter...
            </span>
          )}
          <div className="row">
            <Bell />
            <Photo n={5} />
            <div>
              Arif Wijaya<small>Administrator</small>
            </div>
            <ChevronDown />
          </div>
        </div>
        {demo && (
          <select
            className="mobile-module"
            aria-label="Pratinjau fitur"
            value={selected}
            onChange={(e) => setSelected(+e.target.value)}
          >
            {sidebar.map((n) => (
              <option value={n} key={n}>
                {modules[n][0]}
              </option>
            ))}
          </select>
        )}
        {selected && preview ? (
          <div className="panel module">
            <b>{modules[selected][0]}</b>
            {preview(selected)}
            <button className="btn" onClick={() => setSelected(0)}>
              Kembali ke dasbor
            </button>
          </div>
        ) : (
          <div className="board" key={unit}>
            <div className="between">
              <strong>Dashboard</strong>
              <span className="row">
                <CalendarDays />
                Senin, 12 Oktober 2026
              </span>
            </div>
            <Stats unit={unit} />
            <div className="charts">
              <Visits unit={unit} />
              <div className="panel">
                <b>Jadwal Dokter</b>
                {[3, 7].map((n, i) => (
                  <div className="row doctor" key={n}>
                    <Photo n={n} />
                    <div>
                      {["dr. Aditya Putra", "dr. Maya Sari"][i]}
                      <small>{["Dokter umum", "Spesialis anak"][i]}</small>
                    </div>
                    <div className="ml-auto text-right">
                      <small>{["08.00", "09.30"][i]}</small>
                      {!i && <em>Tersedia</em>}
                    </div>
                  </div>
                ))}
                <small>Jam praktik dalam WIB</small>
              </div>
            </div>
            <div className="panel">
              <b>Janji Temu Hari Ini</b>
              {demo && (
                <input
                  aria-label="Cari pasien contoh"
                  placeholder="Cari nama pasien"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              )}
              <table>
                <thead>
                  <tr>
                    {["Pasien", "Poli", "Waktu", "Status"].map((s) => (
                      <th key={s}>{s}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {names.map(({ name, i }) => (
                    <tr key={name}>
                      <td>
                        <span className="initials" aria-hidden>
                          {name
                            .split(" ")
                            .map((w) => w[0])
                            .join("")}
                        </span>
                        {name}
                      </td>
                      <td>{i % 2 ? "Anak" : "Umum"}</td>
                      <td>{["08.00", "09.30", "09.45", "10.00"][i]}</td>
                      <td>
                        <span className={"status status" + i}>
                          {["Selesai", "Diperiksa", "Menunggu", "Terjadwal"][i]}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!names.length && "Pasien tidak ditemukan."}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export function Floats() {
  return (
    <>
      <div className="float new row">
        <i>
          <UserPlus />
        </i>
        <div>
          Pasien baru terdaftar<small>{patient} · Poli Umum</small>
        </div>
        <CheckCircle2 color="#16a34a" />
      </div>
      <div className="float available row">
        <Photo n={3} />
        <div>
          dr. Aditya Putra<small>Poli Umum</small>
          <em>● Tersedia</em>
        </div>
      </div>
    </>
  );
}
