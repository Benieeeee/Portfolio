
document.addEventListener("DOMContentLoaded", () => {
    const layerPink = document.getElementById('tran-1');
    const layerBlack = document.getElementById('tran-2');

    // --- Entry Animation ---
    // At page load, elements are rendered dead-center covering the screen
    // We initiate a slide right

    layerPink.classList.add('slide-transition');
    layerBlack.classList.add('slide-transition');

    // Black slides away first, revealing pink layer
    layerBlack.style.transitionDelay = '0s';
    layerPink.style.transitionDelay = '0.15s';

    // Force browser reflow
    void layerPink.offsetWidth;

    // Slide them offscreen right
    layerPink.classList.replace('pos-center', 'pos-right');
    layerBlack.classList.replace('pos-center', 'pos-right');

    const resetLayers = () => {
        layerPink.classList.remove('slide-transition');
        layerBlack.classList.remove('slide-transition');
        layerPink.style.transitionDelay = '0s';
        layerBlack.style.transitionDelay = '0s';

        // Quietly reset fully left without animating, setting up for later clicks
        layerPink.classList.replace('pos-right', 'pos-left');
        layerBlack.classList.replace('pos-right', 'pos-left');
    };

    setTimeout(resetLayers, 800);

    // --- Navigation Animation ---
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Allow default interaction for invalid local urls, hashes, or new tabs
            if (!href || href.startsWith('#') || link.target === '_blank') return;

            e.preventDefault();

            // Set up exit transition
            layerPink.classList.add('slide-transition');
            layerBlack.classList.add('slide-transition');

            // Pink slides in first, Black right after
            layerPink.style.transitionDelay = '0s';
            layerBlack.style.transitionDelay = '0.15s';

            void layerPink.offsetWidth;

            // Slide layers to the center covering screen
            layerPink.classList.replace('pos-left', 'pos-center');
            layerBlack.classList.replace('pos-left', 'pos-center');

            // Set small delay matching transition completion + offset
            setTimeout(() => {
                window.location.href = href;
            }, 650);
        });
    });
});

// Handle Back/Forward Cache from History efficiently
window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
        const layerPink = document.getElementById('tran-1');
        const layerBlack = document.getElementById('tran-2');

        layerPink.classList.remove('slide-transition');
        layerBlack.classList.remove('slide-transition');

        layerPink.classList.remove('pos-center');
        layerBlack.classList.remove('pos-center');
        layerPink.classList.add('pos-left');
        layerBlack.classList.add('pos-left');
    }
});

// Carousel Logic For Education/Achievements
document.addEventListener("DOMContentLoaded", () => {
    const cards = Array.from(document.querySelectorAll('.edu-card-wrapper'));
    if (cards.length > 0) {
        let currentIndex = 0;

        function updateCarousel() {
            cards.forEach((card, index) => {
                let offset = index - currentIndex;
                
                // Wrap around logic
                if (offset < -Math.floor(cards.length / 2)) offset += cards.length;
                if (offset > Math.floor(cards.length / 2)) offset -= cards.length;

                let scale = 1;
                let left = 50;
                let zIndex = 10;
                let opacity = 1;

                if (offset === 0) {
                    scale = 1;
                    left = 50;
                    zIndex = 20;
                    opacity = 1;
                    card.classList.add('active');
                } else if (Math.abs(offset) === 1) {
                    scale = 0.65;
                    left = 50 + (offset * 35); 
                    zIndex = 10;
                    opacity = 0.5;
                    card.classList.remove('active');
                } else if (Math.abs(offset) === 2) {
                    scale = 0.45;
                    left = 50 + (offset * 45);
                    zIndex = 5;
                    opacity = 0.2;
                    card.classList.remove('active');
                } else {
                    scale = 0;
                    left = 50 + (offset * 50);
                    zIndex = 0;
                    opacity = 0;
                    card.classList.remove('active');
                }

                card.style.transform = `translate(-50%, -50%) scale(${scale})`;
                card.style.left = `${left}%`;
                card.style.zIndex = zIndex;
                card.style.opacity = opacity;
            });
        }

        const nextBtn = document.querySelector('.next-btn');
        const prevBtn = document.querySelector('.prev-btn');

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                currentIndex = (currentIndex + 1) % cards.length;
                updateCarousel();
            });
        }
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                currentIndex = (currentIndex - 1 + cards.length) % cards.length;
                updateCarousel();
            });
        }
        
        updateCarousel(); // Initialize structure
    }
});
