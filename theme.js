/**
 * Script Dark Theme (Non-Destructive)
 * Menambahkan tombol toggle tema secara otomatis ke dalam header
 * tanpa mengubah index.html maupun script.js asli.
 */

document.addEventListener("DOMContentLoaded", () => {
  try {
    const STORAGE_KEY = "kelompok01-theme";
    const root = document.documentElement;
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');

    // Menentukan tema awal: cek localStorage, jika belum ada ikuti preferensi OS
    const getInitialTheme = () => {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
      return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    };

    // Menerapkan tema ke elemen <html> dan memperbarui meta theme-color
    const applyTheme = (theme) => {
      root.setAttribute("data-theme", theme);
      localStorage.setItem(STORAGE_KEY, theme);

      if (metaThemeColor) {
        metaThemeColor.setAttribute(
          "content",
          theme === "dark" ? "#0f1512" : "#f5f7f2"
        );
      }

      if (toggleBtn) {
        const isDark = theme === "dark";
        toggleBtn.innerHTML = isDark ? "☀" : "☾";
        toggleBtn.setAttribute(
          "aria-label",
          isDark ? "Ubah ke tema terang" : "Ubah ke tema gelap"
        );
        toggleBtn.setAttribute(
          "title",
          isDark ? "Ubah ke tema terang" : "Ubah ke tema gelap"
        );
      }
    };

    // Membuat tombol toggle tema secara dinamis
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "theme-toggle-btn";
    toggleBtn.id = "theme-toggle-btn";

    // Menyisipkan tombol ke dalam header (di samping navigasi)
    const headerInner = document.querySelector(".header-inner");
    const menuToggle = document.querySelector(".menu-toggle");

    if (headerInner) {
      if (menuToggle) {
        // Pada mobile, letakkan di sebelah kiri tombol hamburger
        headerInner.insertBefore(toggleBtn, menuToggle);
      } else {
        headerInner.appendChild(toggleBtn);
      }
    }

    // Event klik untuk mengganti tema
    toggleBtn.addEventListener("click", () => {
      const currentTheme = root.getAttribute("data-theme") || "light";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });

    // Terapkan tema awal saat halaman dimuat
    applyTheme(getInitialTheme());

    // Menambahkan tombol "Lihat proyek" ke dalam grup tombol hero secara dinamis
    const heroCtaGroup = document.querySelector(".hero-cta-group");
    if (heroCtaGroup && !document.getElementById("hero-project-link")) {
      const projectLink = document.createElement("a");
      projectLink.id = "hero-project-link";
      projectLink.className = "text-link";
      projectLink.href = "#project";
      projectLink.innerHTML = 'Lihat proyek <span>↓</span>';

      // Sisipkan setelah tombol "Tentang Python" (sebelum "Kenali anggota")
      const membersLink = heroCtaGroup.querySelector('a[href="#members"]');
      if (membersLink) {
        heroCtaGroup.insertBefore(projectLink, membersLink);
      } else {
        heroCtaGroup.appendChild(projectLink);
      }
    }
  } catch (error) {
    console.error("Gagal menginisialisasi dark-theme.js:", error);
  }
});