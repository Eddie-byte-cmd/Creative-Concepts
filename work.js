const designSlides = [
  { src: 'design/first.jpg', title: 'First' },
  { src: 'design/goodfriday.jpg', title: 'Good Friday' },
  { src: 'design/Artboard%201.jpg', title: 'Artboard 1' },
  { src: 'design/August%20Downtown.jpg', title: 'August Downtown' },
  { src: 'design/August%20Educ8.jpg', title: 'August Educ8' },
  { src: 'design/August%20flyer.jpg', title: 'August flyer' },
  { src: 'design/Creative%20Concepts%20Christmas.jpg', title: 'Creative Concepts Christmas' },
  { src: 'design/Design%201.jpg', title: 'Design 1' },
  { src: 'design/Dwontoo2.jpg', title: 'Dwontoo2' },
  { src: 'design/eARLY.jpg', title: 'eARLY' },
  { src: 'design/Faith%20Conference%201.jpg', title: 'Faith Conference 1' },
  { src: 'design/Faith%20Conference%20BACK.jpg', title: 'Faith Conference BACK' },
  { src: 'design/file.jpg', title: 'file' },
  { src: 'design/Front.jpg', title: 'Front' },
  { src: 'design/IPO.jpg', title: 'IPO' },
  { src: 'design/May.jpg', title: 'May' },
  { src: 'design/Olivia.jpg.jpeg', title: 'Olivia' },
  { src: 'design/Page%201.jpg', title: 'Page 1' },
  { src: 'design/Reverend%20Randy.jpg', title: 'Reverend Randy' },
  { src: 'design/TEDxCentral%201.jpg', title: 'TEDxCentral 1' },
  { src: 'design/TEDxCentral%202.jpg', title: 'TEDxCentral 2' },
  { src: 'design/Tshirt%20Mockup.jpg', title: 'Tshirt Mockup' },
  { src: 'design/Untitled-3.jpg', title: 'Untitled-3' },
  { src: 'design/Welcome.jpg', title: 'Welcome' }
];
const contentSlides = [
  { src: 'Videos/Beyond%20the%20obvios%20video.mp4', title: 'Beyond the Obvious' },
  { src: 'Videos/Creative%202.mp4', title: 'Creative 2' },
  { src: 'Videos/New%20Week%20Video.mp4', title: 'New Week' },
  { src: 'Videos/Reverend%20Randy%20.mp4', title: 'Reverend Randy' }
];
const designCarousel = document.getElementById('design-carousel');
const designCarouselStage = designCarousel.querySelector('.design-carousel-stage');
const designTrack = document.getElementById('design-carousel-track');
const designStatus = document.getElementById('design-slide-status');
const designLightbox = document.getElementById('design-lightbox');
const designLightboxImage = document.getElementById('design-lightbox-image');
const designLightboxTitle = document.getElementById('design-lightbox-title');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const contentCarousel = document.getElementById('content-carousel');
const contentCarouselStage = contentCarousel.querySelector('.content-carousel-stage');
const contentTrack = document.getElementById('content-carousel-track');
const contentStatus = document.getElementById('content-slide-status');
const contentLightbox = document.getElementById('content-lightbox');
const contentLightboxVideo = document.getElementById('content-lightbox-video');
const contentLightboxTitle = document.getElementById('content-lightbox-title');
let currentDesignIndex = 0;
let currentContentIndex = 0;
let autoplayTimer;
let contentAutoplayTimer;
let isHovered = false;
let isContentHovered = false;
let activePointer = null;
let activeContentPointer = null;
let suppressNextDesignClick = false;
let suppressNextContentClick = false;

const designCards = designSlides.map((design) => {
  const image = document.createElement('img');
  image.className = 'design-carousel-card';
  image.src = design.src;
  image.alt = `${design.title} design`;
  image.loading = 'lazy';
  image.decoding = 'async';
  image.draggable = false;
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', `Enlarge ${design.title} design`);
  designTrack.append(image);
  return image;
});

const contentCards = contentSlides.map((content, index) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'design-carousel-card content-carousel-card';
  card.setAttribute('aria-label', `Play ${content.title} video`);

  const video = document.createElement('video');
  video.preload = 'none';
  video.muted = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute('aria-hidden', 'true');

  const title = document.createElement('span');
  title.textContent = content.title;
  card.append(video, title);
  card.dataset.index = String(index);
  contentTrack.append(card);
  return card;
});

