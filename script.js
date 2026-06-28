const REWARD = 2500;

const balanceEl = document.getElementById("balance");
const workBtn = document.getElementById("workBtn");
const floatLayer = document.getElementById("floatLayer");

updateBalanceDisplay(balanceEl);

function spawnFloatIcon(x, y) {
  const icon = document.createElement("span");
  icon.className = "float-icon";
  icon.textContent = "+2500";
  icon.style.left = `${x}px`;
  icon.style.top = `${y}px`;
  floatLayer.appendChild(icon);

  icon.addEventListener("animationend", () => icon.remove());
}

function bumpBalance() {
  balanceEl.classList.remove("bump");
  void balanceEl.offsetWidth;
  balanceEl.classList.add("bump");
}

workBtn.addEventListener("click", () => {
  const balance = getBalance() + REWARD;
  setBalance(balance);
  updateBalanceDisplay(balanceEl);
  bumpBalance();

  const rect = workBtn.getBoundingClientRect();
  const offsetX = (Math.random() - 0.5) * 40;
  const x = rect.left + rect.width / 2 + offsetX;
  const y = rect.top - 10;

  spawnFloatIcon(x, y);
});
