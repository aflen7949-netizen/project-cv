# Log Debugging — Pertemuan 3

| No | Gejala (pesan error / hasil salah) | Lokasi | Jenis | Penyebab | Perbaikan | Cara memastikan |
|---|---|---|---|---|---|---|
| 1 | `ReferenceError: daftar is not defined` | baris 29 | ReferenceError | `daftar` hanya ada sebagai parameter fungsi; di luar fungsi namanya `keranjang` | `keranjang.map(...)` | Program lanjut ke baris berikutnya |
| 2 | `TypeError: Cannot read properties of undefined (reading 'harga')` di `totalBelanja` | baris 12 | TypeError | `i <= daftar.length` membaca indeks 3 yang tidak ada | `i < daftar.length` | Total: 65000 |
| 3 | `TypeError: Cannot read properties of undefined (reading 'harga')` di `cariBarang` | baris 25 | TypeError | `find` mengembalikan `undefined` karena "Penghapus" tidak ada | `daftar.find(...)?.harga ?? 0` | Harga penghapus: 0 |
| 4 | `"Setelah diskon: 6500"` padahal seharusnya `58500` | baris 19 | Logika | Mengembalikan potongan (10%), bukan total setelah potongan | `return total - total * 0.1;` atau `total * 0.9` | Hitung tangan: 65000 × 0,9 = 58500 |
| 5 | `"Rata-rata harga: NaN"` | baris 33 | Logika | `reduce` tanpa nilai awal: pada putaran pertama `t` adalah objek barang (`{ nama: "Buku Tulis", ... }`), bukan angka | Tambah nilai awal `0`: `reduce((t, b) => t + b.harga, 0)` | Hitung tangan: (5000 + 3000 + 9000) / 3 = 5666.67 |