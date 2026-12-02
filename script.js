/* =====================================================
   DATA KARYA SISWA
   Ganti "nama", "judul", dan "link" sesuai data asli.
   Link bisa berupa folder lokal (contoh: "siswa/nama-siswa/index.html")
   atau alamat website (contoh: "https://budi.github.io/portofolio").
   ===================================================== */
const karya = [
  { nama: "Aisyah Rodiatul Mukmin", judul: "Judul Project", link: "siswa/aisyah-rodiatul-mukmin/beranda.html" },
  { nama: "Arwinda Nasution", judul: "Judul Project", link: "siswa/arwinda-nasution/index.html" },
  { nama: "Aura Humaira Putri", judul: "Judul Project", link: "siswa/aura-humaira-putri/index.html" },
  { nama: "Dimas Arrifqi Rio Saputra", judul: "Judul Project", link: "siswa/dimas-arrifqi-rio-saputra/desing/index.html" },
  { nama: "Hadi Ikhwana", judul: "Judul Project", link: "siswa/hadi-ikhwana/html/nama.html" },
  { nama: "Jercy Excel Ibra Fatahillah", judul: "Judul Project", link: "siswa/jercy-excel-ibra-fatahillah/index.html" },
  { nama: "Juana Selva Destyana", judul: "Judul Project", link: "siswa/juana-selva-destyana/index.html" },
  { nama: "Muhammad Fadli Al Manshur", judul: "Judul Project", link: "siswa/muhammad-fadli-al-manshur/FADLI_sas1/beranda.html" },
  { nama: "Muhammad Faiz Almanshuri", judul: "Judul Project", link: "siswa/muhammad-faiz-almanshuri/FADLI_sas1/beranda.html" },
  { nama: "Muhammad Jibril Ad-Dzikri", judul: "Judul Project", link: "siswa/muhammad-jibril-ad-dzikri/index.html" },
  { nama: "Nasuha Al Fatah", judul: "Judul Project", link: "siswa/nasuha-al-fatah/index.html" },
  { nama: "Royan Alfaqih", judul: "Judul Project", link: "siswa/royan-alfaqih/index.html" },
  { nama: "Salsa Putri Regina", judul: "Judul Project", link: "siswa/salsa-putri-regina/index.html" },
  { nama: "Syavina Putri Ramadhani", judul: "Judul Project", link: "siswa/syavina-putri-ramadhani/index.html" },
  { nama: "Wildan Junior", judul: "Judul Project", link: "siswa/wildan-junior/index.html" }
];

/* Pasangan warna untuk thumbnail tiap kartu */
const palet = [
  ["#3a49f5", "#7b86ff"], ["#ff6b8a", "#ffc83d"], ["#25cfa0", "#3a49f5"],
  ["#ffc83d", "#ff6b8a"], ["#161a33", "#3a49f5"], ["#7b86ff", "#25cfa0"]
];

const grid = document.getElementById("grid");
const searchInput = document.getElementById("searchInput");
const resultInfo = document.getElementById("resultInfo");
const emptyBox = document.getElementById("empty");
const resetBtn = document.getElementById("resetBtn");
const randomBtn = document.getElementById("randomBtn");
document.getElementById("totalCount").textContent = karya.length;

const panah = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

function escapeHtml(teks) {
  return teks.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function buatKartu(item, index) {
  const nomor = String(index + 1).padStart(2, "0");
  const [a, b] = palet[index % palet.length];
  const inisial = escapeHtml(item.nama.trim().charAt(0).toUpperCase() || "?");
  const nama = escapeHtml(item.nama);
  const judul = escapeHtml(item.judul);
  const link = escapeHtml(item.link);

  return `
    <article class="card" style="animation-delay:${Math.min(index * 40, 400)}ms">
      <a class="card-link" href="${link}" target="_blank" rel="noopener" aria-label="Buka karya ${judul} oleh ${nama}">
        <div class="shot" style="--a:${a};--b:${b}">
          <div class="chrome"><i></i><i></i><i></i></div>
          <div class="canvas">
            <span class="url-chip">${link}</span>
            <span class="initial" aria-hidden="true">${inisial}</span>
          </div>
        </div>
        <div class="plate">
          <div class="plate-top"><span class="no">Karya ${nomor}</span></div>
          <h3>${judul}</h3>
          <p class="by">${nama}</p>
          <span class="go">Buka karya ${panah}</span>
        </div>
      </a>
    </article>`;
}

function tampilkan(daftar) {
  grid.innerHTML = daftar.map(item => buatKartu(item, karya.indexOf(item))).join("");
  resultInfo.textContent = `Menampilkan ${daftar.length} dari ${karya.length} karya`;
  emptyBox.hidden = daftar.length > 0;
}

function cari() {
  const kata = searchInput.value.trim().toLowerCase();
  const hasil = karya.filter(k =>
    k.nama.toLowerCase().includes(kata) || k.judul.toLowerCase().includes(kata)
  );
  tampilkan(hasil);
}

searchInput.addEventListener("input", cari);
resetBtn.addEventListener("click", () => { searchInput.value = ""; cari(); searchInput.focus(); });
randomBtn.addEventListener("click", () => {
  const pilihan = karya[Math.floor(Math.random() * karya.length)];
  window.open(pilihan.link, "_blank", "noopener");
});

tampilkan(karya);
