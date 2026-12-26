const wadah = document.getElementById("daftar-kegiatan");
const cari = document.getElementById("cari");
const filter = document.getElementById("filter");

function formatTanggal(tanggal) {
  return new Date(tanggal + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function tampil(daftar) {
  if (daftar.length === 0) {
    wadah.innerHTML = "<p>Kegiatan tidak ditemukan. Coba kata kunci lain.</p>";
    return;
  }
  wadah.innerHTML = daftar.map(k => `
    <article class="kartu post">
      <div class="foto">
        <img src="${k.gambar}" alt="${k.judul}">
        <span class="label">${k.kategori}</span>
      </div>
      <div class="isi">
       <h3><button type="button" class="judul" data-id="${k.id}">${k.judul}</button></h3>
        <div class="meta">
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <path d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            ${formatTanggal(k.tanggal)}
          </span>
          <span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            ${k.lokasi}
          </span>
        </div>
      </div>
    </article>
  `).join("");
}

function saring() {
  const kata = cari.value.toLowerCase().trim();
  tampil(dataKegiatan.filter(k =>
    k.judul.toLowerCase().includes(kata) &&
    (filter.value === "Semua" || k.kategori === filter.value)
  ));
}

cari.addEventListener("input", saring);
filter.addEventListener("change", saring);

tampil(dataKegiatan);

wadah.addEventListener("click", e => {
  const tombol = e.target.closest("button[data-id]");
  if (!tombol) return;
  const k = dataKegiatan.find(x => x.id == tombol.dataset.id);
  document.getElementById("isi-detail").innerHTML = `
    <h3>${k.judul}</h3>
    <p>${formatTanggal(k.tanggal)} · ${k.lokasi}</p>
    <p>${k.deskripsi || "Kegiatan kategori " + k.kategori + " di " + k.lokasi + "."}</p>`;
  document.getElementById("detail").showModal();
});