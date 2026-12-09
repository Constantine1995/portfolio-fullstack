// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

const previewTemplate = document.getElementById('gallery-preview');
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('img');

document.querySelectorAll('.gallery').forEach((gallery) => {
  const strip = gallery.querySelector('.gallery__thumbs');
  const thumbs = Array.from(strip.querySelectorAll('a'));
  if (thumbs.length === 0) return;

  const preview = previewTemplate.content.firstElementChild.cloneNode(true);
  const stage = preview.querySelector('.gallery__stage');
  const image = stage.querySelector('img');
  const caption = preview.querySelector('.gallery__caption');
  const controls = preview.querySelector('.gallery__controls');
  let activeIndex = 0;

  function selectFrame(index) {
    thumbs[activeIndex].removeAttribute('aria-current');
    activeIndex = index;
    const thumb = thumbs[index];
    const label = thumb.querySelector('span').textContent;
    thumb.setAttribute('aria-current', 'true');
    stage.href = thumb.href;
    stage.setAttribute('aria-label', `Увеличить: ${label}`);
    image.alt = label;
    image.src = thumb.href;
    caption.textContent = label;
  }

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      selectFrame(index);
    });
  });

  controls.hidden = thumbs.length === 1;
  controls.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.step);
      const nextIndex = (activeIndex + step + thumbs.length) % thumbs.length;
      selectFrame(nextIndex);
      const thumb = thumbs[nextIndex];
      strip.scrollTo({ left: thumb.offsetLeft - (strip.clientWidth - thumb.offsetWidth) / 2 });
    });
  });

  stage.addEventListener('click', (event) => {
    if (!lightbox.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lightboxImage.src = stage.href;
    lightboxImage.alt = image.alt;
    lightbox.showModal();
  });

  selectFrame(0);
  strip.before(preview);
});

lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

// Плавное появление блоков при скролле
const revealTargets = document.querySelectorAll('.project, .contacts');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  revealTargets.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
}
