
/* =====================================================
   STEPHEN ONYONGE OTIENO
   PERSONAL PORTFOLIO WEBSITE
   Main JavaScript - script.js
===================================================== */


document.addEventListener("DOMContentLoaded", function () {

    /* ================================================
       1. MOBILE NAVIGATION
    ================================================ */

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    if (menuToggle && navMenu) {

        const menuIcon = menuToggle.querySelector("i");

        function closeMenu() {
            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");

            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }
        }

        function openMenu() {
            navMenu.classList.add("active");

            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Close navigation menu");

            if (menuIcon) {
                menuIcon.classList.remove("fa-bars");
                menuIcon.classList.add("fa-xmark");
            }
        }

        menuToggle.addEventListener("click", function () {

            const isOpen = navMenu.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close menu after clicking a navigation link

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {
                closeMenu();
            });

        });


        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        // Close menu with Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMenu();
                menuToggle.focus();
            }

        });


        // Close menu when resizing to desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });

    }


    /* ================================================
       2. ACTIVE NAVIGATION HIGHLIGHTING
    ================================================ */

    const sections = document.querySelectorAll("main section[id]");

    function setActiveLink(sectionId) {

        navLinks.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + sectionId) {
                link.classList.add("active");
            }

        });

    }

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {
                        setActiveLink(entry.target.id);
                    }

                });

            },

            {
                root: null,
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0
            }

        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });

    }


    /* ================================================
       3. HEADER SCROLL EFFECT
    ================================================ */

    const header = document.querySelector(".header");

    function handleHeaderScroll() {

        if (!header) return;

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    }

    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    /* ================================================
       4. SCROLL REVEAL ANIMATIONS
    ================================================ */

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-text, " +
        ".about-details, " +
        ".skill-card, " +
        ".project-card, " +
        ".timeline-item, " +
        ".education-card, " +
        ".achievement-card, " +
        ".membership, " +
        ".contact-item, " +
        ".contact-message"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion &&
        "IntersectionObserver" in window) {

        const revealStyle = document.createElement("style");

        revealStyle.textContent = `
            .js-reveal {
                opacity: 0;
                transition: opacity 0.7s ease;
            }

            .js-reveal.is-visible {
                opacity: 1;
            }

            @media (prefers-reduced-motion: reduce) {
                .js-reveal {
                    opacity: 1 !important;
                    transition: none !important;
                }
            }
        `;

        document.head.appendChild(revealStyle);


        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );


        revealElements.forEach(function (element) {

            element.classList.add("js-reveal");

            revealObserver.observe(element);

        });

    }


    /* ================================================
       5. DYNAMIC COPYRIGHT YEAR
    ================================================ */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* ================================================
       6. BACK TO TOP BUTTON
    ================================================ */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        // Hide button initially

        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.pointerEvents = "none";
        backToTop.style.transition = "all 0.3s ease";


        function updateBackToTop() {

            if (window.scrollY > 400) {

                backToTop.style.opacity = "1";
                backToTop.style.visibility = "visible";
                backToTop.style.pointerEvents = "auto";

            } else {

                backToTop.style.opacity = "0";
                backToTop.style.visibility = "hidden";
                backToTop.style.pointerEvents = "none";

            }

        }

        window.addEventListener("scroll", updateBackToTop, {
            passive: true
        });

        updateBackToTop();


        backToTop.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });

    }


    /* ================================================
       7. SMOOTH INTERNAL NAVIGATION
    ================================================ */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

                // Update browser URL without page reload

                history.replaceState(null, "", targetId);

            }

        });

    });


    /* ================================================
       8. IMAGE FALLBACK
    ================================================ */

    const projectImages = document.querySelectorAll(".project-image img");

    projectImages.forEach(function (img) {

        img.addEventListener("error", function () {

            img.style.display = "none";

            img.parentElement.classList.add("project-placeholder");

            const icon = document.createElement("i");

            icon.className = "fas fa-image";

            img.parentElement.appendChild(icon);

        });

    });


    /* ================================================
       9. CONSOLE WELCOME MESSAGE
    ================================================ */

    console.log(
        "%cWelcome to Stephen Onyonge Otieno's Portfolio!",
        "color: #60a5fa; font-size: 16px; font-weight: bold;"
    );

    console.log(
        "%cDesigned and developed with passion.",
        "color: #94a3b8; font-size: 12px;"
    );


    // HERO TYPEWRITER ANIMATION

    const nameElement = document.getElementById("typed-name");
    const titleElement = document.getElementById("typed-title");
    const descriptionElement = document.getElementById("typed-description");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    async function typeText(element, text, speed = 65) {
        if (!element) return;

        element.textContent = "";
        element.classList.add("typing-cursor");

        for (let i = 0; i < text.length; i++) {
            element.textContent += text.charAt(i);

            await new Promise(resolve =>
                setTimeout(resolve, speed)
            );
        }

        element.classList.remove("typing-cursor");
    }

    async function startHeroTyping() {
        if (prefersReducedMotion) {
            nameElement.textContent = "Stephen Onyonge Otieno";
            titleElement.textContent = "Web Designer & Developer";
            descriptionElement.textContent =
                "I design and develop modern, responsive websites and digital solutions that help businesses, institutions and individuals grow.";
            return;
        }

        await typeText(nameElement, "Stephen Onyonge Otieno", 75);

        await new Promise(resolve => setTimeout(resolve, 300));

        await typeText(titleElement, "Web Designer & Developer", 65);

        await new Promise(resolve => setTimeout(resolve, 300));

        await typeText(
            descriptionElement,
            "I design and develop modern, responsive websites and digital solutions that help businesses, institutions and individuals grow.",
            25
        );
    }

    startHeroTyping();


});