const positionDesignCards = () => {
  const step = Math.min(180, Math.max(72, designCarousel.clientWidth * 0.14));
  designCards.forEach((image, index) => {
    let offset = index - currentDesignIndex;
    if (offset > designSlides.length / 2) offset -= designSlides.length;
    if (offset < -designSlides.length / 2) offset += designSlides.length;
    const distance = Math.abs(offset);

    image.style.zIndex = String(20 - distance);
    image.style.opacity = String(distance > 3 ? 0 : 1 - distance * 0.16);
    image.style.transform = `translate(-50%, -50%) translateX(${offset * step}px) translateZ(${-distance * 55}px) rotateY(${-offset * 12}deg) scale(${1 - distance * 0.1})`;
    image.tabIndex = distance > 3 ? -1 : 0;
    image.setAttribute('aria-hidden', String(distance > 3));
  });
};

const positionContentCards = () => {
  const step = Math.min(180, Math.max(72, contentCarousel.clientWidth * 0.14));
  contentCards.forEach((card, index) => {
    let offset = index - currentContentIndex;
    if (offset > contentSlides.length / 2) offset -= contentSlides.length;
    if (offset < -contentSlides.length / 2) offset += contentSlides.length;
    const distance = Math.abs(offset);

    card.style.zIndex = String(20 - distance);
    card.style.opacity = String(distance > 1 ? 0 : 1 - distance * 0.16);
    card.style.transform = `translate(-50%, -50%) translateX(${offset * step}px) translateZ(${-distance * 55}px) rotateY(${-offset * 12}deg) scale(${1 - distance * 0.1})`;
    card.tabIndex = distance > 1 ? -1 : 0;
    card.setAttribute('aria-hidden', String(distance > 1));
  });
  contentStatus.textContent = `Now showing ${contentSlides[currentContentIndex].title}`;
};

const updateContentPreview = () => {
  contentCards.forEach((card, index) => {
    const video = card.querySelector('video');
    if (index !== currentContentIndex || prefersReducedMotion.matches || contentLightbox.open) {
      video.pause();
      if (video.hasAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
      return;
    }

    if (!video.hasAttribute('src')) {
      video.src = contentSlides[index].src;
      video.preload = 'metadata';
      video.load();
    }

    video.play().catch((error) => {
      if (error.name !== 'AbortError') {
        console.error(`Could not play the ${contentSlides[index].title} preview:`, error);
      }
    });
  });
};

const showContent = (index) => {
  currentContentIndex = (index + contentSlides.length) % contentSlides.length;
  positionContentCards();
  updateContentPreview();
};

const updateContentPlayback = () => {
  clearInterval(contentAutoplayTimer);
  if (!prefersReducedMotion.matches && !isContentHovered && !activeContentPointer && !contentLightbox.open && !document.hidden) {
    contentAutoplayTimer = setInterval(() => showContent(currentContentIndex + 1), 8000);
  }
};

const openContentLightbox = (card) => {
  if (contentLightbox.open) return;

  const index = Number(card.dataset.index);
  contentLightboxTitle.textContent = contentSlides[index].title;
  contentLightboxVideo.src = contentSlides[index].src;
  contentLightbox.showModal();
  updateContentPreview();
  updateContentPlayback();
  contentLightboxVideo.play().catch((error) => {
    if (error.name !== 'AbortError') {
      console.error(`Could not play the ${contentSlides[index].title} video:`, error);
    }
  });
};

contentTrack.addEventListener('click', (event) => {
  if (suppressNextContentClick) {
    suppressNextContentClick = false;
    event.preventDefault();
    return;
  }

  const card = event.target.closest('.content-carousel-card');
  if (card) openContentLightbox(card);
});

document.getElementById('content-lightbox-close').addEventListener('click', () => contentLightbox.close());
contentLightbox.addEventListener('click', (event) => {
  if (event.target === contentLightbox) contentLightbox.close();
});
contentLightbox.addEventListener('close', () => {
  contentLightboxVideo.pause();
  contentLightboxVideo.removeAttribute('src');
  contentLightboxVideo.load();
  updateContentPreview();
  updateContentPlayback();
});

document.getElementById('content-next').addEventListener('click', () => showContent(currentContentIndex + 1));

contentCarouselStage.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;

  activeContentPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  contentCarouselStage.setPointerCapture(event.pointerId);
  updateContentPlayback();
});

