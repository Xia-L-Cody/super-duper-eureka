const topics = [
  {
    key: "history", factKey: "history", title: "History",
    mini: "Indigenous histories, languages and the events shaping life today.",
    guide: [
      {
        title: "Indigenous societies and settlement",
        text: (place) => place.topicDetails.history[0]
      },
      {
        title: "Political change and independence",
        text: (place) => place.topicDetails.history[1]
      }
    ]
  },
  {
    key: "art", factKey: "art", title: "Art",
    mini: "Architecture, artists, music, dance, fashion and creative exchange.",
    guide: [
      {
        title: "Architecture and historic places",
        text: (place) => place.topicDetails.art[0]
      },
      {
        title: "Music, dance and visual art",
        text: (place) => place.topicDetails.art[1]
      }
    ]
  },
  {
    key: "food", factKey: "food", title: "Food",
    mini: "Everyday meals, ingredients, local produce and food-origin stories.",
    guide: [
      {
        title: "Meals and staple foods",
        text: (place) => place.topicDetails.food[0]
      },
      {
        title: "Ingredients and culinary influences",
        text: (place) => place.topicDetails.food[1]
      }
    ]
  },
  {
    key: "environment", factKey: "environment", title: "Environment & Habitats",
    mini: "Landscapes, plants, wildlife, conservation and environmental change.",
    guide: [
      {
        title: "Habitats and wildlife",
        text: (place) => place.topicDetails.environment
      }
    ]
  },
  {
    key: "colonization", factKey: "colonization", title: "Colonization",
    mini: "Colonial powers, Indigenous resistance, slavery and lived experience.",
    guide: [
      {
        title: "Colonial labour and resistance",
        text: (place) => place.topicDetails.colonization[0]
      },
      {
        title: "Abolition and political change",
        text: (place) => place.topicDetails.colonization[1]
      }
    ]
  },
  {
    key: "colonial-impact", factKey: "legacy", title: "Lasting Colonial Impact",
    mini: "How colonial histories continue to shape institutions and identity.",
    guide: [
      {
        title: "Language, institutions and public life",
        text: (place) => place.topicDetails["colonial-impact"]
      },
      {
        title: "Identity is not a blood percentage",
        text: (place) => place.populationData.summary
      }
    ]
  }
];

