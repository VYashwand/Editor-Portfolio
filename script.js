// HAMBURGER MENU
function toggleMenu() {
  const nav = document.getElementById("nav-links");
  const btn = document.getElementById("hamburger");
  nav.classList.toggle("open");
  btn.classList.toggle("open");
}
function closeMenu() {
  document.getElementById("nav-links").classList.remove("open");
  document.getElementById("hamburger").classList.remove("open");
}
// Close menu on outside click
document.addEventListener("click", (e) => {
  const nav = document.getElementById("nav-links");
  const btn = document.getElementById("hamburger");
  if (!nav.contains(e.target) && !btn.contains(e.target)) {
    nav.classList.remove("open");
    btn.classList.remove("open");
  }
});

// MATRIX RAIN
(function () {
  const canvas = document.getElementById("matrix-canvas");
  const ctx = canvas.getContext("2d");
  let W, H, cols, drops;
  const chars = "YASHWAND01アイウエオカキクケコ</>{}[]#$%&";
  function init() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    cols = Math.floor(W / 18);
    drops = Array(cols).fill(1);
  }
  function draw() {
    ctx.fillStyle = "rgba(8,8,16,0.05)";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#c8ff00";
    ctx.font = "13px DM Mono, monospace";
    drops.forEach((y, i) => {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 18, y * 18);
      if (y * 18 > H && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    });
  }
  init();
  window.addEventListener("resize", init);
  setInterval(draw, 50);
})();

// FLOATING PIXEL SPARKS
(function () {
  const container = document.getElementById("sparks");
  for (let i = 0; i < 28; i++) {
    const s = document.createElement("span");
    s.className = "spark";
    s.style.left = Math.random() * 100 + "%";
    s.style.setProperty("--dur", 6 + Math.random() * 10 + "s");
    s.style.setProperty("--delay", -Math.random() * 12 + "s");
    s.style.setProperty("--drift", (Math.random() * 2 - 1).toFixed(2));
    container.appendChild(s);
  }
})();

// PHOTO: hide fallback icon when image loads
const photoImg = document.querySelector(".about-photo-placeholder img");
if (photoImg) {
  photoImg.onload = () => {
    const icon = document.getElementById("ph-fallback");
    const label = document.getElementById("ph-label-fallback");
    if (icon) icon.style.display = "none";
    if (label) label.style.display = "none";
  };
}

// ACTIVE NAV ON SCROLL
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        navLinks.forEach((a) => a.classList.remove("active"));
        const active = document.querySelector(
          `.nav-links a[href="#${e.target.id}"]`
        );
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => navObserver.observe(s));

// SCROLL REVEAL
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        // Animate skill bars
        const fills = e.target.querySelectorAll(".skill-fill");
        fills.forEach((f) => {
          f.style.width = f.dataset.width + "%";
        });
      }
    });
  },
  { threshold: 0.15 }
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));
// Also observe skill fills inside non-reveal parents
document
  .querySelectorAll(".skill-cell")
  .forEach((el) => revealObserver.observe(el));

// CLOCK
function updateClock() {
  const d = new Date();
  document.getElementById("clock").textContent =
    d.getHours().toString().padStart(2, "0") +
    ":" +
    d.getMinutes().toString().padStart(2, "0") +
    ":" +
    d.getSeconds().toString().padStart(2, "0");
}
updateClock();
setInterval(updateClock, 1000);

// ============================================
// CONTACT FORM
// ============================================
// Messages are delivered to CONTACT_EMAIL through FormSubmit (free, no signup).
// First time only: send a test message, then open the activation email
// FormSubmit sends to your inbox and click "Activate Form".
// Leave FORM_ENDPOINT empty to fall back to the visitor's email app.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/yashwandvelmurugan@gmail.com";
const CONTACT_EMAIL = "yashwandvelmurugan@gmail.com";

(function () {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const btn = document.getElementById("send-btn");
  const status = document.getElementById("form-status");
  const msg = document.getElementById("cf-message");
  const count = document.getElementById("char-count");
  const toast = document.getElementById("toast");

  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3200);
  }
  function setStatus(text, type) {
    status.textContent = text;
    status.className = "form-status " + (type || "");
  }
  function setError(field, text) {
    const input = form.elements[field];
    const el = form.querySelector('.form-error[data-for="' + field + '"]');
    if (el) el.textContent = text || "";
    input.classList.toggle("invalid", !!text);
  }
  function validate() {
    let ok = true;
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();
    setError("name", name.length < 2 ? "Please enter your name." : "");
    setError(
      "email",
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address."
    );
    setError("message", message.length < 10 ? "Message should be at least 10 characters." : "");
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) ok = false;
    return ok;
  }

  msg.addEventListener("input", () => {
    count.textContent = msg.value.length + " / 500";
  });
  ["name", "email", "message"].forEach((f) =>
    form.elements[f].addEventListener("input", () => setError(f, ""))
  );

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("");
    if (form.elements._gotcha.value) return; // spam bot
    if (!validate()) {
      setStatus("Please fix the highlighted fields.", "err");
      return;
    }
    const data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      _subject: "New message from your portfolio",
      _replyto: form.elements.email.value.trim(),
      _template: "table",
      _captcha: "false",
      message: form.elements.message.value.trim(),
    };

    if (!FORM_ENDPOINT) {
      // Fallback: open the visitor's email app
      const body = encodeURIComponent(
        data.message + "\n\n— " + data.name + " (" + data.email + ")"
      );
      const subject = encodeURIComponent("Portfolio message from " + data.name);
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
      setStatus("Opening your email app to send the message…", "ok");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      count.textContent = "0 / 500";
      setStatus("Message sent ✓ Thanks, I'll get back to you soon.", "ok");
      showToast("Message sent ✓");
    } catch (err) {
      setStatus("Couldn't send. Please try again or email me directly.", "err");
    } finally {
      btn.disabled = false;
      btn.textContent = "Send Message";
    }
  });

  // Email icon / card -> jump to the message form
  document.querySelectorAll("[data-goto-form]").forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      closeMenu();
      form.scrollIntoView({ behavior: "smooth", block: "center" });
      setTimeout(() => {
        form.elements.name.focus({ preventScroll: true });
        form.classList.remove("highlight");
        void form.offsetWidth;
        form.classList.add("highlight");
      }, 600);
      showToast("Send me a message below ↓");
    });
  });
})();
