const text = "Hi, We are Millennium Software Corporation";
const speed = 100; // typing speed
const deleteSpeed = 50; // deleting speed
const delayAfterTyping = 2000; // wait before deleting
let index = 0;
let isDeleting = false;

function typeEffectLoop() {
  const typewriter = document.getElementById("typewriter");

  if (!isDeleting && index <= text.length) {
    typewriter.innerHTML = text.substring(0, index);
    index++;
    setTimeout(typeEffectLoop, speed);
  } else if (isDeleting && index >= 0) {
    typewriter.innerHTML = text.substring(0, index);
    index--;
    setTimeout(typeEffectLoop, deleteSpeed);
  } else {
    isDeleting = !isDeleting;
    setTimeout(typeEffectLoop, delayAfterTyping);
  }
}

window.onload = () => {
  typeEffectLoop();
};

// scroll effect for navbar
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// optional: email form
document.querySelector(".email-form").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for subscribing!");
});

window.addEventListener("scroll", () => {
  document.querySelectorAll(".card").forEach((card) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      card.classList.add("visible");
    }
  });
});

const counters = document.querySelectorAll(".counter");
let counted = false;

function runCounters() {
  if (counted) return; // Only run once
  const sectionTop = document
    .getElementById("counter-section")
    .getBoundingClientRect().top;
  if (sectionTop < window.innerHeight - 100) {
    counters.forEach((counter) => {
      const target = +counter.getAttribute("data-target");
      let count = 0;

      const increment = target / 100;

      const updateCount = () => {
        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = target;
        }
      };

      updateCount();
    });
    counted = true;
  }
}

window.addEventListener("scroll", runCounters);

// Portfolio data - CHANGE IMAGES HERE
const portfolioData = [
  {
    id: 1,
    category: "web",
    name: "Shopping Website Platform",
    description:
      "Discover, browse, and shop your favorite products all in one place—fast, easy, and secure",
    image:
      "https://cdn.dribbble.com/userupload/15113944/file/original-af5b78a119072e01aa547b9a0448aa2c.jpg?resize=752x&vertical=center",
  },
  {
    id: 2,
    category: "web",
    name: "SuperMarket Wbsite Platform",
    description:
      "Fresh products, great deals, all under one roof.",
    image:
      "https://cdn.dribbble.com/users/6175319/screenshots/17045733/media/628496d6b787e01d12b03f6c4db54864.png?format=webp&resize=1440x&vertical=center",
  },
  {
    id: 3,
    category: "web",
    name: "POS System Website Platform",
    description:
      "Streamline sales, manage inventory, and grow your business effortlessly.",
    image:
      "https://cdn.dribbble.com/userupload/16389744/file/original-93d33138705d7e169f722f1021109da1.jpg?resize=400x0",
  },
  {
    id: 5,
    category: "SocialMedia",
    name: "Social Media Marketing",
    description:
      "Boost your brand. Engage your audience. Grow your sales",
    image:
      "https://leadsync.me/blog/wp-content/uploads/2023/10/Social-Media.jpg.webp",
  },
];

