(() => {
  const projectButton = document.querySelector('[commandfor="financial-project"]');
  if (projectButton) {
    const projectDialog = document.getElementById("financial-project");
    projectButton.addEventListener("click", (event) => {
      event.preventDefault();
      projectDialog.showModal();
      projectDialog.scrollTop = 0;
    });
    projectDialog.addEventListener("close", () => projectButton.focus({ preventScroll: true }));
  }

  for (const slot of document.querySelectorAll("[data-fieldwork]")) {
    const record = window.TESSERA_PROJECT_NOTES?.[slot.dataset.fieldwork];
    if (!record || (!record.paragraphs.length && !record.photos.length)) continue;
    const title = document.createElement("h3");
    title.textContent = "From the project notebook";
    slot.append(title);
    for (const paragraph of record.paragraphs) {
      const text = document.createElement("p");
      text.textContent = paragraph;
      slot.append(text);
    }
    if (record.photos.length) {
      const gallery = document.createElement("div");
      gallery.className = "rd-gallery";
      for (const photo of record.photos) {
        const figure = document.createElement("figure");
        const image = document.createElement("img");
        image.src = photo.src;
        image.alt = photo.alt;
        image.loading = "lazy";
        const caption = document.createElement("figcaption");
        caption.textContent = photo.caption;
        figure.append(image, caption);
        gallery.append(figure);
      }
      slot.append(gallery);
    }
    slot.hidden = false;
  }

  const filter = document.querySelector(".rd-filter");
  const entries = Array.from(document.querySelectorAll(".rd-entry"));
  function filterReadings(kind) {
    for (const entry of entries) {
      entry.hidden = kind !== "all" && entry.dataset.kind !== kind;
    }
    for (const button of filter.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button.dataset.readingFilter === kind));
    }
  }
  if (filter) {
    filter.hidden = false;
    filter.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) filterReadings(button.dataset.readingFilter);
    });
  }
  function openLinkedReading() {
    const target = document.getElementById(location.hash.slice(1));
    if (!(target instanceof HTMLDetailsElement)) return;
    if (target.hidden && filter) filterReadings("all");
    target.open = true;
  }
  openLinkedReading();
  window.addEventListener("hashchange", openLinkedReading);
})();
