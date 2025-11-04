// ======== Genre.js ========

let allFilms = [];

fetch("../data.json")
  .then(res => res.json())
  .then(data => {
    allFilms = data;
    const genres = [...new Set(data.map(f => f.genre))];
    const genreContainer = document.getElementById("genreContainer");

    genres.forEach(g => {
      const btn = document.createElement("button");
      btn.classList.add("genre-btn");
      btn.textContent = g;
      btn.addEventListener("click", () => showFilmsByGenre(g));
      genreContainer.appendChild(btn);
    });
  });

function showFilmsByGenre(genre) {
  const filmContainer = document.getElementById("filmContainer");
  filmContainer.innerHTML = "";
  allFilms.filter(f => f.genre === genre).forEach(film => {
    const card = document.createElement("div");
    card.classList.add("film-card");
    card.innerHTML = `
      <img src="${film.poster}" alt="${film.title}">
      <h4>${film.title}</h4>
      <p>${film.year}</p>
    `;
    filmContainer.appendChild(card);
  });
}
