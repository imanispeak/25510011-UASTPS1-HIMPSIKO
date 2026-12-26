// urutan: jam, semester, kode, mata kuliah, sks, dosen, ruang
const risa = "Dr. Risa Juliadilla, S.Psi., M.Psi.";
const iksan = "Mohamad Iksan, S.Psi., M.A.";
const moersito = "Moersito Wimbo Wibowo, S.Psi., M.A.";
const jafar = "Moch Ja'far Sodiq, S.Psi., M.Psi.";
const awal = "Awaludin Ahya, S.Psi., M.Si.";
const dwi = "Dwi Yulis Susanto, S.Psi., M.M.";
const fadhilah = "Fadhilah, S.S., M.Pd.";

const jadwal = {
  Senin: [
    ["08.00 - 10.30", 1, "USA1102", "Pendidikan Kewarganegaraan", 3, "Dr. Jamal Abdul Nasir, S.E., M.M.", "118"],
    ["11.00 - 12.40", 1, "USA1109", "Pendidikan Pancasila", 2, "Drs. Suyarmanto, M.M.", "204"],
    ["13.00 - 14.40", 1, "SPC1108", "Aplikasi Komputer", 2, "Nyoman Susipta, S.T., M.M.", "LAB KOMP"],
    ["10.00 - 12.30", 3, "SPB1303", "Interview", 3, moersito, "123"],
    ["14.00 - 16.30", 3, "SPB1304", "Observasi", 3, iksan, "203"],
    ["08.00 - 09.40", 5, "SPB1507", "Psikologi Komunikasi Lintas Budaya", 2, iksan, "203"],
    ["09.40 - 12.10", 5, "SPB1504", "Psikologi Positif", 3, iksan, "203"],
    ["12.10 - 13.50", 5, "SPB1506", "Psikologi Kesulitan Belajar", 2, iksan, "203"]
  ],
  Selasa: [
    ["08.00 - 09.40", 1, "SPA1105", "Biopsychology", 2, "dr. Widayat Syamsul", "118"],
    ["10.00 - 11.40", 1, "SPA1107", "Filsafat Ilmu dan Manusia", 2, dwi, "123"],
    ["12.00 - 14.30", 1, "SPA1106", "History Psikologi", 3, jafar, "123"],
    ["10.00 - 12.30", 3, "SPB1307", "Psikologi Sosial II", 3, jafar, "203"],
    ["10.00 - 12.30", 3, "SPB1301", "Metodologi Penelitian Psikologi I", 3, awal, "203"],
    ["12.30 - 15.00", 3, "SPB1302", "Statistik II", 3, awal, "203"],
    ["12.00 - 12.50", 5, "SPB1510", "Kode Etik Psikologi", 1, risa, "205"],
    ["11.00 - 13.30", 7, "SPB1701", "Penyusunan dan Penulisan Skripsi", 3, moersito, "118"],
    ["13.30 - 15.10", 7, "SPC1703", "Pengembangan Kompetensi", 2, moersito, "118"]
  ],
  Rabu: [
    ["08.00 - 09.40", 1, "SPA1104", "Psikoantropologi", 2, jafar, "123"],
    ["12.00 - 13.50", 1, "USA1103", "Bahasa Indonesia", 2, "Dra. Retno Susilowati, M.Pd.", "204"],
    ["07.00 - 09.30", 3, "SPB1304", "Asesmen Kepribadian Non Proyektif", 3, risa, "205"],
    ["10.00 - 12.30", 3, "SPB1305", "Psikologi Perkembangan II", 3, awal, "118"],
    ["10.00 - 12.30", 5, "SPB1505", "Asesmen Minat dan Bakat (Aptitude Test)", 3, risa, "205"],
    ["13.00 - 15.30", 5, "SPB1501", "Konstruksi Alat Tes", 3, awal, "118"],
    ["13.00 - 14.40", 7, "SPC2706", "Psikologi Lingkungan", 2, risa, "205"]
  ],
  Kamis: [
    ["08.00 - 09.40", 5, "SPB1508", "Psikologi Manajemen dan Pengembangan SDM", 2, dwi, "123"],
    ["09.40 - 11.20", 5, "SPB1509", "Berpikir Kritis", 2, dwi, "123"],
    ["10.00 - 11.40", 5, "SPB1502", "Psikologi Klinis", 2, risa, "205"],
    ["10.00 - 11.40", 5, "SPC2707", "Modifikasi Perilaku", 2, jafar, "118"],
    ["11.20 - 13.00", 5, "SPB1503", "Psikoterapi", 2, dwi, "123"],
    ["08.00 - 09.40", 7, "SPB1709", "Psikologi Bermain", 2, risa, "205"],
    ["12.00 - 13.40", 7, "SPC3705", "Psikologi Bimbingan Karir di Sekolah", 2, moersito, "118"],
    ["13.40 - 15.20", 7, "SPC2710", "Psikologi Sekolah", 2, moersito, "118"]
  ],
  Jumat: [
    ["08.00 - 09.40", 1, "USA1101", "Pendidikan Agama Islam", 2, "Asbarin, S.Hum., M.Pd.", "123"],
    ["08.00 - 10.30", 3, "SPB1306", "Psikologi Kepribadian II", 3, awal, "205"],
    ["08.50 - 09.40", 5, "SPB1511", "Bahasa Inggris I", 1, fadhilah, "118"],
    ["08.00 - 08.50", 7, "SBP1711", "Bahasa Inggris II", 1, fadhilah, "118"]
  ]
};

document.getElementById("daftar-jadwal").innerHTML = Object.entries(jadwal).map(([hari, daftar]) => `
  <details>
    <summary>🗓️ ${hari}</summary>
    <div class="geser-tabel">
      <table>
        <thead><tr><th>Jam</th><th>Sem</th><th>Kode MK</th><th>Mata Kuliah</th><th>SKS</th><th>Dosen Pengampu</th><th>Ruang</th></tr></thead>
        <tbody>
          ${daftar.map(([jam, ...sisa]) => `<tr><td><span class="jam">${jam}</span></td>${sisa.map(isi => `<td>${isi}</td>`).join("")}</tr>`).join("")}
        </tbody>
      </table>
    </div>
  </details>
`).join("");