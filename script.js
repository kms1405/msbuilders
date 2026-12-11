document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector(".menu");
  const nav = document.querySelector(".nav");
  const setMenu = open => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "✕" : "☰";
  };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", event => { if (event.target.closest("a")) setMenu(false); });

  const box = document.querySelector(".box");
  if (!box) return;
  const photos = [...document.querySelectorAll(".gallery figure")];
  const image = box.querySelector("img");
  let index = 0;
  const show = i => {
    index = (i + photos.length) % photos.length;
    const source = photos[index].querySelector("img");
    image.src = source.src;
    image.alt = source.alt;
    box.querySelector("p").textContent = photos[index].querySelector("figcaption").textContent;
  };
  photos.forEach((photo, i) => photo.querySelector("button").addEventListener("click", () => { show(i); box.showModal(); }));
  box.querySelector(".close").addEventListener("click", () => box.close());
  box.querySelector(".prev").addEventListener("click", () => show(index - 1));
  box.querySelector(".next").addEventListener("click", () => show(index + 1));
  box.addEventListener("click", event => { if (event.target === box) box.close(); });
  box.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
});
