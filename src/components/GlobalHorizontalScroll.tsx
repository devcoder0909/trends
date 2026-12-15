'use client';

import { useEffect } from 'react';

const HSCROLL_SELECTOR = '.chip-scroll, .table-shell, [data-hscroll="true"]';
const DRAG_THRESHOLD_PX = 6;

function findOverflowingScroller(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  let el: HTMLElement | null = target.closest(HSCROLL_SELECTOR);
  while (el) {
    if (el.scrollWidth > el.clientWidth + 2) {
      return el;
    }
    el = el.parentElement?.closest(HSCROLL_SELECTOR) ?? null;
  }
  return null;
}

export function GlobalHorizontalScroll() {
  useEffect(() => {
    let activeEl: HTMLElement | null = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let moved = false;
    let savedScrollBehavior = '';
    let savedScrollSnapType = '';
    let suppressClickUntil = 0;

    const restoreStyles = (el: HTMLElement) => {
      el.removeAttribute('data-dragging');
      el.style.scrollBehavior = savedScrollBehavior;
      el.style.scrollSnapType = savedScrollSnapType;
      savedScrollBehavior = '';
      savedScrollSnapType = '';
    };

    const syncOverflowHint = (el: HTMLElement) => {
      if (el.scrollWidth > el.clientWidth + 2) {
        el.setAttribute('data-hscroll-overflow', 'true');
      } else {
        el.removeAttribute('data-hscroll-overflow');
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !(e.target instanceof Element)) return;
      const el = e.target.closest(HSCROLL_SELECTOR);
      if (el instanceof HTMLElement) {
        syncOverflowHint(el);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      const scroller = findOverflowingScroller(e.target);
      if (!scroller) return;

      syncOverflowHint(scroller);
      activeEl = scroller;
      startX = e.clientX;
      startY = e.clientY;
      startScrollLeft = scroller.scrollLeft;
      moved = false;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activeEl) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!moved) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        // If user is clearly scrolling vertically, release horizontal drag capture.
        if (Math.abs(dy) > Math.abs(dx) * 1.4) {
          activeEl = null;
          return;
        }
        moved = true;
        savedScrollBehavior = activeEl.style.scrollBehavior;
        savedScrollSnapType = activeEl.style.scrollSnapType;
        activeEl.style.scrollBehavior = 'auto';
        activeEl.style.scrollSnapType = 'none';
        activeEl.setAttribute('data-dragging', 'true');
      }

      e.preventDefault();
      activeEl.scrollLeft = startScrollLeft - dx;
    };

    const endDrag = () => {
      if (!activeEl) return;
      if (moved) {
        suppressClickUntil = performance.now() + 120;
        restoreStyles(activeEl);
      }
      activeEl = null;
      moved = false;
    };

    const onDragStart = (e: DragEvent) => {
      if (findOverflowingScroller(e.target)) {
        e.preventDefault();
      }
    };

    const onClickCapture = (e: MouseEvent) => {
      if (performance.now() < suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        suppressClickUntil = 0;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!e.shiftKey || Math.abs(e.deltaY) === 0 || Math.abs(e.deltaX) > 0) return;
      const scroller = findOverflowingScroller(e.target);
      if (!scroller) return;
      e.preventDefault();
      scroller.scrollLeft += e.deltaY;
    };

    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: false });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    document.addEventListener('dragstart', onDragStart, true);
    document.addEventListener('click', onClickCapture, true);
    document.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      if (activeEl && moved) {
        restoreStyles(activeEl);
      }
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      document.removeEventListener('dragstart', onDragStart, true);
      document.removeEventListener('click', onClickCapture, true);
      document.removeEventListener('wheel', onWheel);
    };
  }, []);

  return null;
}
