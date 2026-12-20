(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navItems = [...document.querySelectorAll(".nav-link")];
  const revealItems = document.querySelectorAll(".reveal");
  const form = document.getElementById("project-form");
  const message = document.getElementById("form-message");
  const toast = document.getElementById("toast");

  // Header appearance on scroll.
  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 18);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Accessible mobile navigation.
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  });
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
  document.addEventListener("click", event => {
    if (!navLinks.contains(event.target) && !menuButton.contains(event.target)) {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  // Reveal elements as they enter the viewport.
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Highlight the active navigation section.
  const sections = [...document.querySelectorAll("main section[id], main section.hero")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id || "top";
        navItems.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Project brief: open WhatsApp with a pre-filled message.
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const brief = [
      "أهلاً TECHNOVA، عندي طلب مشروع جديد:",
      `الاسم: ${String(data.get("name") || "").trim()}`,
      `رقم الهاتف: ${String(data.get("phone") || "").trim()}`,
      `نوع المشروع: ${String(data.get("type") || "").trim()}`,
      `تفاصيل المشروع: ${String(data.get("details") || "").trim()}`
    ].join("\n");
    const whatsappUrl = `https://wa.me/201127062827?text=${encodeURIComponent(brief)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    message.textContent = "فتحنا واتساب برسالة جاهزة بتفاصيل مشروعك. راجعها واضغط إرسال.";
    showToast("رسالتك جاهزة على واتساب.");
  });

  // Subtle pointer-following light on service cards.
  document.querySelectorAll(".service-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, { passive: true });
  });


  // Interactive education-platform preview tabs.
  const demoTabs = [...document.querySelectorAll(".demo-tab")];
  const demoPanels = [...document.querySelectorAll(".demo-panel")];
  demoTabs.forEach(tab => tab.addEventListener("click", () => {
    const selected = tab.dataset.demo;
    demoTabs.forEach(item => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    demoPanels.forEach(panel => {
      const active = panel.dataset.panel === selected;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
  }));

  document.getElementById("year").textContent = new Date().getFullYear();
})();