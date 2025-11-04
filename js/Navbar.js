console.log("📂 Navbar.js dimulai...");

// Fungsi buka/tutup sidebar
function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  sidebar.classList.toggle("open");
}

function initSearchFeature() {
  console.log("🚀 initSearchFeature() dijalankan");

  const searchInput = document.getElementById("searchInput");
  const searchBtn = document.getElementById("searchBtn");
  const searchResults = document.getElementById("searchResults");

  if (!searchInput || !searchBtn || !searchResults) {
    console.error("❌ Elemen pencarian tidak ditemukan di DOM");
    return;
  }

  console.log("✅ Elemen pencarian ditemukan, memuat data.json...");

  let allMovies = [];

  fetch("../data.json")
    .then(res => res.json())
    .then(data => {
      allMovies = data;
      console.log("🎬 Data film berhasil dimuat:", data.length, "film ditemukan.");
    })
    .catch(err => console.error("❌ Gagal memuat data.json:", err));

  function doSearch() {
    console.log("🔎 Fungsi doSearch() dijalankan");
    const query = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = "";

    if (query === "") {
      searchResults.style.display = "none";
      return;
    }

    const filtered = allMovies.filter(movie =>
      movie.title.toLowerCase().includes(query) ||
      movie.genre.toLowerCase().includes(query) ||
      movie.year.toString().includes(query)
    );

    if (filtered.length === 0) {
      searchResults.innerHTML = "<div>Tidak ada hasil ditemukan</div>";
    } else {
      filtered.forEach(movie => {
        const div = document.createElement("div");
        div.textContent = `${movie.title} (${movie.year})`;
        searchResults.appendChild(div);
      });
    }

    searchResults.style.display = "block";
  }

  searchBtn.addEventListener("click", doSearch);
  searchInput.addEventListener("input", doSearch);

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box")) {
      searchResults.style.display = "none";
    }
  });
}

console.log("🧠 Memanggil initSearchFeature()...");
initSearchFeature();
