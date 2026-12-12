import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export default function WorkshopGallery({ photos, variant = 'workshop' }) {
  const certificate = variant === 'certificate';
  const track = useRef(null);
  const drag = useRef(null);
  const swiped = useRef(false);
  const dimensions = useRef({ step: 0, cycle: 0 });
  const settleTimer = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useLayoutEffect(() => {
    const el = track.current;
    let previousWidth = 0;
    const resize = () => {
      if (el.clientWidth === previousWidth) return;
      previousWidth = el.clientWidth;
      const card = el.querySelector('figure');
      if (!card) return;
      const old = dimensions.current;
      const index = old.step ? Math.round((el.scrollLeft - old.cycle) / old.step) : 0;
      const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap);
      const cycle = step * photos.length;
      dimensions.current = { step, cycle };
      el.scrollTo({ left: cycle + ((index % photos.length + photos.length) % photos.length) * step, behavior: 'instant' });
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(settleTimer.current);
    };
  }, [photos.length]);

  function normalizePosition() {
    const el = track.current;
    const { cycle, step } = dimensions.current;
    if (!el || !cycle || drag.current) return;
    if (el.scrollLeft < cycle - 1 || el.scrollLeft >= cycle * 2 - 1) {
      let offset = ((el.scrollLeft - cycle) % cycle + cycle) % cycle;
      if (offset < 1 || cycle - offset < 1) offset = 0;
      // The adjacent copies look identical, so this reset is invisible.
      el.scrollTo({ left: cycle + offset, behavior: 'instant' });
    }
    if (certificate) setActive(((Math.round((el.scrollLeft - cycle) / step) % photos.length) + photos.length) % photos.length);
  }

  function scheduleNormalize() {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(normalizePosition, 180);
  }

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    media.addEventListener('change', update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(track.current);
    return () => {
      media.removeEventListener('change', update);
      observer.disconnect();
    };
  }, []);

  function move(direction) {
    const el = track.current;
    normalizePosition();
    el.scrollTo({ left: el.scrollLeft + direction * dimensions.current.step, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  useEffect(() => {
    if (reducedMotion || hovered || focused || dragging || !visible) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) move(1);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hovered, focused, dragging, visible]);

  function endDrag(event) {
    drag.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    scheduleNormalize();
  }

  return (
    <div
      className={`workshop-gallery${certificate ? ' certificate-carousel' : ''}`}
      ref={track}
      role="region"
      aria-roledescription="carousel"
      aria-label={certificate ? 'Certificate photos' : 'Cupping and recovery demonstrations'}
      tabIndex={0}
      data-dragging={dragging || undefined}
      onScroll={scheduleNormalize}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          if (certificate) event.currentTarget.focus();
          setFocused(true);
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onPointerDown={(event) => {
        swiped.current = false;
        setFocused(false);
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
        setDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!drag.current) return;
        if (Math.abs(drag.current.x - event.clientX) > 5) swiped.current = true;
        event.preventDefault();
        event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
      }}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={() => { drag.current = null; setDragging(false); }}
      onClickCapture={(event) => {
        if (swiped.current) {
          event.preventDefault();
          swiped.current = false;
        }
      }}
    >
      {[0, 1, 2].flatMap((copy) => photos.map((photo, i) => {
        const image = <img src={photo.src} alt={copy === 1 ? photo.alt : ''} loading="lazy" width={photo.width || 640} height={photo.height || 480} style={{ objectFit: photo.fit || (certificate ? 'contain' : 'cover') }} draggable="false" />;
        return (
          <figure className={certificate ? 'certificate-preview certificate-slide' : undefined} key={`${copy}-${photo.src}`} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${photos.length}`} aria-hidden={copy !== 1 || undefined} data-copy={copy} data-photo-index={i}>
            {certificate ? (
              <a href={photo.src} target="_blank" rel="noreferrer" aria-label={`Open certificate photo ${i + 1} at full size`} tabIndex={copy === 1 && i === active ? 0 : -1} draggable="false">{image}</a>
            ) : image}
            {!certificate && <figcaption>{photo.caption}</figcaption>}
          </figure>
        );
      }))}
    </div>
  );
}
