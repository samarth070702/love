function setTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");

    const label = document.getElementById("toggle_label");
    if (label) {
        label.textContent = isDark ? "Light" : "Dark";
    }
}

function createPlaceholderDataUri(label) {
    const safeLabel = (label || "Indian Saree").trim();
    const shortLabel = safeLabel.length > 32 ? safeLabel.slice(0, 32) + "..." : safeLabel;
    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="700" height="900" viewBox="0 0 700 900">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#b91c1c"/>
    </linearGradient>
  </defs>
  <rect width="700" height="900" fill="url(#g)"/>
  <rect x="35" y="35" width="630" height="830" rx="24" fill="rgba(255,255,255,0.15)" stroke="rgba(255,255,255,0.45)"/>
  <text x="50%" y="48%" text-anchor="middle" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="38" font-weight="700">Rangvastra</text>
  <text x="50%" y="55%" text-anchor="middle" fill="#fff7ed" font-family="Segoe UI, Arial, sans-serif" font-size="26">${shortLabel}</text>
</svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function toggleMode() {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
}

window.toggleMode = toggleMode;

document.addEventListener("DOMContentLoaded", function () {
    const savedTheme = localStorage.getItem("theme");
    setTheme(savedTheme === "dark");

    const searchBar = document.getElementById("searchBar");
    if (searchBar) {
        searchBar.addEventListener("input", function () {
            const searchValue = this.value.toLowerCase().trim();
            const allProducts = document.querySelectorAll(".box1");

            allProducts.forEach(function (item) {
                const productName = item.textContent.toLowerCase();
                item.style.display = productName.includes(searchValue) ? "flex" : "none";
            });
        });
    }

    const allImages = document.querySelectorAll(".box1 img");
    allImages.forEach(function (img) {
        img.loading = "lazy";
        img.referrerPolicy = "no-referrer";
        
        // Keep local image paths. If a source fails, try common extension fallback first.
        img.addEventListener("error", function () {
            if (!this.dataset.triedJpeg && this.src.endsWith(".jfif")) {
                this.dataset.triedJpeg = "1";
                this.src = this.src + ".jpeg";
                return;
            }
            this.src = createPlaceholderDataUri(this.alt || "Indian Saree");
        });

        img.addEventListener("mouseenter", function () {
            this.style.opacity = "1";
            this.style.transform = "scale(1.05)";
            this.style.transition = "transform 0.25s ease, opacity 0.25s ease";
        });

        img.addEventListener("mouseleave", function () {
            this.style.opacity = "0.88";
            this.style.transform = "scale(1)";
        });
    });
});
