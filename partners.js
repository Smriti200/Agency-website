

document.addEventListener('DOMContentLoaded', function () {

    const partnerLogos = [
        'Meta_Platforms-Logo.wine.svg',
        'Google.svg',
        'mail.svg',
        'ChatGPT.svg',
        'WhatsApp.svg',
        'Instagram.svg',
        'Microsoft.svg',
        'IBM.svg',
        'Googlemeet.svg',
        'LinkedIn.svg',
        'Deloitte.svg',
        'Telegram.svg',
        'Discord.svg',
        'Anthropic.svg',
        'Intel.svg',
        'AnyDesk.svg',
        
    ];

    
    const logosContainer = document.getElementById('partnersLogos');

    if (!logosContainer) {
        console.error('Partners logos container not found');
        return;
    }

   
    logosContainer.innerHTML = '';

    
    partnerLogos.forEach((logoFilename, index) => {
       
        const wrapper = document.createElement('div');
        wrapper.className = 'partner-logo-wrapper';

        // Create image element
        const img = document.createElement('img');
        img.src = `image/partners/${logoFilename}`;
        img.alt = `Partner ${index + 1} Logo`;
        img.loading = 'lazy'; // Lazy loading for better performance

        // Error handling - if image doesn't load, hide the wrapper
        img.onerror = function () {
            wrapper.style.display = 'none';
            console.warn(`Failed to load partner logo: ${logoFilename}`);
        };

        // Append image to wrapper
        wrapper.appendChild(img);

        // Append wrapper to container
        logosContainer.appendChild(wrapper);
    });

    // If no logos loaded successfully, show a message
    setTimeout(() => {
        const visibleLogos = logosContainer.querySelectorAll('.partner-logo-wrapper:not([style*="display: none"])');
        if (visibleLogos.length === 0) {
            logosContainer.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1/-1;">No partner logos found. Add logo images to the image/partners folder.</p>';
        }
    }, 1000);
});
