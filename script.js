document.addEventListener('DOMContentLoaded', () => {
    const heroCircle = document.getElementById('hero-circle');
    const productPopup = document.getElementById('product-popup');
    const closeBtn = document.getElementById('close-btn');

    // Function to open the popup
    const openPopup = () => {
        heroCircle.classList.add('hidden');
        heroCircle.setAttribute('aria-expanded', 'true');
        
        // Use a tiny timeout to ensure display changes before opacity transitions (if any display logic was used)
        setTimeout(() => {
            productPopup.classList.remove('hidden');
            productPopup.setAttribute('aria-hidden', 'false');
            // Focus on the close button for accessibility
            closeBtn.focus();
        }, 50);
    };

    // Function to close the popup
    const closePopup = () => {
        productPopup.classList.add('hidden');
        productPopup.setAttribute('aria-hidden', 'true');
        
        setTimeout(() => {
            heroCircle.classList.remove('hidden');
            heroCircle.setAttribute('aria-expanded', 'false');
            // Return focus to hero circle
            heroCircle.focus();
        }, 300); // Wait for popup hide animation
    };

    // Event Listeners for clicks
    heroCircle.addEventListener('click', openPopup);
    closeBtn.addEventListener('click', closePopup);

    // Keyboard accessibility for hero circle (Enter or Space)
    heroCircle.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPopup();
        }
    });

    // Close popup on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !productPopup.classList.contains('hidden')) {
            closePopup();
        }
    });

    // Optional: Close when clicking outside the popup card (on the background)
    // We attach this to the document, but only act if the target is exactly the main container
    document.querySelector('.container').addEventListener('click', (e) => {
        if (e.target === document.querySelector('.container') && !productPopup.classList.contains('hidden')) {
            closePopup();
        }
    });
});
