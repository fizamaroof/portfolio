// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar background on scroll + scroll progress bar
const nav = document.getElementById("nav");
const progress = document.getElementById("scrollProgress");

function onScroll() {
  const scrolled = window.scrollY;
  nav.classList.toggle("nav--scrolled", scrolled > 20);

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrolled / docHeight) * 100 : 0;
  progress.style.width = pct + "%";
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("is-open");
  toggle.classList.toggle("is-open", open);
});

links.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("is-open");
    toggle.classList.remove("is-open");
  });
});

// Reveal on scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // slight stagger for grouped elements
        entry.target.style.transitionDelay = (i % 4) * 60 + "ms";
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
