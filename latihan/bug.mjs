const keranjang = [
  { nama: "Buku Tulis", harga: 5000, jumlah: 10 },
  { nama: "Pensil 2B", harga: 3000, jumlah: 2 },
  { nama: "Spidol", harga: 9000, jumlah: 1 },
];

// Bug 1 diperbaiki: i < daftar.length (bukan <=)
function totalBelanja(daftar) {
  let total = 0;
  for (let i = 0; i < daftar.length; i++) {
    total += daftar[i].harga * daftar[i].jumlah;
  }
  return total;
}

// Bug 2 diperbaiki: mengembalikan total setelah dikurangi diskon 10%
function diskon(total) {
  if (total > 50000) return total * 0.9;
  return total;
}

// Bug 3 diperbaiki: menggunakan optional chaining (?.) dan nullish coalescing (??)
function cariBarang(daftar, nama) {
  return daftar.find((b) => b.nama === nama)?.harga ?? 0;
}

// Bug 4 diperbaiki: memanggil keranjang.map (bukan daftar)
const ringkas = keranjang.map((b) => `${b.nama} x${b.jumlah}`);

// Bug 5 diperbaiki: menambahkan nilai awal 0 pada reduce
function rataRataHarga(daftar) {
  const jumlah = daftar.reduce((t, b) => t + b.harga, 0);
  return jumlah / daftar.length;
}

console.log("Total:", totalBelanja(keranjang));
console.log("Setelah diskon:", diskon(totalBelanja(keranjang)));
console.log("Harga penghapus:", cariBarang(keranjang, "Penghapus"));
console.log(ringkas);
console.log("Rata-rata harga:", rataRataHarga(keranjang));