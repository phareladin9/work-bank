const BALANCE_KEY = "workBankBalance";
const OWNED_KEY = "workBankOwnedCars";

function getBalance() {
  return Number(localStorage.getItem(BALANCE_KEY) || 0);
}

function setBalance(amount) {
  localStorage.setItem(BALANCE_KEY, String(amount));
}

function getOwnedCars() {
  try {
    return JSON.parse(localStorage.getItem(OWNED_KEY) || "[]");
  } catch {
    return [];
  }
}

function addOwnedCar(carId) {
  const owned = getOwnedCars();
  if (!owned.includes(carId)) {
    owned.push(carId);
    localStorage.setItem(OWNED_KEY, JSON.stringify(owned));
  }
}

function formatMoney(amount) {
  return "$" + amount.toLocaleString("en-US");
}

function updateBalanceDisplay(el) {
  if (el) {
    el.textContent = formatMoney(getBalance());
  }
}
