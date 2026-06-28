const CARS = [
  {
    id: "rolls-royce-phantom",
    name: "Rolls-Royce Phantom",
    brand: "Rolls-Royce",
    price: 460000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Rolls-Royce_Phantom_VIII_%28cropped%29.jpg/640px-Rolls-Royce_Phantom_VIII_%28cropped%29.jpg",
  },
  {
    id: "ferrari-296-gtb",
    name: "Ferrari 296 GTB",
    brand: "Ferrari",
    price: 338000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Ferrari_488_GTB_%286869426331%29.jpg/640px-Ferrari_488_GTB_%286869426331%29.jpg",
  },
  {
    id: "lamborghini-huracan",
    name: "Lamborghini Huracán",
    brand: "Lamborghini",
    price: 274000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Lamborghini_Aventador_Super_Veloce.JPG/640px-Lamborghini_Aventador_Super_Veloce.JPG",
  },
  {
    id: "bentley-continental-gt",
    name: "Bentley Continental GT",
    brand: "Bentley",
    price: 245000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Bentley_Continental_GT_I_%282016%29_front.jpg/640px-Bentley_Continental_GT_I_%282016%29_front.jpg",
  },
  {
    id: "porsche-911-turbo-s",
    name: "Porsche 911 Turbo S",
    brand: "Porsche",
    price: 230000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Porsche_911_Turbo_S_%28992%29_front.jpg/640px-Porsche_911_Turbo_S_%28992%29_front.jpg",
  },
  {
    id: "mercedes-amg-gt",
    name: "Mercedes-AMG GT 63 S",
    brand: "Mercedes-Benz",
    price: 185000,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Mercedes-Benz_AMG_GT_63_S_4MAT%2B%2B_4-Door_Coup%C3%A9_%28C190%29_1X7A0231.jpg/640px-Mercedes-Benz_AMG_GT_63_S_4MAT%2B%2B_4-Door_Coup%C3%A9_%28C190%29_1X7A0231.jpg",
  },
];

const balanceEl = document.getElementById("balance");
const shopGrid = document.getElementById("shopGrid");
const toastEl = document.getElementById("toast");

let toastTimer;

function showToast(message, isError) {
  toastEl.textContent = message;
  toastEl.className = "toast" + (isError ? " toast--error" : "");
  toastEl.hidden = false;

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2600);
}

function bumpBalance() {
  balanceEl.classList.remove("bump");
  void balanceEl.offsetWidth;
  balanceEl.classList.add("bump");
}

function renderCars() {
  const owned = getOwnedCars();
  const balance = getBalance();

  shopGrid.innerHTML = CARS.map((car) => {
    const isOwned = owned.includes(car.id);
    const canAfford = balance >= car.price;

    return `
      <article class="car-card${isOwned ? " car-card--owned" : ""}">
        <div class="car-image-wrap">
          <img class="car-image" src="${car.image}" alt="${car.name}" loading="lazy">
          ${isOwned ? '<span class="owned-badge">Owned</span>' : ""}
        </div>
        <div class="car-info">
          <p class="car-brand">${car.brand}</p>
          <h2 class="car-name">${car.name}</h2>
          <p class="car-price">${formatMoney(car.price)}</p>
          <button
            class="buy-btn"
            type="button"
            data-id="${car.id}"
            ${isOwned ? "disabled" : ""}
          >
            ${isOwned ? "In Garage" : canAfford ? "Buy Now" : "Not Enough Funds"}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

function buyCar(carId) {
  const car = CARS.find((item) => item.id === carId);
  if (!car) return;

  const owned = getOwnedCars();
  if (owned.includes(carId)) return;

  const balance = getBalance();
  if (balance < car.price) {
    showToast("Not enough balance. Go work some more!", true);
    return;
  }

  setBalance(balance - car.price);
  addOwnedCar(carId);
  updateBalanceDisplay(balanceEl);
  bumpBalance();
  showToast(`You bought the ${car.name}!`);
  renderCars();
}

updateBalanceDisplay(balanceEl);
renderCars();

shopGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".buy-btn");
  if (!button || button.disabled) return;
  buyCar(button.dataset.id);
});
