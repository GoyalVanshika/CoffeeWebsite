/* ==========================================================
   Brew Haven — script.js
   Beginner-friendly, commented section by section:
   1. Header scroll state + mobile nav
   2. Menu category filter
   3. Scroll-triggered fade-ins (IntersectionObserver)
   4. About stats count-up
   5. Roast strength slider
   6. Review carousel
   7. Signup form validation
   ========================================================== */

document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- 1. Header scroll state + mobile nav ---------- */
const header = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
});

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
});

// Close mobile nav after tapping a link
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- 2. Menu category filter ---------- */
const tabButtons = document.querySelectorAll(".tab-btn");
const menuItems = document.querySelectorAll(".menu-item");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Update active tab styling
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    const category = button.dataset.category;

    menuItems.forEach((item) => {
      const matches = category === "all" || item.dataset.category === category;
      item.classList.toggle("hidden-item", !matches);
    });
  });
});

/* ---------- 3. Scroll-triggered fade-ins ---------- */
const fadeTargets = document.querySelectorAll(".menu-item");

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

fadeTargets.forEach((el) => fadeObserver.observe(el));

/* ---------- 4. About stats count-up ---------- */
const statNumbers = document.querySelectorAll(".stat-num");

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200; // ms
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

statNumbers.forEach((el) => statsObserver.observe(el));

/* ---------- 5. Roast strength slider ---------- */
const roastSlider = document.getElementById("roastSlider");
const roastName = document.getElementById("roastName");
const roastDesc = document.getElementById("roastDesc");
const roastFill = document.getElementById("roastFill");

const roastProfiles = {
  1: {
    name: "Light Roast",
    desc: "Bright and tea-like, with the most acidity and the clearest sense of where the bean grew.",
    color: "#D8B171",
  },
  2: {
    name: "Light-Medium Roast",
    desc: "Still fruity and lively, with a little more body starting to show up underneath.",
    color: "#C9A05F",
  },
  3: {
    name: "Medium Roast",
    desc: "Balanced and rounded, with the bean's own character still in front. A safe, satisfying place to start.",
    color: "#B08549",
  },
  4: {
    name: "Medium-Dark Roast",
    desc: "Deeper and heavier, caramel and toasted notes starting to lead over the origin flavor.",
    color: "#8A6438",
  },
  5: {
    name: "Dark Roast",
    desc: "Bold, smoky, low acidity. The roast itself is now most of what you're tasting.",
    color: "#5C4028",
  },
};

function updateRoast(value) {
  const profile = roastProfiles[value];
  roastName.textContent = profile.name;
  roastDesc.textContent = profile.desc;
  roastFill.style.fill = profile.color;
}

roastSlider.addEventListener("input", (e) => updateRoast(e.target.value));
updateRoast(roastSlider.value); // set initial state on load

/* ---------- 6. Review carousel ---------- */
const reviewTrack = document.getElementById("reviewTrack");
const reviewSlides = document.querySelectorAll(".review-slide");
const prevBtn = document.getElementById("prevReview");
const nextBtn = document.getElementById("nextReview");
const dotsWrap = document.getElementById("reviewDots");

let currentReview = 0;

// Build the dot indicators dynamically, one per slide
reviewSlides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.classList.add("dot");
  dot.setAttribute("aria-label", `Go to review ${index + 1}`);
  if (index === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goToReview(index));
  dotsWrap.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function goToReview(index) {
  currentReview = (index + reviewSlides.length) % reviewSlides.length;
  reviewTrack.style.transform = `translateX(-${currentReview * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle("active", i === currentReview));
}

prevBtn.addEventListener("click", () => goToReview(currentReview - 1));
nextBtn.addEventListener("click", () => goToReview(currentReview + 1));

/* ---------- 7. Signup form validation ---------- */
const signupForm = document.getElementById("signupForm");
const nameInput = document.getElementById("nameInput");
const emailInput = document.getElementById("emailInput");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

function isValidEmail(value) {
  // Simple, readable pattern: something@something.something
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  if (nameInput.value.trim().length === 0) {
    nameError.textContent = "Please enter your name.";
    nameInput.classList.add("invalid");
    isValid = false;
  } else {
    nameError.textContent = "";
    nameInput.classList.remove("invalid");
  }

  if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.classList.add("invalid");
    isValid = false;
  } else {
    emailError.textContent = "";
    emailInput.classList.remove("invalid");
  }

  if (isValid) {
    formSuccess.hidden = false;
    signupForm.reset();
    setTimeout(() => { formSuccess.hidden = true; }, 4000);
  }
});