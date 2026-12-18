/* ==========================================
   EDUCATIONAL TOUR PORTFOLIO
   DARYL DAWN D. CALUNIA
   Theme: "Sun & Sea" travel journal
   Interactions: navigation, scroll spy,
   reveal animations, gallery filters, lightbox
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* ======================================
       MOBILE NAVIGATION
    ====================================== */

    const navToggle = document.getElementById("navToggle");
    const navMenu = document.getElementById("navMenu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    function closeMenu() {
        if (!navMenu || !navToggle) return;
        navMenu.classList.remove("open");
        navToggle.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", function (event) {
            event.stopPropagation();
            const isOpen = navMenu.classList.toggle("open");
            navToggle.classList.toggle("open", isOpen);
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", function (event) {
            if (!navMenu.classList.contains("open")) return;
            if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
            closeMenu();
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });
    }

    /* ======================================
       SCROLL SPY + HEADER STATE + BACK TO TOP
    ====================================== */

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const siteHeader = document.getElementById("siteHeader");
    const toTop = document.getElementById("toTop");

    function setActiveLink(id) {
        navLinks.forEach(function (link) {
            const isActive = link.getAttribute("href") === "#" + id;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function onScroll() {
        if (siteHeader) {
            siteHeader.classList.toggle("scrolled", window.scrollY > 8);
        }

        const navHeight = siteHeader ? siteHeader.offsetHeight : 78;
        const probe = window.scrollY + navHeight + window.innerHeight * 0.28;

        let currentId = sections.length ? sections[0].id : "";

        sections.forEach(function (section) {
            const top = section.getBoundingClientRect().top + window.scrollY;
            if (top <= probe) currentId = section.id;
        });

        const atBottom =
            window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 4;

        if (atBottom && sections.length) {
            currentId = sections[sections.length - 1].id;
        }

        setActiveLink(currentId);

        if (toTop) {
            toTop.classList.toggle("show", window.scrollY > 520);
        }
    }

    let scrollTicking = false;

    window.addEventListener("scroll", function () {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(function () {
            onScroll();
            scrollTicking = false;
        });
    }, { passive: true });

    window.addEventListener("resize", onScroll);
    onScroll();

    if (toTop) {
        toTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    /* ======================================
       REVEAL ON SCROLL
    ====================================== */

    const revealItems = Array.from(document.querySelectorAll(".reveal"));
    const prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
        revealItems.forEach(function (item) {
            item.classList.add("in");
        });
    } else {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -40px 0px"
        });

        revealItems.forEach(function (item) {
            revealObserver.observe(item);
        });
    }

    /* ======================================
       LIGHTBOX
    ====================================== */

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxClose = document.getElementById("lightboxClose");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    if (!lightbox || !lightboxImage) return;

    const lightboxState = {
        items: [],
        index: 0,
        trigger: null
    };

    function renderLightbox() {
        const total = lightboxState.items.length;
        if (!total) return;

        const index = ((lightboxState.index % total) + total) % total;
        lightboxState.index = index;

        const item = lightboxState.items[index];

        lightboxImage.src = item.src;
        lightboxImage.alt = item.alt || item.caption || "Photo";
        lightboxCaption.textContent =
            (item.caption || "") + (total > 1 ? "  ·  " + (index + 1) + " / " + total : "");

        const showNav = total > 1;
        lightboxPrev.hidden = !showNav;
        lightboxNext.hidden = !showNav;
    }

    function openLightbox(items, index, trigger) {
        if (!items || !items.length) return;

        lightboxState.items = items;
        lightboxState.index = index || 0;
        lightboxState.trigger = trigger || null;

        renderLightbox();

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        lightboxClose.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";

        if (lightboxState.trigger && typeof lightboxState.trigger.focus === "function") {
            lightboxState.trigger.focus();
        }
    }

    function stepLightbox(direction) {
        if (lightboxState.items.length < 2) return;
        lightboxState.index += direction;
        renderLightbox();
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", function () { stepLightbox(-1); });
    lightboxNext.addEventListener("click", function () { stepLightbox(1); });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            stepLightbox(-1);
        } else if (event.key === "ArrowRight") {
            stepLightbox(1);
        }
    });

    /* ======================================
       GALLERY FILTERS
    ====================================== */

    const filterButtons = Array.from(document.querySelectorAll(".filter[data-filter]"));
    const photoItems = Array.from(document.querySelectorAll(".photo-item"));

    function applyFilter(filter) {
        filterButtons.forEach(function (button) {
            const active = button.dataset.filter === filter;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        photoItems.forEach(function (item) {
            const show = filter === "all" || item.dataset.cat === filter;
            item.classList.toggle("is-hidden", !show);
        });
    }

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            applyFilter(button.dataset.filter);
        });
    });

    /* ======================================
       GALLERY LIGHTBOX
    ====================================== */

    photoItems.forEach(function (item) {
        const img = item.querySelector("img");
        if (!img) return;

        item.setAttribute("tabindex", "0");
        item.setAttribute("role", "button");
        item.setAttribute("aria-label", "View photo: " + (item.dataset.caption || img.alt));

        function openItem() {
            const visible = photoItems.filter(function (entry) {
                return !entry.classList.contains("is-hidden");
            });

            const items = visible.map(function (entry) {
                const entryImg = entry.querySelector("img");
                return {
                    src: entryImg.getAttribute("src"),
                    alt: entryImg.getAttribute("alt"),
                    caption: entry.dataset.caption || entryImg.getAttribute("alt")
                };
            });

            openLightbox(items, visible.indexOf(item), item);
        }

        item.addEventListener("click", openItem);
        item.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openItem();
            }
        });
    });

    /* ======================================
       DETAIL IMAGE LIGHTBOX GROUPS
       (journal notes, certificate, project photos)
    ====================================== */

    const detailImages = Array.from(document.querySelectorAll(".lb-img"));
    const detailGroups = {};

    detailImages.forEach(function (img) {
        const group = img.dataset.group || "journal";
        const src = img.getAttribute("src");
        const figureCaption =
            img.closest("figure") && img.closest("figure").querySelector("figcaption");
        const caption =
            img.dataset.caption ||
            (figureCaption ? figureCaption.textContent.trim() : img.getAttribute("alt"));

        if (!detailGroups[group]) detailGroups[group] = [];

        let index = detailGroups[group].findIndex(function (item) {
            return item.src === src;
        });

        if (index < 0) {
            detailGroups[group].push({
                src: src,
                alt: img.getAttribute("alt"),
                caption: caption
            });
            index = detailGroups[group].length - 1;
        }

        // Remember the photo's position in its group (same image used
        // twice, e.g. in the project collage and thumbnail row, counts once)
        img.dataset.detailIndex = String(index);
    });

    detailImages.forEach(function (img) {
        const group = img.dataset.group || "journal";
        const items = detailGroups[group] || [];
        const index = parseInt(img.dataset.detailIndex, 10);
        if (!items.length || isNaN(index)) return;

        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", "View full image: " + (img.getAttribute("alt") || ""));

        function openItem() {
            openLightbox(items, index, img);
        }

        img.addEventListener("click", openItem);
        img.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openItem();
            }
        });
    });

});