contentCarouselStage.addEventListener('pointerup', (event) => {
  if (!activeContentPointer || event.pointerId !== activeContentPointer.id) return;

  const deltaX = event.clientX - activeContentPointer.x;
  const deltaY = event.clientY - activeContentPointer.y;
  activeContentPointer = null;

  if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
    suppressNextContentClick = true;
    window.setTimeout(() => {
      suppressNextContentClick = false;
    }, 0);
    showContent(currentContentIndex + (deltaX < 0 ? 1 : -1));
  }
  updateContentPlayback();
});

contentCarouselStage.addEventListener('pointercancel', () => {
  activeContentPointer = null;
  updateContentPlayback();
});

contentCarousel.addEventListener('mouseenter', () => {
  isContentHovered = true;
  updateContentPlayback();
});
contentCarousel.addEventListener('mouseleave', () => {
  isContentHovered = false;
  updateContentPlayback();
});

const showDesign = (index) => {
  currentDesignIndex = (index + designSlides.length) % designSlides.length;
  designStatus.textContent = `Now showing ${designSlides[currentDesignIndex].title}`;
  positionDesignCards();
};

const updatePlayback = () => {
  clearInterval(autoplayTimer);
  if (!prefersReducedMotion.matches && !isHovered && !activePointer && !designLightbox.open && !document.hidden) {
    autoplayTimer = setInterval(() => showDesign(currentDesignIndex + 1), 5000);
  }
};

const openDesignLightbox = (image) => {
  if (designLightbox.open) return;

  const design = designSlides[designCards.indexOf(image)];
  designLightboxImage.src = image.src;
  designLightboxImage.alt = image.alt;
  designLightboxTitle.textContent = design.title;
  designLightbox.showModal();
  updatePlayback();
};

designTrack.addEventListener('click', (event) => {
  if (suppressNextDesignClick) {
    suppressNextDesignClick = false;
    event.preventDefault();
    return;
  }

  const image = event.target.closest('.design-carousel-card');
  if (image) openDesignLightbox(image);
});

designTrack.addEventListener('keydown', (event) => {
  const image = event.target.closest('.design-carousel-card');
  if (image && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openDesignLightbox(image);
  }
});

document.getElementById('design-lightbox-close').addEventListener('click', () => designLightbox.close());
designLightbox.addEventListener('click', (event) => {
  if (event.target === designLightbox) designLightbox.close();
});
designLightbox.addEventListener('close', updatePlayback);

document.getElementById('design-next').addEventListener('click', () => showDesign(currentDesignIndex + 1));

designCarouselStage.addEventListener('pointerdown', (event) => {
  if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;

  activePointer = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    image: event.target.closest('.design-carousel-card')
  };
  designCarouselStage.setPointerCapture(event.pointerId);
  updatePlayback();
});

designCarouselStage.addEventListener('pointerup', (event) => {
  if (!activePointer || event.pointerId !== activePointer.id) return;

  const pointer = activePointer;
  const deltaX = event.clientX - pointer.x;
  const deltaY = event.clientY - pointer.y;
  activePointer = null;

  if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
    suppressNextDesignClick = true;
    window.setTimeout(() => {
      suppressNextDesignClick = false;
    }, 0);
    showDesign(currentDesignIndex + (deltaX < 0 ? 1 : -1));
  } else if (pointer.image && Math.abs(deltaY) <= 40) {
    openDesignLightbox(pointer.image);
  }
  updatePlayback();
});

designCarouselStage.addEventListener('pointercancel', () => {
  activePointer = null;
  updatePlayback();
});

designCarousel.addEventListener('mouseenter', () => {
  isHovered = true;
  updatePlayback();
});
designCarousel.addEventListener('mouseleave', () => {
  isHovered = false;
  updatePlayback();
});
window.addEventListener('resize', () => {
  positionDesignCards();
  positionContentCards();
}, { passive: true });
document.addEventListener('visibilitychange', () => {
  updatePlayback();
  updateContentPlayback();
});
prefersReducedMotion.addEventListener('change', () => {
  updatePlayback();
  updateContentPreview();
  updateContentPlayback();
});
positionDesignCards();
updatePlayback();
positionContentCards();
updateContentPreview();
updateContentPlayback();
