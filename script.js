const navShell = document.querySelector(".nav-shell");
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  navLinks.classList.toggle("open", !open);
  document.body.classList.toggle("menu-open", !open);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
  });
});

const onScroll = () => navShell.classList.toggle("scrolled", window.scrollY > 20);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const observedSections = document.querySelectorAll("main section[id]");
const navItems = [...document.querySelectorAll(".nav-links a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((item) => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
observedSections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const galleries = {
  contact: [
    "assets/Screenshot 2026-12-08 165049.png",
    "assets/Screenshot 2026-12-08 165150.png",
    "assets/Screenshot 2026-12-08 165302.png"
  ],
  store: [
    "assets/Screenshot 2026-12-08 171522.png",
    "assets/Screenshot 2026-12-08 171541.png",
    "assets/Screenshot 2026-12-08 171706.png",
    "assets/Screenshot 2026-12-08 171741.png",
    "assets/Screenshot 2026-12-08 171807.png",
    "assets/Screenshot 2026-12-08 171831.png",
    "assets/Screenshot 2026-12-08 171924.png"
  ]
};

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const name = gallery.dataset.gallery;
  const images = galleries[name];
  const image = gallery.querySelector("img");
  const count = gallery.querySelector("[data-gallery-count]");
  const openLink = gallery.closest("article")?.querySelector("[data-gallery-open]");
  let index = 0;

  const show = (nextIndex) => {
    index = (nextIndex + images.length) % images.length;
    image.src = images[index];
    if (count) count.textContent = `${index + 1} / ${images.length}`;
    if (openLink) openLink.href = images[index];
  };

  gallery.querySelector("[data-gallery-prev]")?.addEventListener("click", () => show(index - 1));
  gallery.querySelector("[data-gallery-next]")?.addEventListener("click", () => show(index + 1));
});

const learningData = {
  python: {
    code: "PY / 01", title: "Python Programming",
    intro: "Building a foundation through variables, control flow, collections, functions, object-oriented programming, and practical debugging exercises.",
    items: [
      ["01", "Three-week learning repository", "Fundamentals through practical exercises", "https://github.com/Mikiyas1728/py_3week_journey"],
      ["02", "Inventory management mini-project", "Product registration and data persistence", "https://github.com/Mikiyas1728/py_3week_journey"],
      ["03", "Daily coding exercises", "Documented practice exercises", "https://github.com/Mikiyas1728/py_3week_journey"]
    ]
  },
  javascript: {
    code: "JS / 02", title: "JavaScript Fundamentals",
    intro: "Practicing variables and data types, operators, conditionals, loops, functions, scope, strings, numbers, and practical browser exercises.",
    items: [
      ["01", "Three-week JavaScript repository", "Documented fundamentals and exercises", "https://github.com/Mikiyas1728/js_3week_journy"],
      ["02", "Daily JavaScript exercises", "Source files from the learning repository", "https://github.com/Mikiyas1728/js_3week_journy"],
      ["03", "Web interaction practice", "JavaScript used in practical web projects", "https://github.com/Mikiyas1728"]
    ]
  },
  git: {
    code: "GT / 03", title: "Git & GitHub",
    intro: "Learning repository organization and version-control workflows through Git practice and academic team-project preparation.",
    items: [
      ["01", "Test ERP practice repository", "Baseline repository and workflow tasks", "https://github.com/Mikiyas1728/testERP"],
      ["02", "Git practice project", "Student task manager exercise", "https://github.com/Mikiyas1728/testERP"],
      ["03", "GitHub profile", "Published learning and project repositories", "https://github.com/Mikiyas1728"]
    ]
  },
  erp: {
    code: "ERP / 04", title: "ERP & Odoo",
    intro: "Studying ERP fundamentals and practicing team workflows. The current academic electronics-retail ERP is ongoing rather than complete.",
    items: [
      ["01", "testERP repository", "Git and project baseline for Odoo study", "https://github.com/Mikiyas1728/testERP"],
      ["02", "Electronics retail ERP", "Five-member academic implementation in progress", "https://github.com/Mikiyas1728/testERP"],
      ["03", "Core scope", "Inventory, sales, purchasing, finance, and reporting", "#projects"]
    ]
  }
};

const learningDetail = document.querySelector("#learning-detail");
document.querySelectorAll(".track").forEach((track) => {
  track.addEventListener("click", () => {
    document.querySelectorAll(".track").forEach((item) => item.classList.remove("active"));
    track.classList.add("active");
    const data = learningData[track.dataset.track];
    learningDetail.innerHTML = `
      <div class="learning-detail-head"><p>Selected track</p><span>${data.code}</span></div>
      <h3>${data.title}</h3><p>${data.intro}</p>
      <div class="milestone-list">${data.items.map((item) => `
        <a href="${item[3]}" ${item[3].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
          <span>${item[0]}</span><div><strong>${item[1]}</strong><small>${item[2]}</small></div><b>↗</b>
        </a>`).join("")}</div>`;
  });
});

const terminalOutput = document.querySelector("#terminal-output");
const terminalForm = document.querySelector("#terminal-form");
const terminalInput = document.querySelector("#terminal-command");
const terminalResponses = {
  help: "Available commands: about · skills · projects · github · learning · contact · clear",
  about: "Mikiyas Tesfaye Megersa — Computer Science student and aspiring software developer in Addis Ababa.",
  skills: "Python · Java · JavaScript · C++ · PHP · SQL · Linux · Git · MySQL · Odoo",
  projects: "Featured: Java Contact Management · Electronics Store Website · Odoo Electronics Retail ERP · Hospital Patient Record System",
  github: "GitHub profile: github.com/Mikiyas1728",
  learning: "Python, JavaScript, Git/GitHub, ERP/Odoo — active learning and academic practice.",
  contact: "GitHub: github.com/Mikiyas1728 · Phone: +251 968 501 664"
};

terminalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = terminalInput.value.trim().toLowerCase();
  if (!command) return;
  if (command === "clear") {
    terminalOutput.innerHTML = "";
  } else {
    terminalOutput.insertAdjacentHTML("beforeend", `<p><span class="prompt">guest@mikiyas:~$</span> ${command.replace(/[<>&]/g, "")}</p>`);
    terminalOutput.insertAdjacentHTML("beforeend", `<p class="terminal-response">${terminalResponses[command] || `Command not found: ${command}. Type “help”.`}</p>`);
  }
  terminalInput.value = "";
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});

document.querySelector("#year").textContent = new Date().getFullYear();