const quizSets = {
  history: [
    {
      prompt: "What is the most accurate way to describe Indigenous history?",
      options: ["It concerns only the distant past.", "It includes distinct histories and living communities.", "It is the same across every Caribbean place."],
      answer: 1,
      explanation: "Indigenous peoples have distinct histories, and many communities continue to live, organize and shape life today."
    },
    {
      prompt: "Why can historical sources use different names for the same people?",
      options: ["Outside recorders used inconsistent labels and spellings.", "All communities changed names at the same time.", "Names in archives are always community-preferred."],
      answer: 0,
      explanation: "Colonial sources often imposed labels or varied in spelling; community-preferred names and local scholarship matter."
    },
    {
      prompt: "Which method gives a stronger picture of everyday life?",
      options: ["Relying on one colonial report.", "Combining oral histories, archaeology and written records.", "Guessing from a modern photograph."],
      answer: 1,
      explanation: "Comparing different kinds of evidence helps reveal both detail and the bias or gaps in any single source."
    },
    {
      prompt: "What can a language change reveal?",
      options: ["Only that a language disappeared.", "Contact, policy, migration and community adaptation.", "That everyone spoke the same language."],
      answer: 1,
      explanation: "Language histories reflect power and contact as well as local creativity, continuity and revitalization."
    }
  ],
  art: [
    {
      prompt: "How should a local art or music tradition be understood?",
      options: ["As a fixed style unchanged over time.", "Through its makers, community use and evolving history.", "As a style that belongs to one person only."],
      answer: 1,
      explanation: "Creative traditions evolve; local artists and communities explain their meaning and history best."
    },
    {
      prompt: "What can architecture tell us?",
      options: ["Only which empire built it.", "About climate, materials, power and local knowledge.", "Nothing about everyday life."],
      answer: 1,
      explanation: "Buildings and settlement patterns can reflect climate adaptation, materials, social life and political history."
    },
    {
      prompt: "Why include contemporary artists alongside historical figures?",
      options: ["Art and culture continue to develop.", "Only recent work is authentic.", "Historical art has no context."],
      answer: 0,
      explanation: "Present-day artists extend, question and transform traditions rather than simply repeat them."
    },
    {
      prompt: "What is a respectful way to describe fashion or dance?",
      options: ["Use one national stereotype.", "Name specific makers, communities and contexts.", "Assume one style represents everyone."],
      answer: 1,
      explanation: "Specific attribution avoids flattening diverse communities into a single national image."
    }
  ],
  food: [
    {
      prompt: "What supports a claim that a food originated in one place?",
      options: ["A popular tourism slogan.", "Reliable culinary history and community sources.", "The fact that it is eaten there today."],
      answer: 1,
      explanation: "Popularity and origin are different; use historical and community evidence before making an origin claim."
    },
    {
      prompt: "Why did ingredients and recipes travel across the Caribbean?",
      options: ["Migration, trade, colonization and cultural exchange.", "They never moved between islands.", "Every ingredient has one undisputed origin."],
      answer: 0,
      explanation: "Foodways reflect long histories of movement, coercion, exchange and adaptation."
    },
    {
      prompt: "Is a country's 'national dish' always an official legal designation?",
      options: ["Yes, in every country.", "No; sometimes it is a popular or customary label.", "Only if it contains local fruit."],
      answer: 1,
      explanation: "National-food labels can be customary or contested; confirm whether a government formally designated one."
    },
    {
      prompt: "Which crops have deep Indigenous American histories?",
      options: ["Cassava, maize and cacao.", "Coffee, tea and wheat only.", "All crops grown in the Caribbean."],
      answer: 0,
      explanation: "Cassava, maize and cacao have deep Indigenous American histories, though their use spread globally."
    }
  ],
  environment: [
    {
      prompt: "What does 'endemic' mean in a species profile?",
      options: ["Native only to a particular geographic area.", "Found everywhere in the world.", "Recently introduced by people."],
      answer: 0,
      explanation: "An endemic species is naturally restricted to a particular geographic area; verify the range in a conservation source."
    },
    {
      prompt: "Where should you check a species' current threat category?",
      options: ["A dated social-media post.", "A current conservation assessment such as the IUCN Red List.", "A country's food guide."],
      answer: 1,
      explanation: "Conservation categories are assessments that can change; use a current specialist source."
    },
    {
      prompt: "Is 'modernized versus tribal' a sound population classification?",
      options: ["Yes, it is a standard census measure.", "No; it falsely treats Indigenous people as outside modern life.", "Only for island countries."],
      answer: 1,
      explanation: "This binary is inaccurate and misleading; use specific, self-identified community and settlement data."
    },
    {
      prompt: "Why do wetlands, forests and coral reefs need different conservation approaches?",
      options: ["Their species and environmental pressures differ by ecosystem.", "Every habitat contains the same species.", "Only land-based habitats need protection."],
      answer: 0,
      explanation: "Each habitat supports different plants and animals and faces different pressures, so conservation measures need to fit the ecosystem."
    }
  ],
  colonization: [
    {
      prompt: "Did one European power colonize every Caribbean place?",
      options: ["Yes, the same power ruled all places.", "No; powers, periods and local histories differed.", "No European power was involved anywhere."],
      answer: 1,
      explanation: "Colonial histories differed by place and period and often involved competing empires."
    },
    {
      prompt: "How should an account of slavery describe enslaved people?",
      options: ["Only as labourers in a plantation system.", "As people with families, knowledge, agency and resistance.", "As a single undifferentiated group."],
      answer: 1,
      explanation: "Historical accounts should show both the violence of slavery and the full humanity and agency of those enslaved."
    },
    {
      prompt: "Why compare colonial archives with Indigenous and local histories?",
      options: ["Archives can reflect the perspective of those in power.", "Written documents are always complete.", "Local accounts cannot be evidence."],
      answer: 0,
      explanation: "Archives can omit or distort the experience of people subject to colonial rule; comparison broadens the record."
    },
    {
      prompt: "What is the best way to describe a person's daily life under colonial rule?",
      options: ["Assume one routine for the whole population.", "Use evidence specific to period, status, place and community.", "Invent details to fill gaps."],
      answer: 1,
      explanation: "Daily life varied; careful claims must be grounded in evidence for the particular people and period."
    }
  ],
  "colonial-impact": [
    {
      prompt: "Can a population's Indigenous, African or European ancestry be expressed as a 'blood percentage'?",
      options: ["Yes, one average describes everyone.", "No; that framing is not a reliable measure of identity.", "Yes, if based on appearance."],
      answer: 1,
      explanation: "Identity is not a simple genetic fraction; use self-identified census categories and explain their limits."
    },
    {
      prompt: "What does a census ethnicity percentage actually describe?",
      options: ["Responses to specific questions in a particular census.", "A timeless biological fact.", "Every person's ancestry in equal detail."],
      answer: 0,
      explanation: "Census measures depend on question wording, response options, date and who was counted."
    },
    {
      prompt: "Are colonial effects only part of the past?",
      options: ["Yes; institutions do not retain history.", "No; effects can continue through land, language and institutions.", "Yes, once a country becomes independent."],
      answer: 1,
      explanation: "Colonial legacies can persist, but each claim should be connected to evidence and contemporary context."
    },
    {
      prompt: "What is a responsible way to discuss Indigenous identity today?",
      options: ["Infer it from appearance or DNA.", "Respect community self-identification and present-day institutions.", "Assume Indigenous people live only in isolated areas."],
      answer: 1,
      explanation: "Indigenous identity is not reducible to appearance, DNA or a stereotype about where people live."
    }
  ]
};