// Function to render portfolio items
function renderPortfolio(items) {
  const grid = document.getElementById("portfolioGrid");
  grid.innerHTML = "";

  items.forEach((item) => {
    const portfolioItem = document.createElement("div");
    portfolioItem.className = "portfolio-item";
    portfolioItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="portfolio-image">
                    <div class="portfolio-overlay">
                        <div class="portfolio-info">
                            <div class="portfolio-category">${item.category}</div>
                            <div class="portfolio-name">${item.name}</div>
                            <div class="portfolio-description">${item.description}</div>
                        </div>
                    </div>
                `;
    grid.appendChild(portfolioItem);
  });
}

// Function to filter portfolio items
function filterPortfolio(category) {
  if (category === "all") {
    renderPortfolio(portfolioData);
  } else {
    const filtered = portfolioData.filter((item) => item.category === category);
    renderPortfolio(filtered);
  }
}

// Event listeners for filter tabs
document.querySelectorAll(".filter-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active class from all tabs
    document
      .querySelectorAll(".filter-tab")
      .forEach((t) => t.classList.remove("active"));
    // Add active class to clicked tab
    tab.classList.add("active");
    // Filter portfolio
    filterPortfolio(tab.dataset.filter);
  });
});

// Initial render
renderPortfolio(portfolioData);

// FUNCTION TO CHANGE IMAGES PROGRAMMATICALLY
function updatePortfolioImages(newImages) {
  // newImages should be an array of objects with id and image properties
  // Example: [{id: 1, image: 'new-image-url.jpg'}, {id: 2, image: 'another-image.jpg'}]

  newImages.forEach((update) => {
    const item = portfolioData.find((p) => p.id === update.id);
    if (item) {
      item.image = update.image;
    }
  });

  // Re-render the current view
  const activeTab = document.querySelector(".filter-tab.active");
  filterPortfolio(activeTab.dataset.filter);
}

// EXAMPLE USAGE - Uncomment to test changing images:
/*
        setTimeout(() => {
            updatePortfolioImages([
                {id: 1, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'},
                {id: 2, image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop'}
            ]);
        }, 3000);
        */

function toggleFAQ(element) {
  const faqItem = element.parentElement;
  const faqAnswer = faqItem.querySelector(".faq-answer");
  const isActive = faqItem.classList.contains("active");

  // Close all other FAQ items
  document.querySelectorAll(".faq-item").forEach((item) => {
    if (item !== faqItem) {
      item.classList.remove("active");
      item.querySelector(".faq-answer").classList.remove("active");
    }
  });

  // Toggle current FAQ item
  if (isActive) {
    faqItem.classList.remove("active");
    faqAnswer.classList.remove("active");
  } else {
    faqItem.classList.add("active");
    faqAnswer.classList.add("active");
  }
}

// Add smooth scrolling behavior
document.addEventListener("DOMContentLoaded", function () {
  // Animate FAQ items on load
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";

    setTimeout(() => {
      item.style.transition = "all 0.6s ease";
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, index * 100);
  });
});

// Add keyboard accessibility
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    if (e.target.classList.contains("faq-question")) {
      e.preventDefault();
      toggleFAQ(e.target);
    }
  }
});

// Make FAQ questions focusable for accessibility
document.querySelectorAll(".faq-question").forEach((question) => {
  question.setAttribute("tabindex", "0");
  question.setAttribute("role", "button");
  question.setAttribute("aria-expanded", "false");
});

let currentSlideIndex = 0;
const slides = document.querySelectorAll(".testimonial-slide");
const dots = document.querySelectorAll(".nav-dot");
const totalSlides = slides.length;

function showSlide(index) {
  // Hide all slides
  slides.forEach((slide) => slide.classList.remove("active"));
  dots.forEach((dot) => dot.classList.remove("active"));

  // Show current slide
  slides[index].classList.add("active");
  dots[index].classList.add("active");
}

function nextSlide() {
  currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
  showSlide(currentSlideIndex);
}

function prevSlide() {
  currentSlideIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
  showSlide(currentSlideIndex);
}

function currentSlide(index) {
  currentSlideIndex = index - 1;
  showSlide(currentSlideIndex);
}

// Auto-slide functionality (optional)
setInterval(() => {
  nextSlide();
}, 5000); // Change slide every 5 seconds



        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // Show/hide scroll to top button based on scroll position
        window.addEventListener('scroll', function() {
            const scrollButton = document.querySelector('.scroll-to-top');
            if (window.pageYOffset > 300) {
                scrollButton.style.display = 'flex';
            } else {
                scrollButton.style.display = 'none';
            }
        });

        // Initially hide the scroll button
        document.addEventListener('DOMContentLoaded', function() {
            document.querySelector('.scroll-to-top').style.display = 'none';
        });