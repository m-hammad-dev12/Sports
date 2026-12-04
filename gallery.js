(function () {
  'use strict';

  const tiles = [...document.querySelectorAll('[data-gallery-image]')];
  const viewer = document.querySelector('#galleryViewer');
  const photo = document.querySelector('#galleryFullImage');
  const position = document.querySelector('#galleryPosition');
  const caption = document.querySelector('#galleryCaption');
  const close = viewer.querySelector('.gallery-viewer-close');
  let selected = 0;
  let opener;

  function show(index) {
    selected = (index + tiles.length) % tiles.length;
    const source = tiles[selected].querySelector('img');
    photo.src = source.src;
    photo.alt = source.alt;
    caption.textContent = source.alt;
    position.textContent = (selected + 1) + ' of ' + tiles.length;
  }

  tiles.forEach((tile, index) => tile.addEventListener('click', () => {
    opener = tile;
    show(index);
    viewer.showModal();
    document.body.classList.add('gallery-open');
  }));
  viewer.querySelector('[data-gallery-prev]').addEventListener('click', () => show(selected - 1));
  viewer.querySelector('[data-gallery-next]').addEventListener('click', () => show(selected + 1));
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const frame = viewer.getBoundingClientRect();
    if (event.clientX < frame.left || event.clientX > frame.right ||
        event.clientY < frame.top || event.clientY > frame.bottom) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    show(selected + (event.key === 'ArrowRight' ? 1 : -1));
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('gallery-open');
    opener?.focus({preventScroll:true});
  });
})();
