function makeGallery(photos, organization) {
  const figure = document.createElement("figure");
  figure.className = "experience-gallery";
  const image = document.createElement("img");
  image.className = "experience-photo";
  image.loading = "lazy";
  const caption = document.createElement("figcaption");
  const controls = document.createElement("div");
  controls.className = "gallery-controls";
  let current = 0;

  function showPhoto() {
    const photo = photos[current];
    image.src = "experiences/images/" + photo.file.split("/").map(encodeURIComponent).join("/");
    image.alt = photo.alt || photo.caption || organization + " experience photo";
    caption.textContent = photo.caption || "";
    caption.hidden = !photo.caption;
    count.textContent = (current + 1) + " / " + photos.length;
  }

  const count = document.createElement("span");
  count.setAttribute("aria-live", "polite");
  if (photos.length > 1) {
    const previous = document.createElement("button");
    previous.type = "button";
    previous.textContent = "←";
    previous.setAttribute("aria-label", "Previous photo for " + organization);
    previous.addEventListener("click", () => {
      current = (current - 1 + photos.length) % photos.length;
      showPhoto();
    });
    const next = document.createElement("button");
    next.type = "button";
    next.textContent = "→";
    next.setAttribute("aria-label", "Next photo for " + organization);
    next.addEventListener("click", () => {
      current = (current + 1) % photos.length;
      showPhoto();
    });
    controls.append(previous, count, next);
  }
  figure.append(image, caption);
  if (photos.length > 1) figure.append(controls);
  image.addEventListener("error", () => {
    image.hidden = true;
    caption.textContent = "Photo unavailable";
    caption.hidden = false;
  });
  image.addEventListener("load", () => { image.hidden = false; });
  showPhoto();
  return figure;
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
      main.append(title, company, list);
      article.append(date, main);
      const photos = Array.isArray(entry.images)
        ? entry.images.filter(photo => photo && photo.file)
        : entry.image ? [{ file: entry.image, alt: entry.imageAlt }] : [];
      if (photos.length) article.append(makeGallery(photos, entry.organization || "Experience"));
      else article.classList.add("no-gallery");
      host.append(article);
    });
    if (!entries.length) {
      const note = document.createElement("p");
      note.textContent = "Add your first entry in experiences/experiences.json.";
      host.append(note);
    }
  } catch (error) {
    const note = document.createElement("p");
    note.className = "loading-note";
    note.textContent = "Experience entries unavailable. Check experiences/experiences.json.";
    host.replaceChildren(note);
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
loadExperience();
