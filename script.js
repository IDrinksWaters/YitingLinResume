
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
