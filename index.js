const containerEl = document.querySelector(".container");

const leftEL = document.querySelector(".left");
const rightEl = document.querySelector(".right");

leftEL.addEventListener("mouseenter", () => {
  containerEl.classList.add("active-left");
});

leftEL.addEventListener("mouseleave", () => {
  containerEl.classList.remove("active-left");
});

rightEl.addEventListener("mouseenter", () => {
  containerEl.classList.add("active-right");
});

rightEl.addEventListener("mouseleave", () => {
  containerEl.classList.remove("active-right");
});
