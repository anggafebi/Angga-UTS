// ======== Tahun.js ========

let allMovies = [];

fetch("../data.json")
  .then(res => res.json())
  .then(data => {
    allMovies = data;
    const years = [...new Set(data.map(f => f.year))].sort((a,b)=>b-a);
    const yearContainer = document.getElementById("yearContainer");

    years.forEach(y => {
      const btn = document.createElement("button");
      btn.classList.add("year-btn");
      btn.textContent = y;
      btn.addEventListener("click", () => showFilmsByYear(y));
      yearContainer.appendChild(btn);
    });
  });

function showFilmsByYear(year) {
  const filmContainer = document.getElementById("filmContainer");
  filmContainer.innerHTML = "";
  allMovies.filter(f => f.year === year).forEach(film => {
    const card = document.createElement("div");
    card.classList.add("film-card");
    card.innerHTML = `
      <img src="${film.poster}" alt="${film.title}">
      <h4>${film.title}</h4>
      <p>${film.genre} - ${film.year}</p>
    `;
    filmContainer.appendChild(card);
  });
}
