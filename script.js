const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Certificate lightbox
const certificateLinks = document.querySelectorAll(".certificate-grid a");
const lightbox = document.getElementById("certificate-lightbox");
const lightboxImage = lightbox?.querySelector("img");
const lightboxClose = lightbox?.querySelector(".lightbox-close");
const lightboxCaption = lightbox?.querySelector('.lightbox-caption');
const lightboxDownload = lightbox?.querySelector('#lightbox-download');
const lightboxOpen = lightbox?.querySelector('#lightbox-open');
const lightboxContent = lightbox?.querySelector('.lightbox-content');

if (lightboxImage && lightboxContent) {
    lightboxImage.addEventListener('load', () => {
        const w = lightboxImage.naturalWidth || 1;
        const h = lightboxImage.naturalHeight || 1;
        lightboxContent.classList.remove('portrait','landscape');
        if (w >= h) lightboxContent.classList.add('landscape');
        else lightboxContent.classList.add('portrait');
    });
}

if (certificateLinks.length && lightbox && lightboxImage && lightboxClose) {
    certificateLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            lightboxImage.src = link.href;
            const alt = link.querySelector('img')?.alt || link.dataset.caption || '';
            if (lightboxCaption) lightboxCaption.textContent = alt;
            if (lightboxDownload) { lightboxDownload.href = link.href; lightboxDownload.setAttribute('download', ''); }
            if (lightboxOpen) lightboxOpen.href = link.href;
            lightbox.classList.add("open");
        });
    });

    lightboxClose.addEventListener("click", () => {
        lightbox.classList.remove("open");
        lightboxImage.src = "";
        if (lightboxCaption) lightboxCaption.textContent = '';
        if (lightboxDownload) { lightboxDownload.removeAttribute('href'); }
        if (lightboxOpen) { lightboxOpen.removeAttribute('href'); }
    });

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            lightbox.classList.remove("open");
            lightboxImage.src = "";
            if (lightboxCaption) lightboxCaption.textContent = '';
            if (lightboxDownload) { lightboxDownload.removeAttribute('href'); }
            if (lightboxOpen) { lightboxOpen.removeAttribute('href'); }
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            lightbox.classList.remove("open");
            lightboxImage.src = "";
            if (lightboxCaption) lightboxCaption.textContent = '';
            if (lightboxDownload) { lightboxDownload.removeAttribute('href'); }
            if (lightboxOpen) { lightboxOpen.removeAttribute('href'); }
        }
    });
}

// Work lightbox gallery
const workCards = document.querySelectorAll(".work-grid .card");
const workLightbox = document.getElementById("work-lightbox");
const workLightboxClose = workLightbox?.querySelector(".lightbox-close");
const workTitle = workLightbox?.querySelector(".work-title");
const workImagesContainer = workLightbox?.querySelector(".work-images");
const workImagesScroll = workLightbox?.querySelector(".work-images-scroll");
const scrollUpBtn = workLightbox?.querySelector(".scroll-up");
const scrollDownBtn = workLightbox?.querySelector(".scroll-down");
const currentImageSpan = workLightbox?.querySelector(".current-image");
const totalImagesSpan = workLightbox?.querySelector(".total-images");

if (workCards.length && workLightbox) {
    workCards.forEach(card => {
        card.addEventListener("click", () => {
            const cardContent = card.querySelector(".card-content");
            const cardImagesDiv = cardContent?.querySelector(".card-images");
            const cardImages = cardImagesDiv?.querySelectorAll("img");
            const titleElement = cardContent?.querySelector("h3");
            
            if (cardImages && cardImages.length > 0) {
                workTitle.textContent = titleElement?.textContent || "Project";
                totalImagesSpan.textContent = cardImages.length;
                currentImageSpan.textContent = "1";
                
                workImagesContainer.innerHTML = '';
                cardImages.forEach(imgElement => {
                    const img = document.createElement('img');
                    img.src = imgElement.src;
                    img.alt = imgElement.alt;
                    workImagesContainer.appendChild(img);
                });
                
                workLightbox.classList.add("open");
                workImagesScroll.scrollTop = 0;
            }
        });
    });

    // Close work lightbox
    if (workLightboxClose) {
        workLightboxClose.addEventListener("click", () => {
            workLightbox.classList.remove("open");
        });
    }

    // Close on background click
    workLightbox.addEventListener("click", (event) => {
        if (event.target === workLightbox) {
            workLightbox.classList.remove("open");
        }
    });

    // Scroll buttons (vertical)
    if (scrollUpBtn && scrollDownBtn) {
        scrollUpBtn.addEventListener("click", () => {
            workImagesScroll.scrollBy({ top: -150, behavior: 'smooth' });
        });

        scrollDownBtn.addEventListener("click", () => {
            workImagesScroll.scrollBy({ top: 150, behavior: 'smooth' });
        });
    }

    // Update image counter on scroll
    if (workImagesScroll) {
        workImagesScroll.addEventListener("scroll", () => {
            const images = workImagesContainer.querySelectorAll("img");
            let visibleImageIndex = 0;
            
            images.forEach((img, index) => {
                const rect = img.getBoundingClientRect();
                const scrollRect = workImagesScroll.getBoundingClientRect();
                
                if (rect.top < scrollRect.bottom && rect.bottom > scrollRect.top) {
                    visibleImageIndex = index + 1;
                }
            });
            
            if (currentImageSpan) currentImageSpan.textContent = visibleImageIndex;
        });
    }

    // Close on Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && workLightbox.classList.contains("open")) {
            workLightbox.classList.remove("open");
        }
    });
}