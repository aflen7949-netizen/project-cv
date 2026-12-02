import dayjs from "dayjs";
import "dayjs/locale/id.js";
import relativeTime from "dayjs/plugin/relativeTime.js";

dayjs.extend(relativeTime);
dayjs.locale("id");

const t = dayjs("2026-11-18T09:30:00");
console.log(t.format("dddd, D MMMM YYYY HH:mm"));
console.log(t.add(7, "day").format("DD/MM/YYYY"));
console.log(dayjs("2026-12-25").diff(t, "day"), "hari menuju Natal");
console.log(t.subtract(3, "hour").from(t));
console.log(dayjs("2026-11-18").isBefore("2026-12-01"));

// --- TUGAS MANDIRI ---
const hariIni = dayjs("2026-11-23");
// (a) Jatuh tempo 30 hari dari hari ini
console.log("Jatuh tempo:", hariIni.add(30, "day").format("D MMM YYYY"));

// (b) Nama hari ulang tahun tahun depan (contoh: 15 Agustus)
const ultahTahunDepan = dayjs("2027-08-15");
console.log("Hari ultah tahun depan:", ultahTahunDepan.format("dddd"));

// (c) Umur dalam tahun dengan diff (contoh lahir: 2004-08-15)
const tglLahir = dayjs("2004-08-15");
console.log("Umur:", hariIni.diff(tglLahir, "year"), "tahun");