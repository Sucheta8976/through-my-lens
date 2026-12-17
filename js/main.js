
document.addEventListener("DOMContentLoaded", () => {

    const items = [...document.querySelectorAll(".gallery-item")];
    const filters = document.querySelectorAll(".filter-btn");

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");

    let visibleItems = [];
    let currentIndex = 0;

    // CATEGORY FILTERS

    function updateVisibleItems() {
        visibleItems = items.filter(item => !item.classList.contains("hidden"));
    }

    filters.forEach(button => {
        button.addEventListener("click", () => {

            filters.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const category = button.dataset.filter;

            items.forEach(item => {
                const matches =
                    category === "all" ||
                    item.dataset.category === category;

                item.classList.toggle("hidden", !matches);
            });

            updateVisibleItems();
        });
    });

    // LIGHTBOX

    function showImage(index) {
        if (!visibleItems.length) return;

        currentIndex =
            (index + visibleItems.length) % visibleItems.length;

        const item = visibleItems[currentIndex];
        const img = item.querySelector("img");
        const title = item.querySelector("h2");

        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = title.textContent;
    }

    function openLightbox(index) {
        showImage(index);
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    items.forEach(item => {
        item.querySelector("img").addEventListener("click", () => {
            updateVisibleItems();
            openLightbox(visibleItems.indexOf(item));
        });
    });

    document.querySelector(".lightbox-close")
        .addEventListener("click", closeLightbox);

    document.querySelector(".lightbox-prev")
        .addEventListener("click", () => {
            showImage(currentIndex - 1);
        });

    document.querySelector(".lightbox-next")
        .addEventListener("click", () => {
            showImage(currentIndex + 1);
        });

    // KEYBOARD CONTROLS

    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("open")) return;

        if (event.key === "Escape") closeLightbox();
        if (event.key === "ArrowRight") showImage(currentIndex + 1);
        if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    });

    updateVisibleItems();

});
