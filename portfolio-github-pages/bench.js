const dialog = document.querySelector("#detail");
const objects = document.querySelector("#objects");
const notes = document.querySelector("#notes");
const viewer = document.querySelector("#viewer");
const viewport = document.querySelector("#viewport");
const enlarged = document.querySelector("#enlarged");
const zoom = document.querySelector("#zoom");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function drawProfile() {
  document.title = profile.title;
  document.querySelector("h1").textContent = profile.title;
  document.querySelector('meta[name="description"]').content = profile.description;
  document.querySelector("#about-title").textContent = profile.aboutHeading;
  const paragraphs = profile.about.map(text => el("p", "", text));
  document.querySelector("#bio").prepend(...paragraphs);
  document.querySelector("#email").href = "mailto:" + profile.email;
  document.querySelector("#linkedin").href = profile.linkedIn;
}

function artwork(entry) {
  const frame = el("span", "art");
  frame.setAttribute("aria-hidden", "true");
  const folder = () => frame.replaceChildren(el("span", "folder", "Project file"));
  if (entry.image) {
    const image = el("img");
    image.alt = "";
    image.addEventListener("error", folder, { once: true });
    image.src = entry.image;
    frame.append(image);
  } else {
    folder();
  }
  return frame;
}

function drawBench() {
  objects.replaceChildren(...projects.map(entry => {
    const link = el("a", "object");
    link.href = "#" + entry.id;
    link.setAttribute("aria-haspopup", "dialog");
    link.append(artwork(entry), el("span", "tape", entry.title));
    return link;
  }));
}

function showImage(image) {
  enlarged.src = image.src;
  enlarged.alt = image.alt;
  enlarged.style.setProperty("--ratio", image.naturalWidth / image.naturalHeight || 1);
  viewport.classList.remove("zoomed");
  zoom.textContent = "Zoom in";
  viewer.showModal();
  viewport.scrollTo(0, 0);
}

function toggleZoom(event) {
  const bounds = enlarged.getBoundingClientRect();
  const point = event.target === enlarged;
  const x = point ? (event.clientX - bounds.left) / bounds.width : 0.5;
  const y = point ? (event.clientY - bounds.top) / bounds.height : 0.5;
  const zoomed = viewport.classList.toggle("zoomed");
  zoom.textContent = zoomed ? "Fit image" : "Zoom in";
  viewport.scrollTo(
    enlarged.clientWidth * x - viewport.clientWidth / 2,
    enlarged.clientHeight * y - viewport.clientHeight / 2
  );
}

zoom.addEventListener("click", toggleZoom);
enlarged.addEventListener("click", toggleZoom);
document.querySelector("#back").addEventListener("click", () => viewer.close());

function photoPreview(entry, photo) {
  const button = el("button", "preview");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-label", "Enlarge " + entry.title + " image");
  const image = el("img");
  image.alt = photo.alt || entry.title;
  image.addEventListener("error", () => {
    button.replaceWith(el("p", "credit", "Photo unavailable"));
  }, { once: true });
  image.src = photo.src;
  button.addEventListener("click", () => showImage(image));
  button.append(image, el("span", "enlarge-label", "Enlarge"));
  return button;
}

function videoPreview(item) {
  const video = el("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("aria-label", item.alt);
  if (item.poster) video.poster = item.poster;
  video.src = item.src;
  return video;
}

function projectMedia(entry) {
  const figure = el("figure");
  if (!entry.media?.length) {
    figure.append(photoPreview(entry, { src: entry.image, alt: entry.imageCredit }));
    if (entry.imageCredit) figure.append(el("figcaption", "credit", entry.imageCredit));
    return figure;
  }

  figure.className = "gallery";
  const stage = el("div", "media-stage");
  const caption = el("figcaption", "credit");
  const choices = el("div", "media-choices");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "Project media");
  function select(item, button) {
    if (button.getAttribute("aria-pressed") === "true") return;
    stage.querySelector("video")?.pause();
    const media = item.type === "video" ? videoPreview(item) : photoPreview(entry, item);
    stage.replaceChildren(media);
    caption.textContent = item.caption || "";
    caption.hidden = !item.caption;
    for (const choice of choices.children) {
      choice.setAttribute("aria-pressed", String(choice === button));
    }
  }
  for (const item of entry.media) {
    const button = el("button", "", item.label);
    button.type = "button";
    const thumbnail = el("img");
    thumbnail.alt = "";
    thumbnail.src = item.poster || item.src;
    button.prepend(thumbnail);
    button.addEventListener("click", () => select(item, button));
    choices.append(button);
  }
  figure.append(stage);
  if (entry.media.length > 1) figure.append(choices);
  figure.append(caption);
  select(entry.media[0], choices.firstElementChild);
  return figure;
}

function openNotes(entry) {
  const text = el("div", "description");
  const title = el("h2", "", entry.title);
  title.id = "detail-title";
  text.append(el("p", "eyebrow", entry.context), title, el("p", "summary", entry.intro));
  notes.replaceChildren();
  if (entry.image || entry.media?.length) notes.append(projectMedia(entry));
  notes.append(text);
  for (const paragraph of entry.details) {
    text.append(el("p", "detail-copy", paragraph));
  }
  if (entry.references?.length) {
    const references = el("section", "references");
    references.append(el("h3", "", "Papers we drew on"));
    for (const [name, url] of entry.references) {
      const link = el("a", "", name);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      references.append(link);
    }
    text.append(references);
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function route() {
  notes.querySelector("video")?.pause();
  if (viewer.open) viewer.close();
  const id = location.hash.slice(1);
  const entry = projects.find(item => item.id === id);
  if (entry) openNotes(entry);
  else if (dialog.open) {
    dialog.close();
    notes.replaceChildren();
  }
}

function closeNotes() {
  if (history.state?.fromWorkbench) history.back();
  else {
    history.replaceState(null, "", "#bench");
    route();
  }
}

// Preserve native link behavior for deep links and opening projects in new tabs.
document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  if (!link || !projects.some(entry => link.hash === "#" + entry.id)) return;
  event.preventDefault();
  history.pushState({ fromWorkbench: true }, "", link.hash);
  route();
});
document.querySelector("#close").addEventListener("click", closeNotes);
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeNotes();
});
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeNotes();
});
drawProfile();
drawBench();
window.addEventListener("hashchange", route);
route();
