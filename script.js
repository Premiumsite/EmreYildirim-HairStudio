const topbar = document.getElementById("topbar");
let lastScrollY = 0;

window.addEventListener("scroll", () => {
  const current = window.scrollY;

  if (current > lastScrollY && current > 140) {
    topbar.classList.add("hide");
  } else {
    topbar.classList.remove("hide");
  }

  lastScrollY = current;
});

const revealEls = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealEls.forEach((el) => observer.observe(el));

document.querySelectorAll(".faq-item button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");

    document.querySelectorAll(".faq-item").forEach((other) => {
      if (other !== item) other.classList.remove("open");
    });

    item.classList.toggle("open");
  });
});

document.querySelectorAll(".magnetic").forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.06}px, ${y * 0.06}px) translateY(-5px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});

const dateInput = document.getElementById("dateSelect");
const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, "0");
const dd = String(today.getDate()).padStart(2, "0");
dateInput.min = `${yyyy}-${mm}-${dd}`;

document.getElementById("appointmentForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const service = document.getElementById("serviceSelect").value;
  const date = document.getElementById("dateSelect").value;
  const time = document.getElementById("timeSelect").value;

  if (!service || !date || !time) return;

  const formattedDate = date.split("-").reverse().join(".");
  const message = `Merhaba Emre Yıldırım Kartal için randevu almak istiyorum.%0A%0AHizmet: ${encodeURIComponent(service)}%0ATarih: ${encodeURIComponent(formattedDate)}%0ASaat: ${encodeURIComponent(time)}%0A%0AMüsaitlik bilgisi alabilir miyim`;
  const phone = "905326402629";

  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});
