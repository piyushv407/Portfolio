document.addEventListener("DOMContentLoaded", () => {
  //  scroll
  document.querySelectorAll(".reveal").forEach((el) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
  });

  // Animate skill bars when you see
  document.querySelectorAll(".skill-card").forEach((card) => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        card.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width + "%";
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(card);
  });

  // Update nav links based on what section is showing
  const sections = [...document.querySelectorAll("section[id]")];
  const allLinks = [
    ...document.querySelectorAll(".nav-links a, .nav-drawer a"),
  ];

  window.addEventListener("scroll", () => {
    const current = sections.findLast(
      (s) => window.scrollY >= s.offsetTop - 120,
    )?.id;
    allLinks.forEach((link) => {
      const match = link.getAttribute("href") === "#" + current;
      link.style.color = match ? "var(--cyan)" : "";
    });
  });

  // Mobile nav drawer menu open/close
  const hamburger = document.getElementById("hamburger");
  const navDrawer = document.getElementById("nav-drawer");

  hamburger?.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navDrawer.classList.toggle("open");
  });

  // Close drawer if a link’s tapped
  navDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navDrawer.classList.remove("open");
    });
  });

  // Show message if contact form is submitted
  const contactForm = document.getElementById("contact-form");
  const formSuccess = document.getElementById("form-success");

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formSuccess) formSuccess.style.display = "block";
    contactForm.reset();
  });

  // On desktop, always close the mobile drawer
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      navDrawer?.classList.remove("open");
      hamburger?.classList.remove("open");
    }
  });
});
