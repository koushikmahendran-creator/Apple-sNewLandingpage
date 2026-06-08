const cursorGlow = document.querySelector(".cursor-glow");
const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const addButtons = document.querySelectorAll(".add-btn");
const quickButtons = document.querySelectorAll(".quick-btn");
const productCards = document.querySelectorAll(".product-card");
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const tabs = document.querySelectorAll(".tab");
const featureTitle = document.getElementById("featureTitle");
const featureText = document.getElementById("featureText");
const filters = document.querySelectorAll(".filter");
const revealElements = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll(".counter");
const topBtn = document.getElementById("topBtn");
const heroChips = document.querySelectorAll(".hero-chip");
const heroProduct = document.getElementById("heroProduct");
const heroCopy = document.getElementById("heroCopy");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalPrice = document.getElementById("modalPrice");

let cart = [];
let countersStarted = false;

document.addEventListener("mousemove", (e) => {
  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";
});

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("show");
});

cartBtn.addEventListener("click", () => {
  cartDrawer.classList.add("show");
});

closeCart.addEventListener("click", () => {
  cartDrawer.classList.remove("show");
});

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const name = card.dataset.name;
    const price = Number(card.dataset.price);

    cart.push({ name, price });
    updateCart();

    button.textContent = "Added ✓";
    setTimeout(() => button.textContent = "Add to Bag", 1000);
  });
});

function updateCart() {
  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `<strong>${item.name}</strong><p>$${item.price}</p>`;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total;
}

quickButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");

    modalTitle.textContent = card.dataset.name;
    modalText.textContent = card.querySelector("p").textContent;
    modalPrice.textContent = "$" + card.dataset.price;

    modal.classList.add("show");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("show");
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";
});

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    featureTitle.textContent = tab.dataset.title;
    featureText.textContent = tab.dataset.text;
  });
});

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    filter.classList.add("active");

    const selected = filter.dataset.filter;

    productCards.forEach((card) => {
      if (selected === "all" || card.dataset.category === selected) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });
  });
});

heroChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    heroChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");

    heroProduct.textContent = chip.dataset.product;
    heroCopy.textContent = chip.dataset.copy;
  });
});

productCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 12;
    const rotateX = (0.5 - y / rect.height) * 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
});

function revealOnScroll() {
  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {
      element.classList.add("show");
    }
  });

  const stats = document.querySelector(".stats");

  if (!countersStarted && stats.getBoundingClientRect().top < window.innerHeight - 100) {
    startCounters();
    countersStarted = true;
  }

  topBtn.style.display = window.scrollY > 500 ? "block" : "none";
}

function startCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    let current = 0;
    const speed = target / 70;

    function update() {
      current += speed;

      if (current < target) {
        counter.textContent = Math.ceil(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    }

    update();
  });
}

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function createParticles() {
  particles = [];

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.x += p.dx;
    p.y += p.dy;

    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.fill();
  });

  requestAnimationFrame(animateParticles);
}

resizeCanvas();
createParticles();
animateParticles();

window.addEventListener("resize", () => {
  resizeCanvas();
  createParticles();
});