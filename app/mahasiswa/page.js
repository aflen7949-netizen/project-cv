import { Suspense } from "react";
import Link from "next/link";
import { daftarMahasiswa } from "@/lib/nilai";
import {
  lengkapiNilai,
  statistik,
  peringkat,
  distribusiHuruf,
  filterProdi,
  rataRata,
  ambilKolom,
} from "@/lib/hitung";

export const metadata = { title: "Statistik Nilai Mahasiswa" };

const DAFTAR_PRODI = ["Informatika", "Sistem Informasi"];

async function TabelTerfilter({ searchParams, data }) {
  const resolved = await searchParams;
  const prodiDipilih = resolved?.prodi;
  const prodiAktif = DAFTAR_PRODI.includes(prodiDipilih)
    ? prodiDipilih
    : null;

  const dataTabel = prodiAktif ? filterProdi(data, prodiAktif) : data;

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/mahasiswa"
          className={`rounded-lg border px-3 py-1.5 text-sm ${
            !prodiAktif
              ? "bg-slate-900 text-white"
              : "bg-white text-slate-800"
          }`}
        >
          Semua
        </Link>
        {DAFTAR_PRODI.map((p) => (
          <Link
            key={p}
            href={`/mahasiswa?prodi=${encodeURIComponent(p)}`}
            className={`rounded-lg border px-3 py-1.5 text-sm ${
              prodiAktif === p
                ? "bg-slate-900 text-white"
                : "bg-white text-slate-800"
            }`}
          >
            {p}
          </Link>
        ))}
      </div>

      <table className="mt-4 w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            <th className="py-2">NIM</th>
            <th>Nama</th>
            <th>Prodi</th>
            <th>Akhir</th>
            <th>Huruf</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {dataTabel.map((m) => (
            <tr key={m.nim} className="border-b">
              <td className="py-2">{m.nim}</td>
              <td>{m.nama}</td>
              <td>{m.prodi}</td>
              <td>{m.akhir}</td>
              <td>{m.huruf}</td>
              <td
                className={
                  m.status === "Lulus" ? "text-green-700" : "text-red-700"
                }
              >
                {m.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default function HalamanMahasiswa(props) {
  const data = lengkapiNilai(daftarMahasiswa);
  const s = statistik(data);
  const tiga = peringkat(data, 3);
  const dist = distribusiHuruf(data);
  const prodi = DAFTAR_PRODI.map((p) => ({
    nama: p,
    rata: rataRata(ambilKolom(filterProdi(data, p), "akhir")),
  }));

  return (
    <main className="mx-auto max-w-5xl p-6">
      <h1 className="text-2xl font-bold">Statistik Nilai Mahasiswa</h1>

      <section className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          ["Mahasiswa", s.jumlahMahasiswa],
          ["Rata-rata", s.rataRata],
          ["Tertinggi", s.tertinggi],
          ["Lulus", `${s.jumlahLulus} (${s.persenLulus}%)`],
        ].map(([label, isi]) => (
          <div key={label} className="rounded-xl border p-4">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="text-2xl font-bold">{isi}</p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <div>
          <h2 className="font-semibold">3 Teratas</h2>
          <ol className="mt-2 list-decimal pl-5">
            {tiga.map((m) => (
              <li key={m.nim}>
                {m.nama} {m.akhir}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="font-semibold">Distribusi Huruf</h2>
          <ul className="mt-2">
            {Object.entries(dist).map(([huruf, n]) => (
              <li key={huruf}>
                {huruf}: {n} orang
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-semibold">Rata-rata per Prodi</h2>
          <ul className="mt-2">
            {prodi.map((p) => (
              <li key={p.nama}>
                {p.nama}: {p.rata}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Suspense
        fallback={<p className="mt-8 text-sm text-slate-500">Memuat tabel...</p>}
      >
        <TabelTerfilter searchParams={props.searchParams} data={data} />
      </Suspense>
    </main>
  );
}