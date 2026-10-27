/**
 * ADAMIXTURE Showcase - Minimalist Script
 */

document.addEventListener('DOMContentLoaded', () => {
  const lightbox = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const zoomableImages = document.querySelectorAll('.img-zoomable');

  // Lightbox handlers
  if (lightbox && lightboxImg) {
    zoomableImages.forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        const captionEl = img.parentElement ? img.parentElement.querySelector('.caption') : null;
        lightboxCaption.textContent = captionEl ? captionEl.textContent.trim().replace(/^Figure:\s*/i, '') : img.alt;
        lightbox.classList.add('active');
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
      });
    }

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
      }
    });
  }
});
