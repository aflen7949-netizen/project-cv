import { daftarBarang } from "../lib/barang.js";
import { formatRupiah } from "../lib/format.js";

// 1. Variabel, tipe data, operator
console.log(typeof "teks");
console.log(typeof 100);
console.log(typeof true);
console.log(typeof [1, 2, 3]);
console.log(typeof null);

console.log('"5" + 3 =', "5" + 3); // Konkatenasi string -> "53"
console.log('"5" * 3 =', "5" * 3); // Koersi angka -> 15

// 2. FizzBuzz 1-30
for (let i = 1; i <= 30; i++) {
  if (i % 15 === 0) console.log("FizzBuzz");
  else if (i % 3 === 0) console.log("Fizz");
  else if (i % 5 === 0) console.log("Buzz");
  else console.log(i);
}

// 3. Arrow function satu baris
const luasLingkaran = (r) => Math.PI * r * r;
const celsiusKeFahrenheit = (c) => (c * 9) / 5 + 32;
const ganjil = (n) => n % 2 !== 0;

console.log(luasLingkaran(7), celsiusKeFahrenheit(25), ganjil(5));

// 4. Array, objek, template literal
const daftarFormat = daftarBarang.map(
  (b) => `${b.nama}: ${formatRupiah(b.harga)} (stok ${b.stok})`
);
console.log(daftarFormat);