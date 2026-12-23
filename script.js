const filterTabs = document.querySelectorAll(".filter-tab");
const tips = document.querySelectorAll(".tip-card");
const toast = document.querySelector(".toast");
let toastTimer;

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;
    tips.forEach((tip) => {
      tip.classList.toggle("hidden", filter !== "all" && tip.dataset.sport !== filter);
    });
  });
});

document.querySelectorAll(".add-bet").forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.classList.toggle("selected");
    toast.textContent = selected ? "Tip added to your bet slip" : "Tip removed from your bet slip";
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  });
});