const sharedSources = [
  { title: "UNESCO World Heritage List", url: "https://whc.unesco.org/en/list/" },
  { title: "UNESCO Intangible Cultural Heritage Lists", url: "https://ich.unesco.org/en/lists" },
  { title: "Encyclopaedia Britannica — country research", url: null },
  { title: "CARICOM — regional member information", url: "https://caricom.org/member-states-and-associate-members/" }
];

const topicSources = {
  history: [
    { title: "UNESCO — Intangible Cultural Heritage", url: "https://ich.unesco.org/en/lists" },
    { title: "UN Permanent Forum on Indigenous Issues", url: "https://social.desa.un.org/issues/indigenous-peoples" }
  ],
  art: [
    { title: "UNESCO — Intangible Cultural Heritage", url: "https://ich.unesco.org/en/lists" },
    { title: "UNESCO World Heritage List", url: "https://whc.unesco.org/en/list/" }
  ],
  food: [
    { title: "FAO — Latin America and the Caribbean", url: "https://www.fao.org/americas/en/" },
    { title: "UNESCO — Intangible Cultural Heritage", url: "https://ich.unesco.org/en/lists" }
  ],
  environment: [
    { title: "IUCN Red List — species assessments", url: "https://www.iucnredlist.org/" },
    { title: "UNEP Caribbean Environment Programme", url: "https://www.unep.org/cep/" },
    { title: "GBIF — biodiversity data", url: "https://www.gbif.org/" }
  ],
  colonization: [
    { title: "UNESCO — The Slave Route Project", url: "https://www.unesco.org/en/routes/slave-route" },
    { title: "UNESCO World Heritage List", url: "https://whc.unesco.org/en/list/" }
  ],
  "colonial-impact": [
    { title: "UN Statistics Division — census resources", url: "https://unstats.un.org/unsd/demographic-social/census/" },
    { title: "World Bank — country and region data", url: "https://data.worldbank.org/" }
  ]
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function countryHref(place) {
  return `country.html?place=${encodeURIComponent(place.slug)}`;
}

function topicHref(place, topic) {
  return `topic.html?place=${encodeURIComponent(place.slug)}&topic=${encodeURIComponent(topic.key)}`;
}

function topicTitle(topic, placeName) {
  const articleName = placeName === "The Bahamas" ? "the Bahamas" : placeName;
  if (topic.key === "colonial-impact") return `Lasting Colonial Impact on ${escapeHtml(articleName)}`;
  if (topic.key === "environment") return `Environment &amp; Habitats of ${escapeHtml(articleName)}`;
  return `${escapeHtml(topic.title)} of ${escapeHtml(articleName)}`;
}

function britannicaHref(place) {
  return `https://www.britannica.com/place/${place.name.replaceAll(" ", "-")}`;
}

function renderHome() {
  const grid = document.getElementById("country-grid");
  if (!grid) return;
  grid.innerHTML = window.placeData.map((place, index) => `
    <a class="country-card" href="${countryHref(place)}" style="--card-accent:${escapeHtml(place.accent)}">
      <div class="card-top"><span class="card-number">${String(index + 1).padStart(2, "0")}</span><span class="card-arrow" aria-hidden="true">↗</span></div>
      <div><h3>${escapeHtml(place.name)}</h3><p>${escapeHtml(place.card)}</p><span class="place-kind">${escapeHtml(place.kind)}</span></div>
    </a>
  `).join("");
}

function renderNotFound(containerId, title, description, backHref) {
  document.title = `${title} — Islands & Inlets`;
  document.getElementById(containerId).innerHTML = `
    <section class="country-hero"><div class="country-hero-copy"><p class="eyebrow">Field guide</p><h1>Page not found.</h1><p class="country-intro">${escapeHtml(description)}</p><a class="button button-dark" href="${backHref}">Browse the guide <span aria-hidden="true">→</span></a></div></section>`;
}

function getPlace(slug) {
  return window.placeData.find((place) => place.slug === slug);
}

function renderCountry() {
  const slug = new URLSearchParams(window.location.search).get("place");
  const place = getPlace(slug);
  if (!place) {
    renderNotFound("country-content", "Place not found", "That place isn't in this edition of the guide yet.", "index.html#countries");
    return;
  }

  document.title = `${place.name} — Islands & Inlets`;
  document.querySelector('meta[name="description"]').content = `A profile of ${place.name}, followed by six dedicated articles with references and quizzes.`;
  document.querySelector('meta[name="theme-color"]').content = place.accent;
  document.querySelector(".country-hero").style.setProperty("--country-accent", place.accent);
  document.querySelector(".country-art").style.setProperty("--country-accent", place.accent);
  const countryImage = document.getElementById("country-image");
  countryImage.src = place.heroImage.src;
  countryImage.alt = place.heroImage.alt;
  document.getElementById("country-index").textContent = `PLACE FIELD GUIDE / ${String(window.placeData.indexOf(place) + 1).padStart(2, "0")}`;
  document.getElementById("country-title").textContent = place.name;
  document.getElementById("country-location").textContent = place.location;
  document.getElementById("country-intro").textContent = `${place.kind}. ${place.intro}`;
  document.getElementById("britannica-link").href = britannicaHref(place);

  document.getElementById("category-grid").innerHTML = topics.map((topic, index) => `
    <a class="category-card" href="${topicHref(place, topic).replaceAll("&", "&amp;")}" style="--country-accent:${escapeHtml(place.accent)}">
      <span class="category-number">${String(index + 1).padStart(2, "0")}</span>
      <div><h3>${topicTitle(topic, place.name)}</h3><p>${escapeHtml(topic.mini)}</p></div>
      <span class="category-arrow" aria-hidden="true">↗</span>
    </a>
  `).join("");
}

function getProfileQuizQuestion(place) {
  const otherPlaceTypes = ["A sovereign country with no Caribbean connection", "A dependent territory outside the Caribbean"];
  const options = [place.kind, ...otherPlaceTypes];
  const shift = [...place.slug].reduce((sum, character) => sum + character.charCodeAt(0), 0) % options.length;
  const rotated = options.map((_, index) => options[(index + shift) % options.length]);
  return {
    prompt: `How is ${place.name} classified in this guide?`,
    options: rotated,
    answer: rotated.indexOf(place.kind),
    explanation: `${place.name} is described here as ${place.kind.toLowerCase()}. Puerto Rico is a U.S. territory; Cuba and the Dominican Republic are sovereign countries.`
  };
}

function evaluateQuiz(questions, submittedAnswers) {
  const feedback = questions.map((question, index) => ({
    correct: submittedAnswers[index] === question.answer,
    answer: question.options[question.answer],
    explanation: question.explanation
  }));
  const correct = feedback.filter((item) => item.correct).length;
  return { correct, incorrect: questions.length - correct, feedback };
}

function renderQuiz(place, topic) {
  const questions = [getProfileQuizQuestion(place), ...quizSets[topic.key]];
  const form = document.getElementById("quiz-form");
  form.innerHTML = questions.map((question, questionIndex) => `
    <fieldset class="quiz-question">
      <legend><span class="quiz-question-title"><span class="quiz-question-number">${String(questionIndex + 1).padStart(2, "0")}</span>${escapeHtml(question.prompt)}</span></legend>
      <div class="quiz-options">${question.options.map((option, optionIndex) => `
        <label class="quiz-option"><input type="radio" name="q${questionIndex}" value="${optionIndex}"><span>${escapeHtml(option)}</span></label>
      `).join("")}</div>
    </fieldset>
  `).join("");

  const submitButton = document.getElementById("quiz-submit");
  const retryButton = document.getElementById("quiz-retry");
  const result = document.getElementById("quiz-result");
  const feedbackList = document.getElementById("quiz-feedback");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = questions.map((_, index) => {
      const selected = form.querySelector(`input[name="q${index}"]:checked`);
      return selected ? Number(selected.value) : null;
    });
    if (answers.some((answer) => answer === null)) {
      result.textContent = "Choose one answer for all five questions, then try again.";
      feedbackList.innerHTML = "";
      return;
    }

    const score = evaluateQuiz(questions, answers);
    result.textContent = `${score.correct} correct, ${score.incorrect} incorrect.`;
    feedbackList.innerHTML = score.feedback.map((item, index) => `
      <li class="${item.correct ? "is-correct" : "is-incorrect"}">
        <strong>${item.correct ? "Correct" : "Not quite"} · Question ${index + 1}</strong>
        ${item.correct ? "" : `<span class="quiz-answer">Answer: ${escapeHtml(item.answer)}</span>`}
        <p>${escapeHtml(item.explanation)}</p>
      </li>
    `).join("");
    submitButton.hidden = true;
    retryButton.hidden = false;
  });

  retryButton.addEventListener("click", () => {
    form.reset();
    result.textContent = "";
    feedbackList.innerHTML = "";
    submitButton.hidden = false;
    retryButton.hidden = true;
    form.querySelector("input")?.focus();
  });
}

function renderTopicPhotos(photos) {
  if (!photos?.length) return "";
  return `
    <div class="topic-photo-grid" aria-label="Photos for this topic">
      ${photos.map((photo) => `
        <figure class="topic-photo">
          <button class="topic-photo-button" type="button" aria-label="Open photo: ${escapeHtml(photo.caption)}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async">
          </button>
          <figcaption>${escapeHtml(photo.caption)}</figcaption>
        </figure>
      `).join("")}
    </div>
  `;
}

function setupPhotoViewer() {
  if (!window.jQuery) return;
  const $ = window.jQuery;
  const viewer = document.getElementById("photo-viewer");
  const viewerImage = document.getElementById("photo-viewer-image");
  const viewerCaption = document.getElementById("photo-viewer-caption");
  let trigger;

  $(document).on("click", ".topic-photo-button", function () {
    const image = this.querySelector("img");
    trigger = this;
    viewerImage.src = image.src;
    viewerImage.alt = image.alt;
    viewerCaption.textContent = image.closest("figure").querySelector("figcaption").textContent;
    viewer.showModal();
  });
  $(".photo-viewer-close").on("click", () => viewer.close());
  $(viewer).on("click", (event) => {
    if (event.target === viewer) viewer.close();
  });
  $(viewer).on("close", () => trigger?.focus());
}

function renderTopic() {
  const params = new URLSearchParams(window.location.search);
  const place = getPlace(params.get("place"));
  const topic = topics.find((item) => item.key === params.get("topic"));
  if (!place || !topic) {
    renderNotFound("topic-content", "Article not found", "Choose a place and one of its topics from the guide.", "index.html#countries");
    return;
  }

  document.title = `${topic.title} of ${place.name} — Islands & Inlets`;
  document.querySelector('meta[name="description"]').content = `${topic.title} of ${place.name}: country-specific context, research links and a five-question quiz.`;
  document.querySelector('meta[name="theme-color"]').content = place.accent;
  document.querySelector(".topic-hero").style.setProperty("--country-accent", place.accent);
  document.querySelector(".topic-article").style.setProperty("--country-accent", place.accent);
  document.querySelector(".quiz-section").style.setProperty("--country-accent", place.accent);
  document.getElementById("photo-viewer").style.setProperty("--country-accent", place.accent);
  document.getElementById("topic-index").textContent = `${topic.title.toUpperCase()} / ${place.kind.toUpperCase()}`;
  const articlePlaceName = place.name === "The Bahamas" ? "the Bahamas" : place.name;
  document.getElementById("topic-title").textContent = topic.key === "colonial-impact"
    ? `Lasting Colonial Impact on ${articlePlaceName}`
    : `${topic.title} of ${articlePlaceName}`;
  document.getElementById("topic-location").textContent = place.location;
  document.getElementById("topic-intro").textContent = place.intro;
  document.getElementById("topic-art-symbol").textContent = place.symbol;

  const placeUrl = countryHref(place);
  document.getElementById("topic-country-link").href = placeUrl;
  document.getElementById("topic-country-link").textContent = place.name;
  document.getElementById("place-back-link").href = placeUrl;
  document.getElementById("place-back-link").innerHTML = `<span aria-hidden="true">←</span> ${escapeHtml(place.name)}`;
  document.getElementById("topic-footer-back").href = placeUrl;
  document.getElementById("topic-footer-back").textContent = `← Back to ${place.name}`;

  const fact = place.facts[topic.factKey];
  const topicPhotos = place.topicImages?.[topic.key] || [];
  const guideSections = topic.guide.map((section) => `
    <section class="article-detail">
      <h2>${escapeHtml(section.title)}</h2>
      <p>${escapeHtml(section.text(place))}</p>
    </section>
  `).join("");
  document.getElementById("topic-article").innerHTML = `
    <div class="article-main-grid">
      <section class="article-lead"><p class="eyebrow">Country-specific research note</p><p>${escapeHtml(fact)}</p></section>
      <div class="article-detail-grid">${guideSections}</div>
    </div>
    ${renderTopicPhotos(topicPhotos)}
  `;

  const countrySource = { title: `Encyclopaedia Britannica — ${place.name}`, url: britannicaHref(place) };
  const wikiUrl = topic.key === "colonial-impact" ? place.populationData.url : place.populationData.pageUrl;
  const wikiSource = { title: `Wikipedia — ${place.name}`, url: wikiUrl };
  const sources = [countrySource, wikiSource, ...(topicSources[topic.key] || []), ...sharedSources.slice(0, 2)];
  document.getElementById("topic-source-list").innerHTML = sources.map((source) => `
    <li><a href="${source.url}" target="_blank" rel="noreferrer">${escapeHtml(source.title)} <span aria-hidden="true">↗</span></a></li>
  `).join("");
  renderQuiz(place, topic);
  setupPhotoViewer();
}

function renderSources() {
  const topicNames = new Map(topics.map((topic) => [topic.key, topic.title]));
  const creditGroups = window.placeData.map((place) => {
    const credits = [
      { title: "Country profile photo", src: place.heroImage?.src },
      ...Object.entries(place.topicImages || {}).flatMap(([topicKey, photos]) =>
        photos.map((photo) => ({
          title: `${topicNames.get(topicKey) || topicKey} — ${photo.caption}`,
          src: photo.src
        }))
      )
    ].filter((credit) => credit.src);
    return `
      <details class="media-credit-group">
        <summary>${escapeHtml(place.name)} — ${credits.length} image sources</summary>
        <ul>${credits.map((credit) => `
          <li><a href="${escapeHtml(credit.src)}" target="_blank" rel="noreferrer">${escapeHtml(credit.title)}</a></li>
        `).join("")}</ul>
      </details>
    `;
  }).join("");
  document.getElementById("media-credit-list").innerHTML = creditGroups;
}

if (document.body.dataset.page === "home") renderHome();
if (document.body.dataset.page === "country") renderCountry();
if (document.body.dataset.page === "topic") renderTopic();
if (document.body.dataset.page === "sources") renderSources();
