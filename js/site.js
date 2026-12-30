const root = document.documentElement;
const toggle = document.querySelector("#theme-toggle");
const systemDark = matchMedia("(prefers-color-scheme: dark)");

const isDark = () => (root.dataset.theme ?? (systemDark.matches ? "dark" : "light")) === "dark";
const labelToggle = () => {
  toggle.textContent = isDark() ? "Light mode" : "Dark mode";
};

toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  labelToggle();
});
systemDark.addEventListener("change", labelToggle);
labelToggle();

// Play gameplay clips only while they are on screen, and never for visitors who ask for less motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const clips = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  });
  document.querySelectorAll("video").forEach((video) => clips.observe(video));
}

// Scoundrel Deluxe is a download of over 100 MB, so it loads only when someone clicks play.
document.querySelectorAll(".player").forEach((player) => {
  player.addEventListener("click", () => {
    player.replaceChildren(player.querySelector("template").content);
    player.querySelector("iframe").focus();
  }, { once: true });
});
