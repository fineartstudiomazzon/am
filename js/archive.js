document.addEventListener('DOMContentLoaded', () => {
    // Create lightbox elements
    const lightboxOverlay = document.createElement('div');
    lightboxOverlay.className = 'lightbox-overlay';
    lightboxOverlay.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <div class="lightbox-body">
                <div class="lightbox-image">
                    <img id="lightbox-img" src="" alt="">
                </div>
                <div class="lightbox-text" id="lightbox-text-content">
                    <!-- Dynamic Content -->
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(lightboxOverlay);

    const closeBtn = lightboxOverlay.querySelector('.lightbox-close');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxText = document.getElementById('lightbox-text-content');

    // Handle archive item clicks
    const archiveItems = document.querySelectorAll('.archive-item');

    archiveItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-img');
            const contentId = item.getAttribute('data-content-id');
            const content = document.getElementById(contentId);

            if (content) {
                lightboxImg.src = imgSrc;
                lightboxText.innerHTML = content.innerHTML;
                lightboxOverlay.style.display = 'flex';
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });

    // Close lightbox
    const closeLightbox = () => {
        lightboxOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    closeBtn.addEventListener('click', closeLightbox);

    lightboxOverlay.addEventListener('click', (e) => {
        if (e.target === lightboxOverlay) {
            closeLightbox();
        }
    });

    // Handle escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxOverlay.style.display === 'flex') {
            closeLightbox();
        }
    });
});
