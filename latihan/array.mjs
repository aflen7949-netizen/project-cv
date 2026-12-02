import { daftarBarang } from "../lib/barang.js";

// Prediksi 1: array 8 nama barang
const nama = daftarBarang.map((b) => b.nama);
console.log(nama);

// Prediksi 2: ['Pensil 2B', 'Roti Cokelat']
const habis = daftarBarang.filter((b) => b.stok === 0);
console.log(habis.map((b) => b.nama));

// Prediksi 3: objek Teh Botol (id: 4)
console.log(daftarBarang.find((b) => b.id === 4));

// Prediksi 4: true (ada Spidol Hitam harga 9000)
console.log(daftarBarang.some((b) => b.harga > 8000));

// Prediksi 5: 1837000
const nilaiPersediaan = daftarBarang.reduce((t, b) => t + b.harga * b.stok, 0);
console.log(nilaiPersediaan);

// Prediksi 6: ['Kopi Sachet 2000', 'Pensil 2B 3000', 'Mi Instan 3500']
const termurah = [...daftarBarang].sort((a, b) => a.harga - b.harga).slice(0, 3);
console.log(termurah.map((b) => `${b.nama} ${b.harga}`));

// Prediksi 7: { 'Alat Tulis': 3, Minuman: 3, Makanan: 2 }
const perKategori = daftarBarang.reduce((hasil, b) => {
  hasil[b.kategori] = (hasil[b.kategori] ?? 0) + 1;
  return hasil;
}, {});
console.log(perKategori);

// --- Tugas mandiri ---
// a. Nama barang kategori Minuman yang stoknya di bawah 10 -> ['Teh Botol']
const minumanStokRendah = daftarBarang
  .filter((b) => b.kategori === "Minuman" && b.stok < 10)
  .map((b) => b.nama);
console.log("a.", minumanStokRendah);

// b. Rata-rata harga semua barang -> 5062.5
const rataHarga =
  daftarBarang.reduce((total, b) => total + b.harga, 0) / daftarBarang.length;
console.log("b.", rataHarga);

// c. Total stok kategori Alat Tulis -> 135
const stokAlatTulis = daftarBarang
  .filter((b) => b.kategori === "Alat Tulis")
  .reduce((total, b) => total + b.stok, 0);
console.log("c.", stokAlatTulis);

// d. Apakah semua barang punya harga di atas Rp 1.000? -> true
const semuaDiAtasSeribu = daftarBarang.every((b) => b.harga > 1000);
console.log("d.", semuaDiAtasSeribu);