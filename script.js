
document.addEventListener("DOMContentLoaded", function () {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#site-navigation");

    if (!menuButton || !navigation) return;

    // Determine whether we're in the pages folder.
    const inPagesFolder = window.location.pathname
        .split("/")
        .includes("pages");

    const prefix = inPagesFolder ? "../" : "";

    // One shared navigation list for the entire website.
    const menuItems = [
        ["Home", "index.html"],
        ["Web Design & Development", "pages/web-design-development.html"],
["Software Development", "pages/software-development.html"],
["Software Apps", "pages/software-apps.html"],
["Digital Solutions", "pages/digital-solutions.html"],
        ["Hosting & Maintenance", "pages/hosting-maintenance.html"],
        ["Portfolio", "pages/portfolio.html"],
        ["Software Support", "pages/software-support.html"],
        ["About", "pages/about.html"],
        ["Contact", "pages/contact.html"]
    ];

    // Build navigation links.
    navigation.replaceChildren();

    menuItems.forEach(function ([label, path]) {
        const link = document.createElement("a");
        link.href = prefix + path;
        link.textContent = label;
        navigation.appendChild(link);
    });

    function closeMenu() {
        navigation.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", function () {
        const isOpen = navigation.classList.toggle("menu-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // Close when clicking outside the menu.
    document.addEventListener("click", function (event) {
        if (!navigation.contains(event.target) &&
            !menuButton.contains(event.target)) {
            closeMenu();
        }
    });

    // Close when pressing Escape.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            const wasOpen = navigation.classList.contains("menu-open");
            closeMenu();
            if (wasOpen) menuButton.focus();
        }
    });
});
// ===== State of Oregon Footer Certifications =====

document.addEventListener("DOMContentLoaded", function () {

    const footer = document.querySelector(".site-footer");

    if (!footer) return;

    const certifications = document.createElement("div");

    certifications.className = "footer-certifications";

    certifications.innerHTML = `
        <div class="footer-certification-logos">

            <img src="/assets/images/VBE-Large.png"
                 alt="Oregon Certified Veteran Business Enterprise"
                 class="footer-certification-logo"
                 width="374"
                 height="325">

            <img src="/assets/images/ESB-Large.png"
                 alt="Oregon Certified Emerging Small Business"
                 class="footer-certification-logo"
                 width="374"
                 height="325">

        </div>

        <p class="footer-certification-text">
            Oregon Certified VBE &amp; ESB
            <br>
            COBID Certification #16543
        </p>
    `;

    footer.prepend(certifications);

});
