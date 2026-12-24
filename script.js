document.addEventListener("DOMContentLoaded", () => {
    const progressBar = document.getElementById("progressBar");
    const backToTopBtn = document.getElementById("backToTop");
    const searchInput = document.getElementById("searchInput");
    const toggleAllBtn = document.getElementById("toggleAllBtn");
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const printBtn = document.getElementById("printBtn");
    const resultStatus = document.getElementById("resultStatus");

    const sections = Array.from(document.querySelectorAll(".report-section"));
    const sectionHeaders = Array.from(document.querySelectorAll(".section-header"));
    const countryButtons = Array.from(document.querySelectorAll(".seg-btn"));
    const categoryChips = Array.from(document.querySelectorAll(".chip"));

    let activeCategory = "all";
    let allExpanded = true;

    // 1. Reading progress bar & Back-to-top button
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressBar.style.width = `${percent}%`;

        backToTopBtn.classList.toggle("visible", scrollTop > 350);
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // 2. Accordion toggle per section
    sectionHeaders.forEach((header) => {
        header.addEventListener("click", () => {
            const expanded = header.getAttribute("aria-expanded") === "true";
            const body = header.nextElementSibling;
            header.setAttribute("aria-expanded", String(!expanded));
            body.classList.toggle("collapsed", expanded);
        });
    });

    // 3. Expand / Collapse All
    toggleAllBtn.addEventListener("click", () => {
        allExpanded = !allExpanded;
        sectionHeaders.forEach((header) => {
            header.setAttribute("aria-expanded", String(allExpanded));
            header.nextElementSibling.classList.toggle("collapsed", !allExpanded);
        });
        toggleAllBtn.textContent = allExpanded ? "Collapse All" : "Expand All";
    });

    // 4. Country focus toggle (Both / Turkey Only / Ethiopia Only)
    countryButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            countryButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            const mode = btn.dataset.country;
            document.body.classList.remove("view-turkey", "view-ethiopia");
            if (mode === "turkey") {
                document.body.classList.add("view-turkey");
            } else if (mode === "ethiopia") {
                document.body.classList.add("view-ethiopia");
            }
        });
    });

    // 5. Combined Category & Search filtering
    function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        sections.forEach((section) => {
            const cat = section.dataset.category || "all";
            const matchesCategory = activeCategory === "all" || cat === activeCategory || cat === "all";
            const matchesSearch = !query || section.textContent.toLowerCase().includes(query);

            const isVisible = matchesCategory && matchesSearch;
            section.classList.toggle("hidden-by-filter", !isVisible);
            if (isVisible) visibleCount += 1;
        });

        if (query || activeCategory !== "all") {
            resultStatus.textContent = `Showing ${visibleCount} of ${sections.length} sections.`;
        } else {
            resultStatus.textContent = "";
        }
    }

    categoryChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            categoryChips.forEach((c) => c.classList.remove("active"));
            chip.classList.add("active");
            activeCategory = chip.dataset.filter;
            applyFilters();
        });
    });

    searchInput.addEventListener("input", applyFilters);

    // 6. Dark / Light Theme toggle
    themeToggleBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
    });

    // 7. Print / Export PDF
    printBtn.addEventListener("click", () => {
        window.print();
    });
});
