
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
        if (event.key !== "Escape") {
            return;
        }

        if (navigation.classList.contains("is-open")) {
            setMenuOpen(false);
            menuToggle.focus();
        } else if (dropdown.classList.contains("is-open")) {
            setDropdownOpen(false);
            dropdownToggle.focus();
        }
    });

    // Reset mobile navigation if the browser is resized to desktop
    globalThis.addEventListener("resize", () => {
        if (globalThis.innerWidth > 700) {
            closeMenu();
            closeDropdown();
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

document.addEventListener("DOMContentLoaded", () => {
    const galleryCards = document.querySelectorAll(".modeling-card");
    const mediaLibrary = document.querySelector(".modeling-media-library");
    const modal = document.getElementById("modeling-modal");

    // This section only applies to the modeling page
    if (!modal || !mediaLibrary || galleryCards.length === 0) {
        return;
    }

    const modalTitle = document.getElementById("modeling-modal-title");
    const modalLabel = document.getElementById("modeling-modal-label");
    const modalDescription = document.getElementById("modeling-modal-description");
    const modalDescriptionBlock = modal.querySelector(".modeling-modal-description");
    const mediaContent = document.getElementById("modeling-media-content");

    const previousButton = modal.querySelector(".modeling-media-previous");
    const nextButton = modal.querySelector(".modeling-media-next");
    const closeButton = modal.querySelector(".modeling-modal-close");

    const currentCounter = document.getElementById("modeling-current-media");
    const totalCounter = document.getElementById("modeling-total-media");

    let currentMedia = [];
    let currentIndex = 0;
    let activeCard = null;

    function updateMedia() {
        mediaContent.innerHTML = "";

        const media = currentMedia[currentIndex].cloneNode(true);

        mediaContent.appendChild(media);

        currentCounter.textContent = String(currentIndex + 1).padStart(2, "0");
        totalCounter.textContent = String(currentMedia.length).padStart(2, "0");

        previousButton.style.display = currentMedia.length > 1 ? "" : "none";
        nextButton.style.display = currentMedia.length > 1 ? "" : "none";
    }

    function openModal(card) {
        const workId = card.dataset.work;
        const mediaGroup = mediaLibrary.querySelector(
            `[data-work-media="${workId}"]`
        );

        if (!mediaGroup) return;

        activeCard = card;
        currentMedia = Array.from(mediaGroup.children);
        currentIndex = 0;

        modalTitle.textContent = card.querySelector("h3").textContent;
        modalLabel.textContent = mediaGroup.dataset.label || "DESCRIPTION";

        const description = mediaGroup.dataset.description || "";
        modalDescription.textContent = description;
        modalDescriptionBlock.hidden = !description;

        updateMedia();

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";

        closeButton.focus();
    }

    function closeModal() {
        if (!modal.classList.contains("is-open")) return;

        const activeVideo = mediaContent.querySelector("video");

        if (activeVideo) {
            activeVideo.pause();
        }

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        mediaContent.innerHTML = "";
        document.body.style.overflow = "";

        if (activeCard) {
            activeCard.focus();
        }
    }

    function showNextMedia() {
        if (currentMedia.length <= 1) return;

        currentIndex = (currentIndex + 1) % currentMedia.length;
        updateMedia();
    }

    function showPreviousMedia() {
        if (currentMedia.length <= 1) return;

        currentIndex =
            (currentIndex - 1 + currentMedia.length) % currentMedia.length;

        updateMedia();
    }

    galleryCards.forEach(card => {
        card.addEventListener("click", () => {
            openModal(card);
        });
    });

    nextButton.addEventListener("click", showNextMedia);
    previousButton.addEventListener("click", showPreviousMedia);

    modal.querySelectorAll("[data-modal-close]").forEach(element => {
        element.addEventListener("click", closeModal);
    });

    closeButton.addEventListener("click", closeModal);

    document.addEventListener("keydown", event => {
        if (!modal.classList.contains("is-open")) return;

        if (event.key === "Escape") {
            closeModal();
        }

        if (event.key === "ArrowRight") {
            showNextMedia();
        }

        if (event.key === "ArrowLeft") {
            showPreviousMedia();
        }
    });
});
