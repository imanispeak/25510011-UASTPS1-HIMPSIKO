// urutan: mulai, selesai, kegiatan, label, semester
const G = "Ganjil", P = "Genap", A = "Antara";
const agenda = [
  ["2026-02-25", "", "Pelaporan Data KHS ke PDDikti", "Umum", G],
  ["2026-08-24", "2026-09-05", "Heregistrasi Mahasiswa Lama", "Penting", G],
  ["2026-09-14", "", "Mulai Kuliah Mahasiswa Lama", "Umum", G],
  ["2026-09-21", "2027-01-02", "Mulai Kuliah Mahasiswa Baru", "Maba", G],
  ["2026-10-19", "", "Batas Akhir Perbaikan KRS", "Penting", G],
  ["2026-11-02", "2026-11-14", "Ujian Tengah Semester (UTS)", "Ujian", G],
  ["2026-11-18", "2026-11-24", "Pengajuan PIN Tahap 1", "Penting", G],
  ["2026-11-25", "", "Pelaporan Data KRS ke PDDikti", "Umum", G],
  ["2027-01-11", "2027-01-16", "Ujian Akhir Semester (UAS)", "Ujian", G],
  ["2027-01-18", "2027-01-22", "Pengajuan PIN Tahap 2", "Penting", G],
  ["2027-01-25", "2027-02-13", "Heregistrasi Mahasiswa Lama", "Penting", P],
  ["2027-01-25", "", "Yudisium", "Penting", G],
  ["2027-02-15", "", "Mulai Kuliah Mahasiswa Baru", "Maba", P],
  ["2027-02-15", "2027-06-26", "Mulai Kuliah Mahasiswa Lama", "Umum", P],
  ["2027-03-01", "", "Batas Akhir Perbaikan KRS", "Penting", P],
  ["2027-04-30", "", "Pelaporan Data KRS ke PDDikti", "Umum", P],
  ["2027-05-10", "2027-05-22", "Ujian Tengah Semester (UTS)", "Ujian", P],
  ["2027-05-24", "2027-05-28", "Pengajuan PIN Tahap 1", "Penting", P],
  ["2027-06-28", "2027-07-03", "Ujian Akhir Semester (UAS)", "Ujian", P],
  ["2027-07-05", "2027-07-10", "Heregistrasi Mahasiswa Lama", "Penting", A],
  ["2027-07-05", "2027-07-09", "Pengajuan PIN Tahap 2", "Penting", P],
  ["2027-07-12", "2027-09-04", "Mulai Kuliah Mahasiswa Lama", "Umum", A],
  ["2027-07-19", "", "Yudisium", "Penting", P],
  ["2027-08-02", "2027-08-07", "Ujian Tengah Semester (UTS)", "Ujian", A],
  ["2027-08-16", "", "Pelaporan Data KHS ke PDDikti", "Umum", P],
  ["2027-08-30", "2027-09-04", "Ujian Akhir Semester (UAS)", "Ujian", A],
  ["2027-09-13", "", "Yudisium", "Penting", A],
  ["2027-09-20", "", "Pelaporan Data KRS ke PDDikti", "Umum", A],
  ["2027-09-24", "", "Pelaporan Data KHS ke PDDikti", "Umum", A]
];

const hariIni = new Date();
hariIni.setHours(0, 0, 0, 0);
const tgl = t => new Date(t + "T00:00:00");
const panjang = t => tgl(t).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const akanDatang = agenda.filter(([mulai, selesai]) => tgl(selesai || mulai) >= hariIni);
let semua = false;

function tampilAgenda() {
  const daftar = semua ? agenda : akanDatang.slice(0, 6);
  document.getElementById("daftar-agenda").innerHTML = daftar.map(([mulai, selesai, judul, label, smt]) => {
    const lewat = tgl(selesai || mulai) < hariIni;
    const jalan = !lewat && tgl(mulai) <= hariIni;
    return `
      <article class="kartu agenda ${jalan ? "aktif" : ""}">
        <div class="tanggal">
          <b>${tgl(mulai).getDate()}</b>
          ${tgl(mulai).toLocaleDateString("id-ID", { month: "short" }).toUpperCase()}
        </div>
        <div>
          <span class="tag ${label.toLowerCase()}">${label}</span>
          ${lewat ? '<span class="tag lewat">Sudah Lewat</span>' : ""}
          ${jalan ? '<span class="tag jalan">Berlangsung</span>' : ""}
          <h4>${judul}</h4>
          <p>Semester <b>${smt} 2026/2027</b>. ${selesai ? "Berlangsung" : "Dijadwalkan"} pada <b>${panjang(mulai)}${selesai ? " – " + panjang(selesai) : ""}</b>.</p>
        </div>
      </article>`;
  }).join("");
}

document.getElementById("hitung").textContent = `${akanDatang.length} agenda akan datang, dari ${agenda.length} agenda sepanjang tahun akademik`;

document.getElementById("tombol-semua").addEventListener("click", e => {
  semua = !semua;
  e.target.textContent = semua ? "Tampilkan yang akan datang saja" : "Tampilkan semua agenda";
  tampilAgenda();
});

tampilAgenda();