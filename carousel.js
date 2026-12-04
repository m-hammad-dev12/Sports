(function () {
  'use strict';

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const autopauseDelay = 4500;
  const settleDelay = 160;

  document.querySelectorAll('[data-carousel]').forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const previous = carousel.querySelector('[data-prev]');
    const next = carousel.querySelector('[data-next]');
    const autoplay = carousel.querySelector('[data-autoplay]');
    const slides = [...track.children];
    if (!slides.length) return;

    const count = slides.length;
    const canLoop = count > 4;
    if (canLoop) {
      const copies = slides.map(slide => {
        const copy = slide.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        copy.tabIndex = -1;
        return copy;
      });
      track.prepend(...copies);
      track.append(...copies.map(copy => copy.cloneNode(true)));
    }

    let start = 0;
    let stride = 0;
    let cycle = 0;
    let timer;
    let settleTimer;
    let visible = false;
    let playing = true;
    let hovering = false;
    let pointer = null;
    let suppressClickUntil = 0;

    function schedule() {
      clearTimeout(timer);
      const focus = document.activeElement;
      if (!playing || reducedMotion.matches || !visible || document.hidden || hovering || pointer ||
          (focus !== autoplay && carousel.contains(focus))) return;
      timer = setTimeout(() => advance(1), autopauseDelay);
    }

    function updateControls() {
      previous.disabled = !canLoop && track.scrollLeft < 1;
      next.disabled = !canLoop && track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      autoplay.hidden = !canLoop || reducedMotion.matches;
      autoplay.classList.toggle('is-playing', playing);
      autoplay.setAttribute('aria-label',
        (playing ? 'Pause' : 'Play') + ' automatic ' + autoplay.dataset.label + ' scrolling');
    }

    function measure() {
      const oldIndex = stride ? Math.round((track.scrollLeft - start) / stride) : 0;
      const first = track.children[0].getBoundingClientRect().left;
      stride = count > 1 ? track.children[1].getBoundingClientRect().left - first : 0;
      start = canLoop ? slides[0].getBoundingClientRect().left - first : 0;
      cycle = stride * count;
      const index = canLoop ? (oldIndex % count + count) % count : Math.max(0, oldIndex);
      track.scrollLeft = start + index * stride;
      updateControls();
      schedule();
    }

    function settle() {
      if (canLoop && cycle) {
        const relative = track.scrollLeft - start;
        if (relative < -1 || relative >= cycle - 1) {
          const index = Math.round(relative / stride);
          track.scrollLeft = start + ((index % count + count) % count) * stride;
        }
      }
      updateControls();
      schedule();
    }

    function moveTo(left) {
      track.scrollTo({left, behavior:reducedMotion.matches ? 'instant' : 'smooth'});
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, settleDelay);
    }

    function advance(direction) {
      if (!stride) return;
      clearTimeout(timer);
      moveTo(Math.round(track.scrollLeft / stride + direction) * stride);
    }

    previous.addEventListener('click', () => advance(-1));
    next.addEventListener('click', () => advance(1));
    autoplay.addEventListener('click', () => {
      playing = !playing;
      updateControls();
      schedule();
    });
    carousel.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovering = true;
      schedule();
    });
    carousel.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      hovering = false;
      schedule();
    });
    carousel.addEventListener('focusin', schedule);
    carousel.addEventListener('focusout', () => setTimeout(schedule, 0));
    track.addEventListener('scroll', () => {
      clearTimeout(timer);
      clearTimeout(settleTimer);
      if (!pointer) settleTimer = setTimeout(settle, settleDelay);
    }, {passive:true});
    track.addEventListener('dragstart', event => event.preventDefault());
    track.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = {id:event.pointerId, x:event.clientX, y:event.clientY, left:track.scrollLeft, dragging:false};
      clearTimeout(timer);
      clearTimeout(settleTimer);
    });
    track.addEventListener('pointermove', event => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const distance = event.clientX - pointer.x;
      if (!pointer.dragging) {
        if (Math.abs(distance) < 8 || Math.abs(distance) <= Math.abs(event.clientY - pointer.y)) return;
        pointer.dragging = true;
        track.classList.add('is-dragging');
        track.setPointerCapture(event.pointerId);
      }
      track.scrollLeft = pointer.left - distance;
    });
    function finishDrag(event) {
      if (!pointer || event.pointerId !== pointer.id) return;
      const drag = pointer;
      pointer = null;
      if (!drag.dragging || !stride) {
        schedule();
        return;
      }
      suppressClickUntil = performance.now() + 350;
      const target = Math.round(track.scrollLeft / stride) * stride;
      track.classList.remove('is-dragging');
      moveTo(target);
    }
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
    track.addEventListener('click', event => {
      if (event.detail && performance.now() < suppressClickUntil) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, true);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, {threshold:0.25});
    observer.observe(carousel);
    new ResizeObserver(measure).observe(track);
    document.addEventListener('visibilitychange', schedule);
    reducedMotion.addEventListener('change', () => { updateControls(); schedule(); });
    measure();
  });
})();
