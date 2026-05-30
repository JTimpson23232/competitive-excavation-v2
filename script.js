const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const filterButtons = document.querySelectorAll("[data-filter]");
const projects = document.querySelectorAll(".project");
const estimateForm = document.querySelector(".estimate");

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

menuToggle?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("menu-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    projects.forEach((project) => {
      const shouldShow = filter === "all" || project.dataset.category === filter;
      project.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

estimateForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = estimateForm.querySelector("button");
  const original = button.innerHTML;

  button.innerHTML = '<i data-lucide="check"></i> Request ready';
  refreshIcons();

  setTimeout(() => {
    button.innerHTML = original;
    refreshIcons();
  }, 2200);
});

window.addEventListener("load", refreshIcons);
