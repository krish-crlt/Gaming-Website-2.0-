// Smooth scroll helper
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

// Highlight active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

function onScroll() {
  let currentId = "";
  const scrollPos = window.scrollY + 120; // offset for sticky header

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollPos >= top && scrollPos < top + height) {
      currentId = section.getAttribute("id");
      // Add visible class for scroll animations
      section.classList.add("visible");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === "#" + currentId) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", onScroll);

// Toggle game details
const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-target");
    const details = document.getElementById(targetId);

    if (!details) return;

    const isVisible = details.style.display === "block";

    // Optional: close other open details
    document.querySelectorAll(".game-details").forEach((panel) => {
      panel.style.display = "none";
    });

    details.style.display = isVisible ? "none" : "block";
  });
});

// Simple form handler (front-end only)
const registerForm = document.querySelector(".register-form");

if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form values
    const teamName = document.getElementById("teamName").value;
    const gameSelect = document.getElementById("gameSelect").value;
    const leaderName = document.getElementById("leaderName").value;
    const whatsapp = document.getElementById("whatsapp").value;
    const email = document.getElementById("email").value;
    const playerIds = document.getElementById("playerIds").value;
    const paymentMethod = document.getElementById("paymentMethod").value;
    const transactionId = document.getElementById("transactionId").value;

    // Validate payment fields
    if (!paymentMethod || !transactionId) {
      alert("Please fill in both payment method and transaction ID.");
      return;
    }

    alert(
      `Registration submitted!\n\n` +
      `Team: ${teamName}\n` +
      `Game: ${gameSelect}\n` +
      `Payment Method: ${paymentMethod}\n` +
      `Transaction ID: ${transactionId}\n\n` +
      "Thank you for registering! Our team will get back to you soon."
    );

    registerForm.reset();
  });
}

// Countdown timer
function startCountdown() {
  const countdownDate = new Date("February 15, 2026 00:00:00").getTime();
  
  const countdown = setInterval(function() {
    const now = new Date().getTime();
    const distance = countdownDate - now;
    
    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Display the results
    document.getElementById("days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerHTML = seconds.toString().padStart(2, '0');
    
    // If the countdown is finished
    if (distance < 0) {
      clearInterval(countdown);
      document.getElementById("countdown").innerHTML = "Event Started!";
      // Change Join Now button to Register Now
      const joinButton = document.querySelector(".nav-cta");
      if (joinButton) {
        joinButton.textContent = "Register Now";
        joinButton.onclick = function() { scrollToSection('register'); };
      }
    }
  }, 1000);
}

// Start the countdown when the page loads
window.addEventListener('load', startCountdown);
