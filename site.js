const player = document.querySelector("#player");
const video = player.querySelector("video");
const title = player.querySelector("#player-title");
const directLink = player.querySelector(".player-fallback a");
let activeCover;

document.querySelectorAll("[data-demo]").forEach((cover) => {
  cover.addEventListener("click", () => {
    const article = cover.closest("article");
    const source = `assets/${cover.dataset.demo}-demo.mp4?v=20261228`;
    activeCover = cover;
    title.textContent = article.querySelector("h3").textContent;
    directLink.href = source;
    video.poster = cover.querySelector("img").src;
    video.src = source;
    player.showModal();
    video.play().catch(() => {
      // The native video controls remain available if playback is blocked.
    });
  });
});

player.addEventListener("click", (event) => {
  if (event.target !== player) return;
  const rect = player.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right ||
    event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) player.close();
});

player.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
  activeCover?.focus();
});
