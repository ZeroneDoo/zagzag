import Image from "next/image";
import {
  Search,
  Check,
  CalendarDays,
  ChevronDown,
  FileText,
} from "lucide-react";
import { patient } from "./data";

export function Identity() {
  return (
    <div className="person">
      <span className="initials">RP</span>
      <div>
        {patient}
        <small>RM-000128</small>
      </div>
    </div>
  );
}
export function Doctor() {
  return (
    <div className="person">
      <Image src="/staf3.webp" width={44} height={44} alt="" />
      <div>
        dr. Aditya Putra<small>Poli Umum</small>
      </div>
    </div>
  );
}
export function Fields({ rows }: { rows: string[][] }) {
  return (
    <div>
      {rows.map(([label, value]) => (
        <div className="field" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}
export function Queue({ waiting = false }: { waiting?: boolean }) {
  return (
    <div className="queue">
      <div className="between">
        <b>Poli Umum</b>
        <em>
          <span className="signal" />
          {waiting ? "Menunggu" : "Sedang dipanggil"}
        </em>
      </div>
      <strong>
        A-0<span data-start="23">24</span>
      </strong>
      <div>
        {waiting ? (
          "Sedang dilayani · A-023"
        ) : (
          <>
            <span data-start="5">4</span> pasien menunggu
          </>
        )}
      </div>
    </div>
  );
}
export function RecordPreview({ consult = false }: { consult?: boolean }) {
  return (
    <>
      <div className="between">
        {consult ? <Doctor /> : <Identity />}
        <em data-before="Draf">{consult ? "Konsultasi" : "Tersimpan"}</em>
      </div>
      <Fields
        rows={[
          ["S · Keluhan", "Batuk sejak dua hari lalu"],
          ["O · Pemeriksaan", "Suhu 36,6 °C"],
          ["A · Penilaian", "Batuk ringan"],
          ["P · Rencana", "Pemantauan keluhan"],
        ]}
      />
      <div className="completion">
        <span />
      </div>
    </>
  );
}
export function Invoice() {
  return (
    <>
      <div className="between">
        <b className="person">
          <FileText size={18} />
          INV-00128
        </b>
        <em data-before="Diproses">Lunas</em>
      </div>
      <Fields
        rows={[
          ["Konsultasi dokter", "Rp150.000"],
          ["Tindakan", "Rp75.000"],
        ]}
      />
      <div className="between total">
        Total tagihan
        <strong>
          Rp<span data-start="0">225.000</span>
        </strong>
      </div>
    </>
  );
}
export function Report({
  daily = false,
  showTrendLine = true,
}: {
  daily?: boolean;
  showTrendLine?: boolean;
}) {
  const bars = [36, 66, 49, 83, 64, 88, 100];
  return (
    <>
      <div className="between">
        <div>
          Kunjungan pasien
          <strong className="report-value">
            <span data-start={daily ? "200" : "0"}>
              {daily ? "201" : "972"}
            </span>
          </strong>
        </div>
        {daily ? (
          <div>
            Pendapatan
            <strong className="report-value">
              Rp<span data-start="48000000">48.225.000</span>
            </strong>
          </div>
        ) : (
          <span className="person">
            7 hari terakhir <ChevronDown size={15} />
          </span>
        )}
      </div>
      <svg
        className="report"
        viewBox="0 0 350 112"
        preserveAspectRatio="none"
        aria-label="Tren kunjungan tujuh hari"
      >
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 50 + 10}
            y={112 - h}
            width={30}
            height={h}
            rx={5}
            fill={i === 6 ? "var(--primary)" : "#cee1ff"}
          />
        ))}
        {showTrendLine && (
          <path
            d="M25 74 Q55 30 100 49 T175 34 T225 39 T275 23 L325 8"
            fill="none"
            stroke="#138975"
            strokeWidth={3}
          />
        )}
      </svg>
      <div className="days">
        {["Sel", "Rab", "Kam", "Jum", "Sab", "Min", "Sen"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </>
  );
}
export function Mini({
  module,
  showTrendLine = true,
}: {
  module: number;
  showTrendLine?: boolean;
}) {
  switch (module) {
    case 1:
      return (
        <>
          <div className="lookup person">
            <Search size={16} />
            <span data-type="">Rina</span>
          </div>
          {[patient, "Fajar Akbar", "Bima Putra"].map((name, i) => (
            <div key={name} className="between patient-row">
              {i ? (
                <div className="person">
                  <span className="initials">{i === 1 ? "FA" : "BP"}</span>
                  <div>
                    {name}
                    <small>RM-0001{28 + i}</small>
                  </div>
                </div>
              ) : (
                <Identity />
              )}
              <span className={"status status" + i}>
                {["Selesai", "Diperiksa", "Menunggu"][i]}
              </span>
            </div>
          ))}
        </>
      );
    case 3:
      return (
        <>
          <b className="person">
            <CalendarDays size={17} />
            Oktober 2026
          </b>
          <div className="days calendar">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((d, i) => (
              <span key={d}>
                {d}
                <span>{12 + i}</span>
              </span>
            ))}
          </div>
          <div className="between">
            <Doctor />
            <em>Tersedia</em>
          </div>
          <div className="slots">
            {["08.00", "08.30", "09.00"].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </>
      );
    case 6:
      return <Queue />;
    case 9:
      return (
        <>
          <RecordPreview />
          <small className="person">
            <Check size={14} />
            Riwayat kunjungan · 12 Oktober 2026
          </small>
        </>
      );
    case 10:
      return <Invoice />;
    case 13:
      return <Report showTrendLine={showTrendLine} />;
  }
}
