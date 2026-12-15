/**
 * Script Interaksi untuk Website Presentasi Kelompok 01
 * Mendukung:
 * - Navigasi Mobile & Sticky Header
 * - Simulasi Live Data pada Mockup Kartu Proyek ECOSMART
 * - Toggle Ringkasan Proyek
 * - Modal Multi-File & Terminal Interaktif Python CLI (Live Preview)
 */

document.addEventListener("DOMContentLoaded", () => {
  try {
    // =========================================================================
    // 1. TAHUN OTOMATIS DI FOOTER
    // =========================================================================
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
      yearSpan.textContent = String(new Date().getFullYear());
    }

    // =========================================================================
    // 2. EFEK BAYANGAN HEADER SAAT DI-SCROLL
    // =========================================================================
    const siteHeader = document.getElementById("site-header");
    const handleHeaderScroll = () => {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // =========================================================================
    // 3. NAVIGASI MOBILE (HAMBURGER MENU)
    // =========================================================================
    const menuToggle = document.querySelector(".menu-toggle");
    const siteNav = document.getElementById("site-nav");
    const navLinks = document.querySelectorAll("[data-nav-link]");

    const toggleMobileMenu = (forceClose = false) => {
      if (!menuToggle || !siteNav) return;
      const isCurrentlyOpen = siteNav.classList.contains("is-open");
      const nextState = forceClose ? false : !isCurrentlyOpen;

      siteNav.classList.toggle("is-open", nextState);
      menuToggle.setAttribute("aria-expanded", String(nextState));
      menuToggle.setAttribute(
        "aria-label",
        nextState ? "Tutup navigasi" : "Buka navigasi"
      );
    };

    if (menuToggle && siteNav) {
      menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        toggleMobileMenu();
      });

      navLinks.forEach((link) => {
        link.addEventListener("click", () => toggleMobileMenu(true));
      });

      document.addEventListener("click", (e) => {
        if (
          siteNav.classList.contains("is-open") &&
          !siteNav.contains(e.target) &&
          !menuToggle.contains(e.target)
        ) {
          toggleMobileMenu(true);
        }
      });
    }

    // =========================================================================
    // 4. SIMULASI LIVE DATA PADA MOCKUP KARTU PROYEK
    // =========================================================================
    const ramUsageEl = document.getElementById("ram-usage");
    const procCountEl = document.getElementById("proc-count");
    if (ramUsageEl && procCountEl) {
      const sampleItems = [
        { label: "ORGANIK & ANORGANIK", pts: "15 PTS" },
        { label: "LOGAM · BERSIH", pts: "15 PTS" },
        { label: "KACA · BERSIH", pts: "12 PTS" },
        { label: "PLASTIK · KERING", pts: "10 PTS" },
        { label: "KERTAS · KERING", pts: "8 PTS" },
        { label: "ORGANIK · DAUN", pts: "5 PTS" }
      ];
      let sampleIdx = 0;
      setInterval(() => {
        sampleIdx = (sampleIdx + 1) % sampleItems.length;
        ramUsageEl.textContent = sampleItems[sampleIdx].label;
        procCountEl.textContent = sampleItems[sampleIdx].pts;
      }, 2400);
    }

    // =========================================================================
    // 5. TOGGLE RINGKASAN DETAIL PROYEK
    // =========================================================================
    const detailToggle = document.getElementById("detail-toggle");
    const projectExtra = document.getElementById("project-extra");

    if (detailToggle && projectExtra) {
      detailToggle.addEventListener("click", () => {
        const isExpanded = detailToggle.getAttribute("aria-expanded") === "true";
        const nextExpanded = !isExpanded;

        detailToggle.setAttribute("aria-expanded", String(nextExpanded));
        projectExtra.hidden = !nextExpanded;

        if (nextExpanded) {
          detailToggle.innerHTML = "Tutup ringkasan <span>－</span>";
          projectExtra.style.animation = "rise 0.35s ease both";
        } else {
          detailToggle.innerHTML = "Lihat ringkasan <span>＋</span>";
        }
      });
    }

    // =========================================================================
    // 6. DATA KODE PYTHON PROYEK KELOMPOK (ECOSMART)
    // =========================================================================
    const PROJECTS_DATA = {
      kelompok01: {
        title: "ECOSMART — Sistem Pemilahan Sampah",
        tag: "PYTHON CLI",
        previewType: "python-cli",
        files: [
          {
            name: "ecosmart.py",
            lang: "python",
            code: `# ==========================================
# ECOSMART
# Sistem Pemilahan Sampah dan Poin Daur Ulang
# ==========================================

# Himpunan jenis sampah
sampah_anorganik = {
    "plastik", "kertas", "kaca", "logam"
}

sampah_organik = {
    "daun", "sisa makanan", "kulit buah"
}

# Fungsi untuk menentukan poin setiap sampah
poin_sampah = {
    "plastik": 10,
    "kertas": 8,
    "kaca": 12,
    "logam": 15,
    "daun": 5,
    "sisa makanan": 5,
    "kulit buah": 5
}

# Variabel total poin
total_poin = 0

# Fungsi utama
def mulai_program():
    global total_poin

    print("\\n================================")
    print("       ECOSMART")
    print(" SISTEM PEMILAHAN SAMPAH")
    print("================================")

    print("\\nJenis sampah yang tersedia:")
    print("Plastik, Kertas, Kaca, Logam")
    print("Daun, Sisa Makanan, Kulit Buah")

    jenis = input("\\nMasukkan jenis sampah: ").lower().strip()

    # Pemeriksaan jenis sampah
    if jenis not in poin_sampah:
        print("\\nJenis sampah tidak ditemukan!")
        return

    # Memeriksa kondisi sampah
    bersih = input("Apakah sampah bersih? (ya/tidak): ").lower()
    kering = input("Apakah sampah kering? (ya/tidak): ").lower()

    # Logika Boolean
    if jenis in sampah_anorganik and bersih == "ya" and kering == "ya":
        status = "Layak didaur ulang"
        poin = poin_sampah[jenis]

    elif jenis in sampah_organik:
        status = "Masuk kategori sampah organik"
        poin = poin_sampah[jenis]

    else:
        status = "Perlu dibersihkan atau dikeringkan"
        poin = 0

    # Menghitung total poin
    total_poin += poin

    # Menampilkan hasil
    print("\\n---------- HASIL ----------")
    print("Jenis sampah :", jenis)
    print("Status       :", status)
    print("Poin         :", poin)
    print("Total poin   :", total_poin)
    print("---------------------------")


# Menu program
while True:
    print("\\n1. Mulai pemilahan sampah")
    print("2. Lihat total poin")
    print("3. Keluar")

    pilihan = input("\\nPilih menu (1-3): ")

    if pilihan == "1":
        mulai_program()

    elif pilihan == "2":
        print("\\nTotal poin terkumpul:", total_poin)

    elif pilihan == "3":
        print("\\nTerima kasih telah menjaga lingkungan!")
        print("Mari kurangi sampah dan jaga bumi.")
        break

    else:
        print("\\nPilihan tidak valid!")`
          }
        ]
      }
    };

    // =========================================================================
    // 7. KONTROL MODAL MULTI-FILE & SIMULATOR TERMINAL PYTHON INTERAKTIF
    // =========================================================================
    const codeModal = document.getElementById("code-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalProjectTag = document.getElementById("modal-project-tag");
    const modalCodeContent = document.getElementById("modal-code-content");
    const activeFilenameEl = document.getElementById("active-filename");
    const fileListTree = document.getElementById("file-list-tree");
    const modalPreviewContainer = document.getElementById("modal-preview-container");
    const copyCodeBtn = document.getElementById("copy-code-btn");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const panelCode = document.getElementById("panel-code");
    const panelPreview = document.getElementById("panel-preview");

    /**
     * Membangun terminal interaktif di browser yang mengeksekusi
     * alur program Python ECOSMART persis seperti di terminal asli
     */
    function mountPythonEcoSmartTerminal(container) {
      container.innerHTML = `
        <div class="py-terminal">
          <div class="py-terminal-bar">
            <span>python3 ecosmart.py — Interactive Console</span>
            <button type="button" class="py-reset-btn" id="py-reset-btn">↻ Jalankan Ulang</button>
          </div>
          <div class="py-terminal-output" id="py-output"></div>
          <form class="py-terminal-input-row" id="py-form" autocomplete="off">
            <span class="py-prompt" id="py-prompt">Pilih menu (1-3):</span>
            <input type="text" id="py-input" placeholder="Ketik jawaban lalu tekan Enter..." />
            <button type="submit">Kirim</button>
          </form>
        </div>
      `;

      const outputEl = container.querySelector("#py-output");
      const promptEl = container.querySelector("#py-prompt");
      const inputEl = container.querySelector("#py-input");
      const formEl = container.querySelector("#py-form");
      const resetBtn = container.querySelector("#py-reset-btn");

      const sampahAnorganik = new Set(["plastik", "kertas", "kaca", "logam"]);
      const sampahOrganik = new Set(["daun", "sisa makanan", "kulit buah"]);
      const poinSampah = {
        plastik: 10,
        kertas: 8,
        kaca: 12,
        logam: 15,
        daun: 5,
        "sisa makanan": 5,
        "kulit buah": 5
      };

      let totalPoin = 0;
      let step = "MENU"; // MENU | JENIS | BERSIH | KERING | DONE
      let tempJenis = "";
      let tempBersih = "";

      const appendLine = (text = "", cls = "") => {
        const div = document.createElement("div");
        if (cls) div.className = cls;
        div.textContent = text;
        outputEl.appendChild(div);
        outputEl.scrollTop = outputEl.scrollHeight;
      };

      const showMenu = () => {
        step = "MENU";
        appendLine("");
        appendLine("1. Mulai pemilahan sampah");
        appendLine("2. Lihat total poin");
        appendLine("3. Keluar");
        promptEl.textContent = "Pilih menu (1-3):";
      };

      const initSession = () => {
        outputEl.innerHTML = "";
        totalPoin = 0;
        inputEl.disabled = false;
        appendLine("$ python3 ecosmart.py", "py-cmd");
        showMenu();
      };

      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        if (step === "DONE") return;

        const rawVal = inputEl.value;
        const val = rawVal.toLowerCase().trim();
        appendLine(`${promptEl.textContent} ${rawVal}`, "py-echo");
        inputEl.value = "";

        if (step === "MENU") {
          if (val === "1") {
            appendLine("");
            appendLine("================================");
            appendLine("       ECOSMART");
            appendLine(" SISTEM PEMILAHAN SAMPAH");
            appendLine("================================");
            appendLine("");
            appendLine("Jenis sampah yang tersedia:");
            appendLine("Plastik, Kertas, Kaca, Logam");
            appendLine("Daun, Sisa Makanan, Kulit Buah");
            step = "JENIS";
            promptEl.textContent = "Masukkan jenis sampah:";
          } else if (val === "2") {
            appendLine("");
            appendLine(`Total poin terkumpul: ${totalPoin}`, "py-highlight");
            showMenu();
          } else if (val === "3") {
            appendLine("");
            appendLine("Terima kasih telah menjaga lingkungan!", "py-highlight");
            appendLine("Mari kurangi sampah dan jaga bumi.");
            appendLine("[Program selesai - klik 'Jalankan Ulang' untuk memulai lagi]", "py-muted");
            step = "DONE";
            promptEl.textContent = "Selesai";
            inputEl.disabled = true;
          } else {
            appendLine("");
            appendLine("Pilihan tidak valid!", "py-error");
            showMenu();
          }
        } else if (step === "JENIS") {
          if (!(val in poinSampah)) {
            appendLine("");
            appendLine("Jenis sampah tidak ditemukan!", "py-error");
            showMenu();
            return;
          }
          tempJenis = val;
          step = "BERSIH";
          promptEl.textContent = "Apakah sampah bersih? (ya/tidak):";
        } else if (step === "BERSIH") {
          tempBersih = val;
          step = "KERING";
          promptEl.textContent = "Apakah sampah kering? (ya/tidak):";
        } else if (step === "KERING") {
          const kering = val;
          let status = "";
          let poin = 0;

          if (sampahAnorganik.has(tempJenis) && tempBersih === "ya" && kering === "ya") {
            status = "Layak didaur ulang";
            poin = poinSampah[tempJenis];
          } else if (sampahOrganik.has(tempJenis)) {
            status = "Masuk kategori sampah organik";
            poin = poinSampah[tempJenis];
          } else {
            status = "Perlu dibersihkan atau dikeringkan";
            poin = 0;
          }

          totalPoin += poin;

          appendLine("");
          appendLine("---------- HASIL ----------", "py-highlight");
          appendLine(`Jenis sampah : ${tempJenis}`);
          appendLine(`Status       : ${status}`);
          appendLine(`Poin         : ${poin}`);
          appendLine(`Total poin   : ${totalPoin}`);
          appendLine("---------------------------", "py-highlight");

          showMenu();
        }
      });

      resetBtn.addEventListener("click", initSession);
      initSession();
    }

    function switchModalTab(targetTab) {
      tabButtons.forEach((btn) => {
        const isActive = btn.dataset.tab === targetTab;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      if (panelCode) panelCode.hidden = targetTab !== "code";
      if (panelPreview) panelPreview.hidden = targetTab !== "preview";

      if (targetTab === "preview") {
        const pyInput = document.getElementById("py-input");
        if (pyInput && !pyInput.disabled) {
          requestAnimationFrame(() => pyInput.focus());
        }
      }
    }

    function loadFileContent(fileObj) {
      if (modalCodeContent) modalCodeContent.textContent = fileObj.code;
      if (activeFilenameEl) activeFilenameEl.textContent = fileObj.name;

      const codePre = panelCode ? panelCode.querySelector("pre") : null;
      if (codePre) {
        codePre.scrollTop = 0;
        codePre.scrollLeft = 0;
      }

      document.querySelectorAll(".file-item").forEach((item) => {
        item.classList.toggle("is-active", item.dataset.filename === fileObj.name);
      });
    }

    function openProjectModal(projectId) {
      const data = PROJECTS_DATA[projectId];
      if (!data || !codeModal) return;

      if (modalTitle) modalTitle.textContent = data.title;
      if (modalProjectTag) modalProjectTag.textContent = data.tag;

      if (fileListTree) {
        fileListTree.innerHTML = "";
        data.files.forEach((file, index) => {
          const fileBtn = document.createElement("button");
          fileBtn.type = "button";
          fileBtn.className = `file-item ${index === 0 ? "is-active" : ""}`;
          fileBtn.dataset.filename = file.name;
          fileBtn.innerHTML = `
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            <span>${file.name}</span>
          `;
          fileBtn.addEventListener("click", () => loadFileContent(file));
          fileListTree.appendChild(fileBtn);
        });
      }

      if (data.files.length > 0) {
        loadFileContent(data.files[0]);
      }

      if (modalPreviewContainer) {
        mountPythonEcoSmartTerminal(modalPreviewContainer);
      }

      switchModalTab("code");
      codeModal.hidden = false;
      document.body.style.overflow = "hidden";

      const codePre = panelCode ? panelCode.querySelector("pre") : null;
      if (codePre) {
        requestAnimationFrame(() => {
          codePre.scrollTop = 0;
          codePre.scrollLeft = 0;
        });
      }
    }

    function closeProjectModal() {
      if (!codeModal) return;
      codeModal.hidden = true;
      document.body.style.overflow = "";
      if (modalPreviewContainer) modalPreviewContainer.innerHTML = "";
    }

    document.querySelectorAll(".view-code-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openProjectModal(btn.dataset.projectId);
      });
    });

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        switchModalTab(btn.dataset.tab);
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (codeModal && !codeModal.hidden) {
          closeProjectModal();
        } else if (siteNav && siteNav.classList.contains("is-open")) {
          toggleMobileMenu(true);
        }
      }
    });

    if (copyCodeBtn && modalCodeContent) {
      copyCodeBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(modalCodeContent.textContent);
          copyCodeBtn.textContent = "Tersalin ✓";
          setTimeout(() => {
            copyCodeBtn.textContent = "Salin kode";
          }, 2000);
        } catch {
          copyCodeBtn.textContent = "Gagal menyalin";
        }
      });
    }

    // =========================================================================
    // 8. ANIMASI KEMUNCULAN KARTU ANGGOTA SAAT DIGULIR
    // =========================================================================
    const memberCards = document.querySelectorAll(".member-card");
    if ("IntersectionObserver" in window && memberCards.length > 0) {
      memberCards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = `opacity 0.5s ease ${index * 0.08}s, transform 0.5s ease ${index * 0.08}s, border-color 0.2s`;
      });

      const cardObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target;
              target.style.opacity = "1";
              target.style.transform = "translateY(0)";
              setTimeout(() => {
                target.style.transform = "";
                target.style.transition = "";
              }, 650);
              observer.unobserve(target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );

      memberCards.forEach((card) => cardObserver.observe(card));
    }

    // =========================================================================
    // 9. INTERAKSI PARALAKS RINGAN PADA POSTER HERO
    // =========================================================================
    const heroVisual = document.querySelector(".hero-visual");
    const posterCenter = document.querySelector(".poster-center");
    const visualSticker = document.querySelector(".visual-sticker");

    if (heroVisual && posterCenter && window.matchMedia("(pointer: fine)").matches) {
      heroVisual.addEventListener("mousemove", (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;

        posterCenter.style.transition = "transform 0.1s ease-out";
        posterCenter.style.transform = `translate(calc(-50% + ${relX * 12}px), calc(-50% + ${relY * 12}px)) rotate(-5deg)`;

        if (visualSticker) {
          visualSticker.style.transition = "transform 0.1s ease-out";
          visualSticker.style.transform = `translate(${relX * -16}px, ${relY * -16}px) rotate(-8deg)`;
        }
      });

      heroVisual.addEventListener("mouseleave", () => {
        posterCenter.style.transition = "transform 0.4s ease";
        posterCenter.style.transform = "translate(-50%, -50%) rotate(-5deg)";

        if (visualSticker) {
          visualSticker.style.transition = "transform 0.4s ease";
          visualSticker.style.transform = "translate(0, 0) rotate(-8deg)";
        }
      });
    }
  } catch (error) {
    console.error("Terjadi kesalahan saat menginisialisasi script.js:", error);
  }
});