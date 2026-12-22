import { hospitals } from "./data";

export const facilities = hospitals.map((name, i) => ({
  name,
  location: ["Bandung", "Semarang", "Surabaya"][i],
  doctors: [24, 19, 16][i],
  departments: [12, 10, 8][i],
  stats: [
    [1248, 86, 24, 48],
    [963, 65, 19, 32],
    [724, 48, 15, 27],
  ][i],
  week: [
    [54, 118, 85, 192, 128, 178, 222],
    [110, 168, 90, 145, 116, 195, 168],
    [45, 68, 132, 88, 120, 90, 138],
  ][i],
}));
export const periods = [
  "7 Hari Terakhir",
  "30 Hari Terakhir",
  "3 Bulan Terakhir",
  "1 Tahun Terakhir",
];
export const specialties = ["Umum", "Anak", "Penyakit dalam", "Lainnya"];
export const number = (n: number) => n.toLocaleString("id-ID");
export const rupiah = (n: number) => "Rp" + number(n);
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
const day = 86400000;
const end = Date.UTC(2026, 9, 12);
const dateLabel = (date: Date) =>
  date.getUTCDate() + " " + months[date.getUTCMonth()];
// Periode bulanan ditutup setiap tanggal 12, mengikuti tanggal simulasi dasbor.
function series(unit: number, period: number) {
  const hospital = facilities[unit];
  const count = [7, 6, 3, 12][period];
  const boundary = (offset: number) =>
    period < 2
      ? end - offset * day * (period ? 5 : 1)
      : Date.UTC(2026, 9 - offset, 12);
  return Array.from({ length: count * 2 }, (_, i) => {
    const offset = count * 2 - 1 - i;
    const until = boundary(offset),
      start = boundary(offset + 1) + day;
    let visits = 0,
      revenue = 0;
    for (let time = start; time <= until; time += day) {
      const ago = (end - time) / day;
      const volume =
        ago < 7
          ? hospital.week[6 - ago]
          : Math.round(
              (hospital.stats[0] / 10) *
                (1.12 -
                  0.0006 * ago +
                  0.27 * Math.sin(ago * 0.13 + unit) +
                  0.18 * Math.cos(ago * 2)),
            );
      visits += volume;
      revenue +=
        ago === 0
          ? hospital.stats[3] * 1000000
          : volume * (185000 + ((ago * 7 + unit) % 13) * 5000);
    }
    const last = new Date(until);
    const label = period < 2 ? dateLabel(last) : months[last.getUTCMonth()];
    const range =
      (start === until ? "" : dateLabel(new Date(start)) + " – ") +
      dateLabel(last) +
      " " +
      last.getUTCFullYear();
    return { label, range, visits, revenue };
  });
}
function report(unit: number, period: number) {
  const all = series(unit, period),
    points = all.slice(all.length / 2),
    previous = all.slice(0, all.length / 2);
  const total = (key: "visits" | "revenue", rows = points) =>
    rows.reduce((sum, row) => sum + row[key], 0);
  const visits = total("visits"),
    revenue = total("revenue");
  const active = facilities[unit].stats[2];
  const patients = Math.round(
    facilities[unit].stats[0] * [0.42, 0.64, 0.81, 0.98][period],
  );
  const fresh = Math.round(patients * (0.19 + period * 0.045 + unit * 0.025));
  const shares = [38 + unit * 3 - period, 25 + period * 2, 21 - unit * 2];
  const change = (key: "visits" | "revenue") =>
    Math.round((total(key) / total(key, previous) - 1) * 1000) / 10;
  return {
    points,
    visits,
    revenue,
    visitChange: change("visits"),
    revenueChange: change("revenue"),
    active,
    completed: visits - active,
    fresh,
    returning: patients - fresh,
    wait: 15 + unit * 3 + period,
    waitChange: [-2, 1, -3, -1][period] + unit,
    shares: [...shares, 100 - shares.reduce((a, b) => a + b, 0)],
  };
}
export const reports = facilities.map((_, unit) =>
  periods.map((_, period) => report(unit, period)),
);
export type ReportData = ReturnType<typeof report>;
