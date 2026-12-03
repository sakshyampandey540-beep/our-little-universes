const PIN = "0227";
const lockScreen = document.getElementById("lockScreen");
const site = document.getElementById("site");
document.getElementById("pinForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const entered = document.getElementById("pinInput").value;
  if (entered === PIN) {
    lockScreen.classList.add("hidden");
    site.classList.remove("hidden");
    sessionStorage.setItem("ourUniverseUnlocked", "yes");
  } else {
    document.getElementById("pinError").textContent = "That isn't our little key. Try again ♡";
    document.getElementById("pinInput").value = "";
  }
});
if (sessionStorage.getItem("ourUniverseUnlocked") === "yes") {
  lockScreen.classList.add("hidden");
  site.classList.remove("hidden");
}
const nav = document.getElementById("nav");
document.getElementById("menuToggle").addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.getElementById("heartButton").addEventListener("click", () => {
  document.getElementById("heartMessage").classList.toggle("show");
});
document.getElementById("letterButton").addEventListener("click", (event) => {
  const body = document.getElementById("letterBody");
  body.classList.toggle("collapsed");
  event.currentTarget.textContent = body.classList.contains("collapsed") ? "Open my letter ♡" : "Fold my letter ♡";
});
document.getElementById("surpriseButton").addEventListener("click", () => {
  document.getElementById("surpriseMessage").classList.toggle("show");
  document.getElementById("surpriseButton").textContent = "A little more love ♡";
});
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
document.querySelectorAll(".memory img").forEach(img => img.addEventListener("click", () => {
  lightboxImage.src = img.src;
  lightbox.classList.add("open");
}));
function closeLightbox(){ lightbox.classList.remove("open"); }
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });
