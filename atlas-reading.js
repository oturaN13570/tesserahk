(() => {
  const guides = {
    mainland: {
      1840: ["Government yearbook · Historical overview", "Find the two places the yearbook says people lived. If you counted only households on land, whom would you miss?"],
      1841: ["Government yearbook · Historical overview", "The account locates the landing beside a present-day park. Compare that spot with the old shoreline. What would a visitor see there today?"],
      1842: ["Government yearbook · Treaty history", "Which land changed hands in 1842? Point to it on the map, then find a nearby place the treaty left under Qing rule."],
      1860: ["Government yearbook · Boundary history", "Find Boundary Street in the account of Kowloon. How could a person’s home come under a different government without that person moving?"],
      1898: ["Government yearbook · Treaty history", "Look for the length of the lease. How did a time limit make the 1898 agreement different from the agreement about Hong Kong Island?"],
      1949: ["Government yearbook · Population history", "The yearbook describes people entering Hong Kong and estimates how many people lived there by mid-1950. Which figure could include someone who had lived here all their life?"],
      1954: ["Housing museum · Historical timeline", "Compare the entries for 1953 and 1954. What do the buildings tell you about the response to the fire? What would you ask someone who moved into one?"],
      1974: ["Immigration Department · Policy history", "Imagine two relatives walking towards the same home. Under the 1974 rule, how could the place where each met an officer change what happened next?"],
      1980: ["Immigration Department · Policy history", "Read what happened on 24 October. Why did the date of arrival matter to people already living in Hong Kong?"],
      1995: ["Legislative Council · Policy report", "Find the old and new daily limits. What could a larger quota mean for a separated family, and what would you still need to know about its waiting time?"],
      2023: ["Immigration Department · Annual report", "Find the paragraph on One-way Permits. What does a permit tell officials about a move? What might a family member add to that account?"]
    },
    "south-asian": {
      1840: ["University press · Historical study", "The historian counts Parsi merchants in Canton before Britain occupied Hong Kong Island. Which place does that evidence establish they lived or traded in?"],
      1861: ["Police Museum · Uniform collection", "Look at the officer’s headwear. Which detail in the museum description helps explain why Sikh officers wore a turban with their uniform?"],
      1875: ["Education Bureau · Sikh officers and religious practice", "Compare the teaching account with the museum uniform. What part of daily religious life is missing from the display?"],
      1896: ["District guide · Building history", "Find the two dates for a place of worship on this site. Which belongs to the soldiers’ original building, and which to the mosque people can visit today?"],
      1905: ["National Army Museum · Hong Kong Regiment badge", "Which dates belong to the regiment and which to the mosque? What can the badge alone tell you?"],
      1920: ["Heritage Office · The Ruttonjee family", "Look for the names of shopkeepers in the trade directories. Whose work might go unlisted?"],
      1930: ["Cambridge · Indian commercial occupations, Table 1", "Why would a population census and a business directory give different answers to the question of who worked here?"],
      1935: ["Hong Kong Government · Religion and custom", "Which dates establish that these places were already here by 1935? What could only a visitor’s account add?"],
      1948: ["Conservation study · Interviews and site surveys", "The researchers studied temple buildings and spoke with former soldiers. What could an interview reveal about worship that a floor plan would leave out?"],
      1952: ["Police newsletter · Family interviews", "Find Azhar and Safdar’s memories of Fan Garden. Which detail helps you picture a childhood there beyond the officers’ working lives?"],
      1965: ["Hong Kong General Chamber of Commerce · Hari Harilela", "How might a tailor’s knowledge of visiting customers help a family open a hotel?"],
      1975: ["North District Council · Gurkha temples and camps", "Compare the report’s chronology with an interview about a temple. Which gives you a better picture of family life?"],
      1982: ["North District Council · Gurkha temples and camps", "Why is finding no record of a temple different from proving there was none?"],
      1998: ["Sports bulletin · Interview with Tabarak Dar", "Find the year Dar joined Hong Kong’s team. What does the interview tell you about his earlier move from Pakistan, and how precisely does it date that move?"],
      2021: ["Census · Population table", "Look for the column on ethnicity. Would someone born in Hong Kong who identifies as Nepalese appear in it? What other question would tell you where they were born?"]
    },
    domestic: {
      1970: ["Education Bureau · Source collection", "Find the Mission’s 1983 publication in the teaching collection. What evidence places Filipino domestic workers in Hong Kong before the first year on this slider?"],
      1973: ["Legislative Council · Research brief", "Read section 2.1. Which decision was made in Hong Kong in 1973, and which decision was made in the Philippines a year later?"],
      1975: ["Ozeki · Table 1, Immigration Department figures", "Which source counts employment, and which one explains why a statue mattered?"],
      1977: ["Ozeki · Table 1, Immigration Department figures", "Can an interview establish when the first group began meeting behind the post office?"],
      1981: ["Community organisation · Its own history", "Why did the Mission move its office from Hung Hom to Central? What would you ask a worker who visited one of the offices?"],
      1982: ["Ozeki · Table 1, Immigration Department figures", "Compare the figures for 1982, 1983 and 1984. Does the number rise every year?"],
      1985: ["Diocesan Pastoral Centre · Founding history", "What is the difference between the date the committee formed and the date the centre opened?"],
      1988: ["Ozeki · Table 1, Immigration Department figures", "Why might shade and shelter matter as much as a bridge’s destination?"],
      1990: ["Community organisation · Relief-work history", "Find Operation Saklolo in the Mission’s history. Where were people organising help, and where were the people who needed it?"],
      1991: ["Ozeki · 1991 employer survey, p. 682", "Whose households does the survey describe? Could you draw a conclusion about all Hong Kong families?"],
      1994: ["Home Affairs Department · Bayanihan Centre", "What could a former school offer on a rainy Sunday that an open square could not?"],
      1996: ["Community organisation · Coalition history", "Look at how the Mission describes its role in 1996. What might a member of one of the worker associations add to that account?"],
      1997: ["Hong Kong Yearbook · Domestic helpers in 1998", "Why can a rise in the number of workers coincide with a fall in pay?"],
      2001: ["Asian Legal Resource Centre · UN submission E/CN.4/2002/NGO/84", "Why might a short deadline make it harder to report a problem at work? Whose experiences did the study record?"],
      2003: ["Mission for Migrant Workers · History", "Who estimated how many people marched? Where might you look for a second estimate?"],
      2004: ["Labour Department · Annual statistics", "Find paragraph 5.40. Do the percentages count workers in Hong Kong at the end of 2004, or journeys made during that year? Which words tell you?"],
      2015: ["Mission for Migrant Workers · History", "What did the Mission observe directly about public interest in its work?"],
      2024: ["Government yearbook · Labour statistics", "Find the December count in the chapter on labour. What question about someone’s working day could a conversation answer that the total cannot?"]
    }
  };

  const ticks = document.getElementById("at-record-ticks");
  const sequence = document.getElementById("at-sequence");
  const inquiry = document.getElementById("at-inquiry");
  const triggerMount = document.getElementById("at-index-trigger");
  if (!ticks || !sequence || !inquiry || !triggerMount) return;

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  function button(label, className) {
    const element = make("button", className, label);
    element.type = "button";
    return element;
  }

  let groupKey;
  let records = [];
  let selected = -1;
  const go = (index) => document.dispatchEvent(new CustomEvent("atlas:go-record", {detail: index}));
  const previous = button("Previous", "ar-step");
  const next = button("Next", "ar-step");
  const position = make("span", "ar-position");
  const railHelp = make("span", "ar-screenreader", "The marks below the slider show years with stories. Use Previous or Next to move between them.");
  railHelp.id = "at-story-year-help";
  const yearInput = document.getElementById("at-year");
  if (yearInput) {
    yearInput.setAttribute("aria-describedby", [yearInput.getAttribute("aria-describedby"), railHelp.id].filter(Boolean).join(" "));
  }
  position.title = "Marks below the slider show story years.";
  previous.setAttribute("aria-label", "Previous story");
  next.setAttribute("aria-label", "Next story");
  position.setAttribute("role", "status");
  previous.addEventListener("click", () => go(selected - 1));
  next.addEventListener("click", () => go(selected + 1));
  const stepPair = make("div", "ar-step-pair");
  stepPair.append(previous, next);
  sequence.append(position, stepPair, railHelp);
  ticks.setAttribute("aria-hidden", "true");

  const disclosure = make("details", "ar-inquiry");
  const summary = make("summary", "", "Study question");
  const kind = make("p", "ar-source-kind");
  const question = make("p", "ar-question");
  disclosure.append(summary, kind, question);
  inquiry.append(disclosure);

  const trigger = triggerMount.tagName === "BUTTON" ? triggerMount : button("", "ar-index-button");
  trigger.classList.add("ar-index-button");
  trigger.type = "button";
  trigger.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/></svg><span>Browse all stories</span>';
  trigger.title = "Browse all stories";
  trigger.setAttribute("aria-haspopup", "dialog");
  trigger.setAttribute("aria-controls", "at-story-index");
  if (trigger !== triggerMount) triggerMount.append(trigger);

  const dialog = make("dialog", "ar-dialog");
  dialog.id = "at-story-index";
  dialog.setAttribute("aria-labelledby", "ar-index-heading");
  const dialogHeader = make("div", "ar-dialog-head");
  const title = make("h2");
  title.id = "ar-index-heading";
  const close = button("Close", "ar-dialog-close");
  dialogHeader.append(title, close);
  const searchLabel = make("label", "ar-search-label", "Find a story");
  searchLabel.htmlFor = "ar-find";
  const input = make("input", "ar-search");
  input.id = "ar-find";
  input.type = "search";
  input.placeholder = "Year, place or keyword";
  input.autocomplete = "off";
  const count = make("p", "ar-count");
  count.setAttribute("role", "status");
  const list = make("ul", "ar-list");
  const clear = button("Clear search", "ar-clear");
  dialog.append(dialogHeader, searchLabel, input, count, list, clear);
  document.body.append(dialog);

  function normalized(value) {
    return value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");
  }
  function updateResults() {
    const words = normalized(input.value.trim()).split(/\s+/).filter(Boolean);
    list.replaceChildren();
    records.forEach((record, index) => {
      const searchable = normalized([record.year, record.date, record.title, record.place, record.text].join(" "));
      if (!words.every(word => searchable.includes(word))) return;
      const item = make("li");
      const open = button("", "ar-result");
      open.dataset.index = index;
      if (index === selected) open.setAttribute("aria-current", "true");
      const date = make("span", "ar-result-date", String(record.date || record.year));
      const text = make("span", "ar-result-text");
      text.append(make("strong", "", record.title), make("small", "", record.place));
      open.append(date, text);
      item.append(open);
      list.append(item);
    });
    const total = list.children.length;
    count.textContent = total ? total + (total === 1 ? " story" : " stories") : "No stories match your search.";
    clear.hidden = total !== 0;
    list.scrollTop = 0;
  }
  trigger.addEventListener("click", () => {
    if (!records.length) return;
    input.value = "";
    updateResults();
    dialog.showModal();
    input.focus();
  });
  let returnToStory = false;
  dialog.addEventListener("close", () => {
    if (returnToStory) document.getElementById("at-record-title")?.focus();
    else trigger.focus({preventScroll:true});
    returnToStory = false;
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      dialog.close();
      trigger.focus({preventScroll:true});
    }
  });
  input.addEventListener("input", updateResults);
  clear.addEventListener("click", () => { input.value = ""; updateResults(); input.focus(); });
  list.addEventListener("click", (event) => {
    const option = event.target.closest("button[data-index]");
    if (!option) return;
    const index = Number(option.dataset.index);
    returnToStory = true;
    dialog.close();
    go(index);
    document.getElementById("at-record-title")?.focus();
  });
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  document.addEventListener("atlas:change", ({detail}) => {
    const {group, index} = detail;
    const collection = atlasGroups[group];
    if (!collection?.records[index]) return;
    const groupChanged = group !== groupKey;
    if (!groupChanged && selected === index) return;
    if (groupChanged) {
      const nativeIndex = document.getElementById("at-record-select");
      if (nativeIndex) {
        nativeIndex.tabIndex = -1;
        nativeIndex.closest(".at-jump")?.classList.add("ar-native-fallback");
      }
      groupKey = group;
      records = collection.records;
      title.textContent = collection.label + " stories";
      const finalYear = Number(document.getElementById("at-year").max);
      ticks.replaceChildren(...records.map((record) => {
        const tick = make("i", "ar-rail-tick");
        tick.style.left = (100 * (record.year - collection.start) / (finalYear - collection.start)) + "%";
        return tick;
      }));
    }
    selected = index;
    const record = records[index];
    const guide = guides[group]?.[record.year];
    disclosure.open = false;
    disclosure.hidden = !guide;
    if (guide) [kind.textContent, question.textContent] = guide;
    position.textContent = "Record " + (index + 1) + " of " + records.length;
    previous.disabled = index === 0;
    next.disabled = index === records.length - 1;
    for (const [i, tick] of Array.from(ticks.children).entries()) tick.classList.toggle("ar-active", i === index);
    if (dialog.open) updateResults();
  });
})();
