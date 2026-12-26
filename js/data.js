const dataKegiatan = [
  { id: 1, kategori: "Akademik", judul: "Psikologi UNIGA Malang Bekali Mahasiswa Teknik Regulasi Diri",                   gambar: "img/post1.jpg",   tanggal: "2026-11-19", lokasi: "Laboratorium Psikologi" },
  { id: 2, kategori: "Akademik", judul: "Mahasiswa Psikologi UNIGA Tingkatkan Kepemimpinan di DIPSI",                     gambar: "img/post2.jpeg",  tanggal: "2026-11-13", lokasi: "Aula FTI" },
  { id: 3, kategori: "Sosial", judul: "Edukasi Parenting Prodi Psikologi UNIGA di Aula Merjosari",                        gambar: "img/post3.jpg",   tanggal: "2026-10-21", lokasi: "Aula Kelurahan Merjosari" },
  { id: 4, kategori: "Sosial", judul: "APTISI IV Salurkan Sembako bagi Korban Gempa",                                     gambar: "img/post4.jpg",   tanggal: "2021-05-03", lokasi: "Ruang Rapat Anusapati" },
  { id: 5, kategori: "Sosial", judul: "Peringatan Nuzulul Quran, Uniga Malang Gelar Baksos dan Doa Bersama",              gambar: "img/post5.jpg",   tanggal: "2021-04-28", lokasi: "Universitas Gajayana Malang" },
  { id: 6, kategori: "Kampus", judul: "Universitas Gajayana Malang Siap Wujudkan Lulusan Terdepan dan Berkarakter",       gambar: "img/post6.jpg",   tanggal: "2021-05-20", lokasi: "Universitas Gajayana Malang" },
  { id: 7, kategori: "Kampus", judul: "Rektor Uniga Dukung dan Puji Komitmen Kapolresta Malang Kota Berantas Narkoba",    gambar: "img/post7.jpg",   tanggal: "2021-03-29", lokasi: "Universitas Gajayana Malang" },
  { id: 8, kategori: "Beasiswa", judul: "Magister Akuntansi Uniga Malang Berikan Beasiswa Penuh untuk Mahasiswa Baru",    gambar: "img/post8.jpg",   tanggal: "2021-03-22", lokasi: "Universitas Gajayana Malang" },
  { id: 9, kategori: "Beasiswa", judul: "Permudah Kuliah, Uniga Malang Siapkan Sederet Program Beasiswa",                 gambar: "img/post9.jpg",   tanggal: "2021-03-09", lokasi: "Universitas Gajayana Malang" },
  { id: 10, kategori: "Sosial", judul: "Olah Limbah Plastik, Mahasiswa Uniga Bantu Tingkatkan Perekonomian di Merjosari", gambar: "img/post10.jpg",  tanggal: "2020-12-03", lokasi: "Universitas Gajayana Malang" },
  { id: 11, kategori: "Beasiswa", judul: "Bantuan Pemkot Ringankan Beban Mahasiswa Universitas Gajayana Malang",          gambar: "img/post11.jpg",  tanggal: "2020-12-03", lokasi: "Fakultas Ilmu Sosial dan Budaya" },
  { id: 12, kategori: "Prestasi", judul: "Mahasiswa Papua di Uniga Rajin Cetak Prestasi",                                 gambar: "img/post12.jpg",  tanggal: "2019-08-21", lokasi: "Universitas Gajayana Malang" }
];

// GANTI tanggal, lokasi, dan deskripsi tiap kegiatan dengan data aslinya
dataKegiatan.forEach(k => {
  k.tanggal = k.tanggal || "2026-01-01";
  k.lokasi = k.lokasi || "Isi lokasi";
});