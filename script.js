
/* ========================================
   YITING PORTFOLIO
   Shared interactions
======================================== */

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".primary-navigation");
    const dropdown = document.querySelector(".nav-dropdown");
    const dropdownToggle = document.querySelector(".dropdown-toggle");

    if (!menuToggle || !navigation || !dropdown || !dropdownToggle) {
        return;
    }

    // Open or close the mobile navigation
    function setMenuOpen(isOpen) {
        navigation.classList.toggle("is-open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        if (!isOpen) {
            setDropdownOpen(false);
        }
    }

    // Open or close the Works dropdown
    function setDropdownOpen(isOpen) {
        dropdown.classList.toggle("is-open", isOpen);
        dropdownToggle.setAttribute("aria-expanded", String(isOpen));
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    dropdownToggle.addEventListener("click", () => {
        const isOpen = dropdownToggle.getAttribute("aria-expanded") === "true";
        setDropdownOpen(!isOpen);
    });

    // Close the mobile menu after choosing a destination
    navigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuOpen(false);
        });
    });

    // Close menus when clicking outside the navigation
    document.addEventListener("click", (event) => {
        const clickedInsideNavigation = navigation.contains(event.target);
        const clickedMenuButton = menuToggle.contains(event.target);

        if (!clickedInsideNavigation && !clickedMenuButton) {
            setMenuOpen(false);
        }
    });

    // Close menus with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });

    // Reset mobile navigation if the browser is resized to desktop
    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) {
            setMenuOpen(false);
        }
    });
});


/* ========================================
   PROJECT IMAGE SLIDESHOW
======================================== */

document.addEventListener("DOMContentLoaded", () => {
    const slideshow = document.querySelector(".project-slideshow");

    if (!slideshow) {
        return;
    }

    const images = Array.from(
        slideshow.querySelectorAll(".slideshow-image")
    );

    const previousButton = slideshow.querySelector(".slideshow-previous");
    const nextButton = slideshow.querySelector(".slideshow-next");
    const currentCounter = slideshow.querySelector(".current-slide");
    const totalCounter = slideshow.querySelector(".total-slides");

    if (images.length === 0) {
        return;
    }

    let currentIndex = 0;
    let slideshowInterval;
    let isHovered = false;

    totalCounter.textContent = String(images.length).padStart(2, "0");

    function showImage(index) {
        currentIndex = (index + images.length) % images.length;

        images.forEach((image, i) => {
            image.classList.toggle("is-active", i === currentIndex);
        });

        currentCounter.textContent = String(currentIndex + 1).padStart(2, "0");
    }

    function nextImage() {
        showImage(currentIndex + 1);
    }

    function previousImage() {
        showImage(currentIndex - 1);
    }

    function stopSlideshow() {
        clearInterval(slideshowInterval);
    }

    function startSlideshow() {
        stopSlideshow();

        if (isHovered || images.length < 2) {
            return;
        }

        slideshowInterval = setInterval(nextImage, 3000);
    }

    nextButton.addEventListener("click", () => {
        nextImage();
        startSlideshow();
    });

    previousButton.addEventListener("click", () => {
        previousImage();
        startSlideshow();
    });

    slideshow.addEventListener("mouseenter", () => {
        isHovered = true;
        stopSlideshow();
    });

    slideshow.addEventListener("mouseleave", () => {
        isHovered = false;
        startSlideshow();
    });

    showImage(0);
    startSlideshow();
});
