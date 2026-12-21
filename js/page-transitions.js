const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const pageTransitionKey = "christmas-guide-page-transition-destination";
const pendingDestination = sessionStorage.getItem(pageTransitionKey);

if (pendingDestination) {
  sessionStorage.removeItem(pageTransitionKey);
  const destination = new URL(pendingDestination, window.location.href);

  if (
    !prefersReducedMotion.matches
    && destination.origin === window.location.origin
    && destination.pathname === window.location.pathname
    && destination.search === window.location.search
  ) {
    document.body.classList.add("page-is-entering");
  }
}

document.addEventListener("click", (event) => {
  if (
    prefersReducedMotion.matches
    || event.defaultPrevented
    || event.button !== 0
    || event.metaKey
    || event.ctrlKey
    || event.shiftKey
    || event.altKey
  ) {
    return;
  }

  const clickedElement = event.target;

  if (!(clickedElement instanceof Element)) {
    return;
  }

  const link = clickedElement.closest("a[href]");

  if (!(link instanceof HTMLAnchorElement) || link.hasAttribute("download")) {
    return;
  }

  if (link.target && link.target.toLowerCase() !== "_self") {
    return;
  }

  const destination = new URL(link.href, window.location.href);

  if (
    destination.protocol !== window.location.protocol
    || destination.origin !== window.location.origin
    || (destination.pathname === window.location.pathname && destination.search === window.location.search)
  ) {
    return;
  }

  event.preventDefault();

  if (document.body.classList.contains("page-is-leaving")) {
    return;
  }

  sessionStorage.setItem(pageTransitionKey, destination.href);
  document.body.classList.add("page-is-leaving");
  window.setTimeout(() => {
    window.location.assign(destination.href);
  }, 300);
});

if (!prefersReducedMotion.matches && "IntersectionObserver" in window) {
  const secondPage = document.querySelector(".crossfade-panel");

  if (secondPage) {
    secondPage.classList.add("fade-transition-ready");

    const pageTransitionObserver = new IntersectionObserver(([entry]) => {
      secondPage.classList.toggle("is-in-view", entry.isIntersecting);
    }, { rootMargin: "-12% 0px -12% 0px", threshold: 0.08 });

    pageTransitionObserver.observe(secondPage.querySelector(".crossfade-panel__content") || secondPage);
  }

  const sectionFadeTargets = document.querySelectorAll([
    ".greeting",
    ".signature",
    ".crossfade-panel__content",
    ".event-section__inner",
    ".event-footer"
  ].join(", "));

  const sectionFadeObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("is-in-view", entry.isIntersecting);
    }
  }, { rootMargin: "-20% 0px -20% 0px", threshold: 0.08 });

  for (const target of sectionFadeTargets) {
    target.classList.add("section-fade");
    sectionFadeObserver.observe(target);
  }

  const revealTargets = document.querySelectorAll([
    ".crossfade-intro",
    ".countdown-panel",
    ".event-section__inner > .section-eyebrow",
    ".event-section__inner > .section-heading",
    ".event-section__inner > .section-intro",
    ".event-section__inner > .event-summary",
    ".location-list__heading",
    ".location-list__hint",
    ".location-card",
    ".program-card",
    ".program-note",
    ".music-inner > div",
    ".event-footer",
    ".location-detail-card",
    ".location-page-footer"
  ].join(", "));

  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  for (const target of revealTargets) {
    target.classList.add("scroll-reveal");
    revealObserver.observe(target);
  }
}
