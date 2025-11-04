// ======== Home.js ========

fetch("../data.json")
  .then(res => res.json())
  .then(data => {
    const filmContainer = document.getElementById("filmContainer");
    data.slice(0, 20).forEach(film => {
      const card = document.createElement("div");
      card.classList.add("film-card");
      card.innerHTML = `
        <img src="${film.poster}" alt="${film.title}">
        <h4>${film.title}</h4>
        <p>${film.genre} - ${film.year}</p>
      `;
      filmContainer.appendChild(card);
    });
  });
