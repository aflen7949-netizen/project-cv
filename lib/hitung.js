import { BOBOT } from "./nilai.js";

// Menghitung nilai akhir berbobot (dibulatkan 2 desimal)
export const nilaiAkhir = ({ tugas, uts, uas }, bobot = BOBOT) =>
  Math.round((tugas * bobot.tugas + uts * bobot.uts + uas * bobot.uas) * 100) /
  100;

// Menentukan huruf mutu A-E
export function hurufMutu(angka) {
  if (angka >= 85) return "A";
  if (angka >= 75) return "B";
  if (angka >= 65) return "C";
  if (angka >= 50) return "D";
  return "E";
}

// Menentukan kelulusan berdasarkan batas nilai
export const lulus = (angka, batas = 65) => angka >= batas;

// Membuat array baru dengan properti akhir, huruf, dan status
export const lengkapiNilai = (daftar, bobot = BOBOT) =>
  daftar.map((m) => {
    const akhir = nilaiAkhir(m, bobot);
    return {
      ...m,
      akhir,
      huruf: hurufMutu(akhir),
      status: lulus(akhir) ? "Lulus" : "Tidak lulus",
    };
  });

// Menjumlahkan elemen array angka
export const jumlah = (angka) => angka.reduce((total, n) => total + n, 0);

// Menghitung rata-rata array angka (0 jika kosong)
export const rataRata = (angka) =>
  angka.length === 0 ? 0 : Math.round((jumlah(angka) / angka.length) * 100) / 100;

// Mengambil nilai tertinggi dari array angka
export const tertinggi = (angka) => (angka.length === 0 ? 0 : Math.max(...angka));

// Mengambil nilai terendah dari array angka
export const terendah = (angka) => (angka.length === 0 ? 0 : Math.min(...angka));

// Mengambil nilai dari satu kolom/properti
export const ambilKolom = (daftar, kolom) => daftar.map((m) => m[kolom]);

// Mencari mahasiswa berdasarkan NIM
export const cariNim = (daftar, nim) => daftar.find((m) => m.nim === nim);

// Menyaring mahasiswa berdasarkan prodi
export const filterProdi = (daftar, prodi) =>
  daftar.filter((m) => m.prodi === prodi);

// Mengurutkan salinan array tanpa mengubah data asli
export const urutkan = (daftar, kolom, arah = "turun") =>
  [...daftar].sort((a, b) =>
    arah === "naik" ? a[kolom] - b[kolom] : b[kolom] - a[kolom]
  );

// Mengambil n mahasiswa teratas berdasarkan nilai akhir
export const peringkat = (daftar, n = 3) =>
  urutkan(daftar, "akhir", "turun").slice(0, n);

// Menghitung distribusi jumlah mahasiswa per huruf mutu
export const distribusiHuruf = (daftar) =>
  daftar.reduce(
    (hasil, m) => {
      hasil[m.huruf] = (hasil[m.huruf] ?? 0) + 1;
      return hasil;
    },
    { A: 0, B: 0, C: 0, D: 0, E: 0 }
  );

// Menghitung ringkasan statistik mahasiswa
export function statistik(daftar) {
  const akhir = ambilKolom(daftar, "akhir");
  const jumlahLulus = daftar.filter((m) => m.status === "Lulus").length;
  return {
    jumlahMahasiswa: daftar.length,
    rataRata: rataRata(akhir),
    tertinggi: tertinggi(akhir),
    terendah: terendah(akhir),
    jumlahLulus,
    persenLulus:
      daftar.length === 0 ? 0 : Math.round((jumlahLulus / daftar.length) * 100),
  };
}