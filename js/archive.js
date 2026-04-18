document.addEventListener('DOMContentLoaded', () => {
    // Create lightbox elements
    const lightboxOverlay = document.createElement('div');
    lightboxOverlay.className = 'lightbox-overlay';
    lightboxOverlay.innerHTML = `
        <div class="lightbox-content">
            <span class="lightbox-close">&times;</span>
            <div class="lightbox-body">
                <div class="lightbox-image" id="lightbox-image-container">
                    <!-- Images will be injected here -->
                </div>
                <div class="lightbox-text">
                    <div id="lightbox-text-content">
                        <!-- Dynamic Content -->
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(lightboxOverlay);

    const closeBtn = lightboxOverlay.querySelector('.lightbox-close');
    const imageContainer = document.getElementById('lightbox-image-container');
    const lightboxText = document.getElementById('lightbox-text-content');

    // Create the button once
    const langToggleBtn = document.createElement('button');
    langToggleBtn.className = 'lang-switch-btn';
    langToggleBtn.id = 'toggle-lang';

    let currentLang = 'en';

    const updateLanguageUI = () => {
        const enBlocks = lightboxText.querySelectorAll('[data-lang-content="en"]');
        const itBlocks = lightboxText.querySelectorAll('[data-lang-content="it"]');

        if (currentLang === 'en') {
            enBlocks.forEach(el => el.style.display = 'block');
            itBlocks.forEach(el => el.style.display = 'none');
            
            // Attach button to English header
            const enHeader = lightboxText.querySelector('[data-lang-content="en"] h3');
            if (enHeader) {
                enHeader.style.display = 'flex';
                enHeader.style.justifyContent = 'space-between';
                enHeader.style.alignItems = 'center';
                enHeader.appendChild(langToggleBtn);
                langToggleBtn.textContent = 'Vedi in Italiano';
            }
        } else {
            enBlocks.forEach(el => el.style.display = 'none');
            itBlocks.forEach(el => el.style.display = 'block');
            
            // Attach button to Italian header
            const itHeader = lightboxText.querySelector('[data-lang-content="it"] h3');
            if (itHeader) {
                itHeader.style.display = 'flex';
                itHeader.style.justifyContent = 'space-between';
                itHeader.style.alignItems = 'center';
                itHeader.appendChild(langToggleBtn);
                langToggleBtn.textContent = 'See in English';
            }
        }
    };

    langToggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        currentLang = currentLang === 'en' ? 'it' : 'en';
        updateLanguageUI();
    });

    // Handle archive item clicks
    const archiveItems = document.querySelectorAll('.archive-item');

    archiveItems.forEach(item => {
        item.addEventListener('click', () => {
            const mainImgSrc = item.getAttribute('data-img');
            const extraImgs = item.getAttribute('data-img-extra');
            const contentId = item.getAttribute('data-content-id');
            const content = document.getElementById(contentId);

            if (content) {
                // Clear and populate images
                imageContainer.innerHTML = '';
                
                // Add main image
                const mainImg = document.createElement('img');
                mainImg.src = mainImgSrc;
                imageContainer.appendChild(mainImg);

                // Add extra images if any
                if (extraImgs) {
                    extraImgs.split(',').forEach(src => {
                        const img = document.createElement('img');
                        img.src = src.trim();
                        img.style.marginTop = '1rem';
                        imageContainer.appendChild(img);
                    });
                }

                lightboxText.innerHTML = content.innerHTML;
                
                // Reset to English by default when opening a new card
                currentLang = 'en';
                updateLanguageUI();
                
                lightboxOverlay.style.display = 'flex';
                document.body.style.overflow = 'hidden';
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
        if (e.target === lightboxOverlay) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxOverlay.style.display === 'flex') closeLightbox();
    });
});
