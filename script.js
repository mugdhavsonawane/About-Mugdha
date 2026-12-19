(() => {
  // Mark the navigation link that matches the current page.
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll(".top-nav a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === current) a.classList.add("active");
  });

  // Show the current year in the footer.
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Find the existing mobile navigation controls.
  const nav = document.getElementById("primary-nav");
  const btn = document.querySelector(".nav-toggle");
  if (!nav || !btn) return;

  // Open the mobile navigation and update its accessible labels.
  const openMenu = () => {
    nav.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-label", "Close menu");
  };

  // Close the mobile navigation and reset its accessible labels.
  const closeMenu = () => {
    nav.classList.remove("is-open");
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Open menu");
  };

  // Toggle the mobile navigation when its button is clicked.
  btn.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    if (isOpen) closeMenu();
    else openMenu();
  });

  // Close the mobile navigation when a navigation link is followed.
  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", closeMenu);
  });

  // Close the navigation when the visitor clicks outside it.
  document.addEventListener("click", (e) => {
    if (e.target.closest("#primary-nav") || e.target.closest(".nav-toggle")) return;
    closeMenu();
  });

  // Close the mobile navigation using Escape.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Reset the mobile menu if the viewport becomes desktop-sized.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });

  // Reset the mobile menu when a page is restored from browser history.
  window.addEventListener("pageshow", closeMenu);
})();

// Load the chatbot's separate stylesheet on every page without editing any HTML.
const chatbotStyles = document.createElement("link");
chatbotStyles.rel = "stylesheet";
chatbotStyles.href = "chatbot.css";
document.head.appendChild(chatbotStyles);

// Load the chatbot UI; every current page already includes script.js.
const chatbotScript = document.createElement("script");
chatbotScript.src = "chatbot.js";
document.body.appendChild(chatbotScript);