/* LOADER */

const loader = document.getElementById("loader");

window.addEventListener("load", () => {

  setTimeout(() => {

    loader.style.display = "none";

  }, 1500);

});

/* MODAL */

const openModal =
document.getElementById("openModal");

const overlay =
document.getElementById("overlay");

const closeModal =
document.getElementById("closeModal");

const modal =
document.querySelector(".modal");

openModal.addEventListener("click", () => {

  overlay.classList.add("show");

});

closeModal.addEventListener("click", () => {

  overlay.classList.remove("show");

});

/* OUTSIDE CLICK */

overlay.addEventListener("click", (e) => {

  if(!modal.contains(e.target)){

    overlay.classList.remove("show");

  }

});

/* ESC KEY */

document.addEventListener("keydown", (e) => {

  if(e.key === "Escape"){

    overlay.classList.remove("show");

  }

});

/* DARK MODE */

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});

/* FORM */

const form =
document.getElementById("animeForm");

const toast =
document.getElementById("toast");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 2500);

});