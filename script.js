
// COLOMONATI icy hero particles
document.addEventListener("DOMContentLoaded", () => {
  const field = document.querySelector(".ice-particles");
  if (!field || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (let n = 0; n < 12; n++) {
    const piece = document.createElement("i");
    piece.style.left = `${(n * 37 + 9) % 100}%`;
    piece.style.setProperty("--duration", `${3.2 + (n % 5) * 0.7}s`);
    piece.style.setProperty("--delay", `${-(n % 7) * 0.8}s`);
    piece.style.setProperty("--drift", `${(n % 2 ? 1 : -1) * (8 + n % 4 * 5)}px`);
    field.appendChild(piece);
  }
});
