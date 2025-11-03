const container = document.getElementById("favorites-container");
const clearBtn = document.getElementById("clear-favorites");
function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    container.innerHTML = "<p>Aucun favori pour le moment </p>";
    return;
  }

  favorites.forEach(animal => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = animal.image;
    img.alt = animal.name;

    const desc = document.createElement("p");
    desc.textContent = `${animal.name} – ${animal.species}`;

    card.append(img, desc);
    container.appendChild(card);
  });
}

clearBtn.addEventListener("click", () => {
  localStorage.removeItem("favorites");
  container.innerHTML = "<p>Favoris supprimés 🗑️</p>";
});
loadFavorites();
