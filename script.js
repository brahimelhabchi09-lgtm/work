const main = document.createElement("main");
main.classList.add("card");

const img = document.createElement("img");
img.id = "animal-image";
img.alt = "Image de l'animal";

const desc = document.createElement("p");
desc.id = "animal-description";

const btnContainer = document.createElement("div");
btnContainer.classList.add("buttons");

const dislikeBtn = document.createElement("button");
dislikeBtn.id = "dislike";
dislikeBtn.textContent = "❌";

const likeBtn = document.createElement("button");
likeBtn.id = "like";
likeBtn.textContent = "❤️";

btnContainer.append(dislikeBtn, likeBtn);
main.append(img, desc, btnContainer);
document.body.appendChild(main);

let currentDog = null;

async function fetchDog() {
  try {
    const res = await fetch("https://dog.ceo/api/breeds/image/random");
    const data = await res.json();

    currentDog = {
      name : randomName(),
      species: "Chien ",
      image: data.message
    };

    showDog();
  } catch (err) {
    desc.textContent = "Pas d'images";
  }
}

function showDog() {
  img.src = currentDog.image;
  desc.textContent = `${currentDog.name} – ${currentDog.species}`;
}
 function saveToLocalStorage(dog) {
 const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
   favorites.push(dog);
  localStorage.setItem("favorites", JSON.stringify(favorites));
 }
function randomName() {
  const names = ["Luna", "Rex", "Bella", "Rocky", "Toby", "Nala", "Milo"];
  return names[Math.floor(Math.random() * names.length)];
}

likeBtn.addEventListener("click", () => {
  if (currentDog) saveToLocalStorage(currentDog);
  fetchDog();
});

dislikeBtn.addEventListener("click", fetchDog);

fetchDog();
