const form = document.getElementById("form-kontak");

form.addEventListener("submit", e => {
  e.preventDefault();
  let valid = true;
  ["nama", "email", "pesan"].forEach(id => {
    const nilai = document.getElementById(id).value.trim();
    let galat = "";
    if (!nilai) galat = "Wajib diisi";
    else if (id === "email" && !/^\S+@\S+\.\S+$/.test(nilai)) galat = "Format email salah";
    document.getElementById("err-" + id).textContent = galat;
    if (galat) valid = false;
  });
  document.getElementById("sukses").textContent = valid ? "Pesan Telah Terkirim." : "";
  if (valid) form.reset();
});