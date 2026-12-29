const imageRoot = "experiences/images/";

function setupTheme() {
  const toggle = document.querySelector(".theme-toggle");
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  function updateControl() {
    const nextMode = root.dataset.theme === "dark" ? "light" : "dark";
    const label = "Switch to " + nextMode + " mode";
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
    meta.content = root.dataset.theme === "dark" ? "#151c19" : "#f4f2eb";
  }
  toggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch {}
    updateControl();
  });
  updateControl();
}

function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  function updateVisibility() {
    button.hidden = window.scrollY < 400;
  }
  window.addEventListener("scroll", updateVisibility, { passive: true });
  button.addEventListener("click", () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  });
  updateVisibility();
}

function createLightbox() {
  const dialog = document.createElement("dialog");
  dialog.className = "photo-dialog";
  const close = document.createElement("button");
  close.type = "button";
  close.className = "photo-close";
  close.textContent = "Close ×";
  const image = document.createElement("img");
  const caption = document.createElement("p");
  const navigation = document.createElement("div");
  navigation.className = "photo-navigation";
  const previous = document.createElement("button");
  const next = document.createElement("button");
  previous.type = next.type = "button";
  previous.textContent = "← Previous";
  next.textContent = "Next →";
  navigation.append(previous, next);
  dialog.append(close, image, caption, navigation);
  document.body.append(dialog);
  let photos = [];
  let position = 0;
  function show() {
    const photo = photos[position];
    image.src = photo.src;
    image.alt = photo.alt || photo.caption || "Portfolio image";
    caption.textContent = (photo.caption || "Portfolio image") + " · " + (position + 1) + " / " + photos.length;
    navigation.hidden = photos.length < 2;
  }
  function move(direction) {
    position = (position + direction + photos.length) % photos.length;
    show();
  }
  close.addEventListener("click", () => dialog.close());
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  return (items, index) => {
    photos = items;
    position = index;
    show();
    dialog.showModal();
  };
}

const openPhoto = createLightbox();

function renderGallery(host, entries) {
  const photos = entries.filter(entry => entry && entry.file).map(entry => ({
    src: imageRoot + entry.file.split("/").map(encodeURIComponent).join("/") +
      (entry.version ? "?v=" + encodeURIComponent(entry.version) : ""),
    caption: entry.caption || "",
    alt: entry.alt || entry.caption || "Portfolio image"
  }));
  if (!photos.length) return;
  host.classList.add("photo-grid");
  host.replaceChildren();
  photos.forEach((photo, index) => {
    const figure = document.createElement("figure");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-open";
    button.setAttribute("aria-label", "Enlarge " + photo.alt);
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    button.append(image);
    button.addEventListener("click", () => openPhoto(photos, index));
    figure.append(button);
    if (photo.caption) {
      const caption = document.createElement("figcaption");
      caption.textContent = photo.caption;
      figure.append(caption);
    }
    host.append(figure);
  });
}

async function loadExperience() {
  const host = document.querySelector("#experience-list");
  try {
    const response = await fetch("experiences/experiences.json");
    if (!response.ok) throw new Error("Could not load experience data");
    const entries = await response.json();
    host.replaceChildren();
    entries.forEach(entry => {
      const article = document.createElement("article");
      article.className = "experience-item";
      const header = document.createElement("div");
      header.className = "experience-header";
      const details = document.createElement("div");
      details.className = "experience-details";
      const date = document.createElement("div");
      date.className = "experience-date";
      date.textContent = entry.dates || "";
      const main = document.createElement("div");
      main.className = "experience-main";
      const title = document.createElement("h3");
      title.textContent = entry.role || "Experience";
      const company = document.createElement("p");
      company.className = "experience-company";
      company.textContent = entry.organization || "";
      const list = document.createElement("ul");
      list.className = "experience-points";
      (entry.highlights || []).forEach(text => {
        const item = document.createElement("li");
        item.textContent = text;
        list.append(item);
      });
      main.append(title, company);
      details.append(date);
      header.append(main, details);
      article.append(header);
      if (Array.isArray(entry.technologies) && entry.technologies.length) {
        const technologies = document.createElement("div");
        technologies.className = "experience-technologies";
        technologies.setAttribute("aria-label", "Technologies used");
        entry.technologies.forEach(name => {
          const tag = document.createElement("span");
          tag.textContent = name;
          technologies.append(tag);
        });
        details.append(technologies);
      }
      article.append(list);
      const gallery = document.createElement("div");
      gallery.className = "experience-gallery";
      renderGallery(gallery, entry.images || []);
      if (gallery.childElementCount) article.append(gallery);
      host.append(article);
    });
  } catch (error) {
    host.textContent = "Experience entries unavailable. Check experiences/experiences.json.";
  }
}

async function loadProjectGallery(selector, source) {
  const host = document.querySelector(selector);
  if (!host) return;
  try {
    const response = await fetch(source);
    if (!response.ok) throw new Error("Could not load project images");
    renderGallery(host, await response.json());
  } catch (error) {
    host.textContent = "Project images are currently unavailable.";
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
setupTheme();
setupBackToTop();
loadExperience();
loadProjectGallery("#project-gallery", "projects/stes.json?version=2");
loadProjectGallery("#villa-gallery", "projects/villa-anakku.json?version=2");
