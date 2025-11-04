// ======== Populer.js ========

fetch("../data.json")
    .then(res => res.json())
    .then(data => {
        const filmContainer = document.getElementById("filmContainer");
        // Urutkan berdasarkan rating / popularity (descending)
        const populer = data.sort((a,b)=>b.rating - a.rating).slice(0,20);

        populer.forEach(film => {
        const card = document.createElement("div");
        card.classList.add("film-card");
        card.innerHTML = `
            <img src="${film.poster}" alt="${film.title}">
            <h4>${film.title}</h4>
            <p>⭐ ${film.rating}</p>
        `;
        filmContainer.appendChild(card);
        });
    });
