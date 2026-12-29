import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.getElementById('site-header');

  // Subtle sticky navbar border on scroll
  ScrollTrigger.create({
    start: 'top -12',
    onEnter: () => header?.classList.add('is-scrolled'),
    onLeaveBack: () => header?.classList.remove('is-scrolled'),
  });

  // Clean native smooth anchor navigation
  document.querySelectorAll('[data-scroll-to]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const selector = link.getAttribute('data-scroll-to');
      const target = selector ? document.querySelector(selector) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  });

  // Snappy, restrained entrance reveals (no scroll hijacking)
  if (!prefersReduced) {
    gsap.fromTo(
      '[data-hero-reveal]',
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      },
    );

    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      );
    });
  }

  // Smooth 0.25s crossfade helper for tab & showcase transitions
  function crossfadeElements(elements, swapFn) {
    const valid = elements.filter(Boolean);
    if (prefersReduced || valid.length === 0) {
      swapFn();
      return;
    }

    gsap.killTweensOf(valid);
    gsap.to(valid, {
      opacity: 0,
      duration: 0.14,
      ease: 'power2.in',
      onComplete: () => {
        swapFn();
        gsap.to(valid, {
          opacity: 1,
          duration: 0.25,
          ease: 'power2.out',
        });
      },
    });
  }

  return {
    crossfadeElements,
    setScrollLocked: (locked) => {
      document.body.classList.toggle('is-locked', locked);
    },
  };
}
