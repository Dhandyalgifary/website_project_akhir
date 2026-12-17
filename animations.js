/**
 * Script Animasi Tambahan Lengkap (File Terpisah)
 * Fitur:
 * 1. Kursor kustom dengan trailing ring & efek hover (Desktop only)
 * 2. Efek gelombang (ripple) & percikan partikel (spark) saat klik
 * 3. Scroll Progress Bar di bagian atas layar
 * 4. Scroll Reveal pada judul, kartu python, kartu proyek, dan kontak
 * 5. Efek Magnetic pada tombol utama, tombol tema & tombol proyek (Desktop only)
 * 6. Efek Tilt 3D ringan pada kartu python, kartu anggota & kartu proyek (Desktop only)
 * 7. Animasi putar singkat saat tombol toggle tema diklik
 *
 * Tidak mengubah logika apa pun dari script.js asli.
 */

document.addEventListener("DOMContentLoaded", () => {
  try {
    // Memeriksa preferensi aksesibilitas pengguna terkait pengurangan gerakan
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    // Mendeteksi apakah perangkat menggunakan pointer presisi (mouse/trackpad)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    // =========================================================================
    // 1. KURSOR KUSTOM (HANYA UNTUK PERANGKAT MOUSE / DESKTOP)
    // =========================================================================
    let cursorDot = null;
    let cursorRing = null;

    if (isFinePointer) {
      document.body.classList.add("has-custom-cursor");

      // Membuat elemen titik utama kursor
      cursorDot = document.createElement("div");
      cursorDot.className = "custom-cursor-dot";
      cursorDot.setAttribute("aria-hidden", "true");

      // Membuat elemen cincin luar kursor dengan efek trailing
      cursorRing = document.createElement("div");
      cursorRing.className = "custom-cursor-ring";
      cursorRing.setAttribute("aria-hidden", "true");

      document.body.appendChild(cursorRing);
      document.body.appendChild(cursorDot);

      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let isVisible = false;

      // Memperbarui posisi titik kursor secara langsung saat mouse bergerak
      document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!isVisible) {
          isVisible = true;
          ringX = mouseX;
          ringY = mouseY;
          cursorDot.classList.add("is-visible");
          cursorRing.classList.add("is-visible");
        }

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
      });

      // Menyembunyikan kursor saat keluar dari area jendela browser
      document.addEventListener("mouseleave", () => {
        isVisible = false;
        cursorDot.classList.remove("is-visible");
        cursorRing.classList.remove("is-visible");
      });

      // Menganimasikan cincin kursor secara mulus menggunakan requestAnimationFrame
      const animateRing = () => {
        const ease = 0.16;
        ringX += (mouseX - ringX) * ease;
        ringY += (mouseY - ringY) * ease;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateRing);
      };
      requestAnimationFrame(animateRing);

      // Menambahkan status hover pada elemen interaktif dan kartu
      const interactiveSelector =
        "a, button, input, .python-card, .member-card, .project-visual-card, .file-item";

      document.addEventListener("mouseover", (e) => {
        if (e.target.closest(interactiveSelector)) {
          cursorDot.classList.add("is-hovering");
          cursorRing.classList.add("is-hovering");
        }
      });

      document.addEventListener("mouseout", (e) => {
        if (e.target.closest(interactiveSelector)) {
          cursorDot.classList.remove("is-hovering");
          cursorRing.classList.remove("is-hovering");
        }
      });

      // Memberikan respons visual saat tombol mouse ditekan dan dilepas
      document.addEventListener("mousedown", () => {
        cursorRing.classList.add("is-clicking");
      });

      document.addEventListener("mouseup", () => {
        cursorRing.classList.remove("is-clicking");
      });
    }

    // =========================================================================
    // 2. EFEK KLIK (RIPPLE + PERCIKAN PARTIKEL)
    // =========================================================================
    const sparkColors = ["#c5ef69", "#375df5", "#fa7056", "#17221d"];

    document.addEventListener("click", (e) => {
      const x = e.clientX;
      const y = e.clientY;

      // Membuat gelombang ripple pada koordinat klik
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.setAttribute("aria-hidden", "true");
      document.body.appendChild(ripple);

      ripple.addEventListener("animationend", () => {
        ripple.remove();
      });

      // Membuat percikan partikel kecil menyebar melingkar dari titik klik
      const sparkCount = 6;
      for (let i = 0; i < sparkCount; i++) {
        const spark = document.createElement("span");
        spark.className = "click-spark";
        spark.setAttribute("aria-hidden", "true");

        const angle = (Math.PI * 2 * i) / sparkCount + Math.random() * 0.4;
        const distance = 22 + Math.random() * 20;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.backgroundColor = sparkColors[i % sparkColors.length];
        spark.style.setProperty("--tx", `${tx}px`);
        spark.style.setProperty("--ty", `${ty}px`);

        document.body.appendChild(spark);

        spark.addEventListener("animationend", () => {
          spark.remove();
        });
      }
    });

    // =========================================================================
    // 3. SCROLL PROGRESS BAR
    // =========================================================================
    const progressBar = document.createElement("div");
    progressBar.className = "scroll-progress-bar";
    progressBar.setAttribute("aria-hidden", "true");
    document.body.appendChild(progressBar);

    // Menghitung persentase guliran halaman untuk memperbarui lebar progress bar
    const updateProgressBar = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    };

    window.addEventListener("scroll", updateProgressBar, { passive: true });
    updateProgressBar();

    // =========================================================================
    // 4. SCROLL REVEAL (MUNCUL HALUS SAAT DIGULIR)
    // =========================================================================
    const revealTargets = document.querySelectorAll(
      ".section-heading, .python-card, .project-art, .project-info, .members-heading, .contact-inner"
    );

    if ("IntersectionObserver" in window && revealTargets.length > 0) {
      revealTargets.forEach((el) => el.classList.add("reveal-item"));

      // Mengamati elemen agar muncul secara halus saat memasuki viewport
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    }

    // =========================================================================
    // 5. EFEK MAGNETIC PADA TOMBOL UTAMA (DESKTOP ONLY)
    // =========================================================================
    if (isFinePointer) {
      const magneticSelector =
        ".btn-primary, .nav-contact, .text-link, .theme-toggle-btn, #hero-project-link";

      // Menggunakan event delegation agar tombol dinamis (theme & proyek) ikut terkena efek
      let activeMagneticEl = null;

      document.addEventListener("mousemove", (e) => {
        const target = e.target.closest(magneticSelector);

        if (activeMagneticEl && activeMagneticEl !== target) {
          activeMagneticEl.style.transition =
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
          activeMagneticEl.style.transform = "";
          activeMagneticEl = null;
        }

        if (target) {
          activeMagneticEl = target;
          const rect = target.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);

          // Tarikan lebih terasa untuk tombol tema (kecil) dan link proyek
          const strength = target.matches(".theme-toggle-btn, #hero-project-link")
            ? 0.38
            : 0.22;

          target.style.setProperty("transition", "transform 0.12s ease-out", "important");
          target.style.transform = `translate(${relX * strength}px, ${relY * strength}px)`;
        }
      });

      document.addEventListener("mouseleave", () => {
        if (activeMagneticEl) {
          activeMagneticEl.style.transition =
            "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)";
          activeMagneticEl.style.transform = "";
          activeMagneticEl = null;
        }
      });
    }

    // Animasi putar singkat saat tombol toggle tema diklik
    document.addEventListener("click", (e) => {
      const themeBtn = e.target.closest(".theme-toggle-btn");
      if (themeBtn) {
        themeBtn.classList.remove("is-spinning");
        void themeBtn.offsetWidth; // trigger reflow agar animasi bisa diulang
        themeBtn.classList.add("is-spinning");
      }
    });

    // =========================================================================
    // 6. EFEK TILT 3D RINGAN PADA KARTU PYTHON, ANGGOTA & PROYEK (DESKTOP ONLY)
    // =========================================================================
    if (isFinePointer) {
      const tiltCards = document.querySelectorAll(
        ".python-card, .member-card, .project-visual-card"
      );

      tiltCards.forEach((card) => {
        // Menghitung sudut kemiringan 3D berdasarkan posisi kursor pada kartu
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;

          const rotateX = y * -8;
          const rotateY = x * 8;

          card.style.transition = "transform 0.1s ease-out";
          card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        // Mereset kemiringan kartu saat kursor meninggalkan area kartu
        card.addEventListener("mouseleave", () => {
          card.style.transition =
            "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
          card.style.transform = "";
        });
      });
    }
  } catch (error) {
    console.error("Terjadi kesalahan pada animations.js:", error);
  }
});
