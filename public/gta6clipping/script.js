/**
 * PenduClipper — Editorial Interactions, Marquees & Checkout Modal
 */

document.addEventListener("DOMContentLoaded", () => {
  initWordReveals();
  initFadeReveals();
  initHorizontalMarquees();
  initFaqAccordions();
  initMobileNav();
  initMobileCarousel();
  initActiveNavTracking();
  initCheckoutModal();
});

/* --------------------------------------------------------------------------
   1. Word-by-Word Staggered Scroll Reveals
   -------------------------------------------------------------------------- */
function initWordReveals() {
  const headings = document.querySelectorAll("[data-reveal-words]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  headings.forEach((heading) => {
    let wordIndex = 0;

    function wrapTextNodes(node, extraClass = "") {
      const children = Array.from(node.childNodes);
      children.forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          const fragment = document.createDocumentFragment();

          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.appendChild(document.createTextNode(part));
            } else {
              const span = document.createElement("span");
              span.className = extraClass ? `reveal-word ${extraClass}` : "reveal-word";
              span.style.setProperty("--word-delay", `${0.12 + wordIndex * 0.045}s`);
              span.textContent = part;
              if (reducedMotion) span.classList.add("is-visible");
              fragment.appendChild(span);
              wordIndex += 1;
            }
          });

          node.replaceChild(fragment, child);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
          const isSerif = child.classList.contains("serif-italic");
          wrapTextNodes(child, isSerif ? "serif-italic" : "");
          if (isSerif) {
            child.classList.remove("serif-italic");
          }
        }
      });
    }

    wrapTextNodes(heading);

    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal-word").forEach((w) => {
              w.classList.add("is-visible");
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(heading);
  });
}

function initFadeReveals() {
  const items = document.querySelectorAll(".reveal-fade");
  if (!items.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. WAAPI Infinite Horizontal Marquees (Earning Cards & Free Tool Ticker)
   -------------------------------------------------------------------------- */
function initHorizontalMarquees() {
  const containers = document.querySelectorAll("[data-marquee-speed]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  containers.forEach((container) => {
    const track = container.querySelector(".marquee-track");
    if (!track) return;

    const baseItems = Array.from(track.children);
    if (!baseItems.length) return;

    for (let copy = 0; copy < 2; copy += 1) {
      baseItems.forEach((item) => {
        const clone = item.cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      });
    }

    const speed = Number(container.dataset.marqueeSpeed) || 38;
    const hoverFactor = Number(container.dataset.hoverFactor) || 0.4;
    const direction = container.dataset.direction || "left";

    let anim = null;

    function startAnimation() {
      if (anim) anim.cancel();

      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      const singleSetWidth =
        baseItems.reduce((sum, el) => sum + el.getBoundingClientRect().width, 0) +
        gap * baseItems.length;

      if (singleSetWidth <= 0) return;

      const fromX = direction === "right" ? -singleSetWidth : 0;
      const toX = direction === "right" ? 0 : -singleSetWidth;
      const durationMs = (singleSetWidth / speed) * 1000;

      anim = track.animate(
        [
          { transform: `translate3d(${fromX}px, 0, 0)` },
          { transform: `translate3d(${toX}px, 0, 0)` },
        ],
        {
          duration: durationMs,
          iterations: Infinity,
          easing: "linear",
        }
      );
    }

    container.addEventListener("mouseenter", () => {
      if (anim) anim.playbackRate = hoverFactor;
    });

    container.addEventListener("mouseleave", () => {
      if (anim) anim.playbackRate = 1;
    });

    const visObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!anim) return;
          if (entry.isIntersecting && !document.hidden) {
            anim.play();
          } else {
            anim.pause();
          }
        });
      },
      { threshold: 0.01 }
    );

    visObserver.observe(container);

    window.addEventListener("load", startAnimation);
    window.addEventListener("resize", debounce(startAnimation, 200));
    startAnimation();
  });
}

/* --------------------------------------------------------------------------
   3. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordions() {
  const triggers = document.querySelectorAll(".faq-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;

      const isOpen = item.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });
}

/* --------------------------------------------------------------------------
   4. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return;

  function setOpen(open) {
    btn.setAttribute("aria-expanded", String(open));
    if (open) {
      drawer.removeAttribute("hidden");
    } else {
      drawer.setAttribute("hidden", "");
    }
  }

  btn.addEventListener("click", () => {
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    setOpen(!isExpanded);
  });

  drawer.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
}

/* --------------------------------------------------------------------------
   5. Mobile Earning Cards Carousel
   -------------------------------------------------------------------------- */
function initMobileCarousel() {
  const track = document.getElementById("mobile-carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (!track || !prevBtn || !nextBtn) return;

  const slides = Array.from(track.children);
  let index = 0;

  function updateCarousel() {
    if (!slides.length) return;
    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 14;
    track.style.transform = `translate3d(-${index * (slideWidth + gap)}px, 0, 0)`;
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    updateCarousel();
  });

  window.addEventListener("resize", debounce(updateCarousel, 150));
}

/* --------------------------------------------------------------------------
   6. Active Nav Pill State on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const sectionIds = ["top", "services", "stack", "pricing", "faq"];
  const navLinks = document.querySelectorAll("[data-nav]");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* --------------------------------------------------------------------------
   7. Checkout Modal (INR 499)
   -------------------------------------------------------------------------- */
function initCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  const closeBtn = document.getElementById("checkout-close");
  const openBtns = document.querySelectorAll("[data-open-checkout]");
  const form = document.getElementById("checkout-form");
  const statusBox = document.getElementById("checkout-status");
  const payBtns = document.querySelectorAll("[data-pay-method]");

  if (!modal || !form) return;

  let selectedMethod = "UPI / GPay";

  function openModal() {
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    statusBox.setAttribute("hidden", "");
    document.getElementById("buyer-name")?.focus();
  }

  function closeModal() {
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  openBtns.forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hasAttribute("hidden")) {
      closeModal();
    }
  });

  payBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      payBtns.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selectedMethod = btn.dataset.payMethod || "UPI / GPay";
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("buyer-name")?.value || "").trim();
    const email = (document.getElementById("buyer-email")?.value || "").trim();

    if (!name || !email || !email.includes("@")) {
      statusBox.textContent = "Please enter your name and a valid delivery email address.";
      statusBox.removeAttribute("hidden");
      return;
    }

    // Replace with your live Razorpay / Cashfree / Gumroad / Lemon Squeezy URL:
    // window.location.href = "https://rzp.io/l/your-payment-link";
    statusBox.innerHTML =
      `<strong>Order ready (${selectedMethod} — ₹499)</strong><br/>` +
      `Prepared for <strong>${escapeHtml(name)}</strong> (${escapeHtml(email)}). ` +
      `Connect your live Razorpay, Cashfree, or Gumroad link in <code>script.js</code> to process payments.`;
    statusBox.removeAttribute("hidden");
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

function debounce(fn, wait) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}
