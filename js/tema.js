const tombolTema = document.getElementById("tombol-tema");

function pakaiTema(tema) {
  document.documentElement.dataset.theme = tema;
  tombolTema.textContent = tema === "gelap" ? "☀️" : "🌙";
  localStorage.setItem("tema", tema);
}

tombolTema.addEventListener("click", () => {
  pakaiTema(document.documentElement.dataset.theme === "gelap" ? "terang" : "gelap");
});

pakaiTema(localStorage.getItem("tema") || "terang");