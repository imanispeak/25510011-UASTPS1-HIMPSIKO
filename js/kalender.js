// urutan: kegiatan, ganjil, genap, antara
const kalender = [
  ["Heregistrasi Mahasiswa Lama", "24 Agustus – 5 September 2026", "25 Januari – 13 Februari 2027", "5 – 10 Juli 2027"],
  ["Mulai Kuliah Mahasiswa Lama", "14 September 2026", "15 Februari – 26 Juni 2027", "12 Juli – 4 September 2027"],
  ["Mulai Kuliah Mahasiswa Baru", "21 September 2026 – 2 Januari 2027", "15 Februari 2027", "—"],
  ["Batas Akhir Perbaikan KRS", "19 Oktober 2026", "1 Maret 2027", "—"],
  ["Ujian Tengah Semester (UTS)", "2 November – 14 November 2026", "10 – 22 Mei 2027", "2 – 7 Agustus 2027"],
  ["Pengajuan PIN Tahap 1", "18 – 24 November 2026", "24 – 28 Mei 2027", "—"],
  ["Ujian Akhir Semester (UAS)", "11 – 16 Januari 2027", "28 Juni – 3 Juli 2027", "30 Agustus – 4 September 2027"],
  ["Pengajuan PIN Tahap 2", "18 – 22 Januari 2027", "5 – 9 Juli 2027", "—"],
  ["Yudisium", "25 Januari 2027", "19 Juli 2027", "13 September 2027"],
  ["Pelaporan Data KRS ke PDDikti", "25 November 2026", "30 April 2027", "20 September 2027"],
  ["Pelaporan Data KHS ke PDDikti", "25 Februari 2026", "16 Agustus 2027", "24 September 2027"]
];

const isi = document.getElementById("isi-kalender");
const cariKalender = document.getElementById("cari-kalender");

function tampilKalender(daftar) {
  isi.innerHTML = daftar.length
    ? daftar.map(baris => `<tr>${baris.map(sel => `<td>${sel}</td>`).join("")}</tr>`).join("")
    : `<tr><td colspan="4">Kegiatan tidak ditemukan.</td></tr>`;
}

cariKalender.addEventListener("input", () => {
  const kata = cariKalender.value.toLowerCase().trim();
  tampilKalender(kalender.filter(baris => baris[0].toLowerCase().includes(kata)));
});

tampilKalender(kalender);