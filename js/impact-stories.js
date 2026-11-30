(function () {
  "use strict";

  const stories = [
    {
      id: "learning-tools", campaignId: "education", category: "Education", art: "education",
      title: "A welcoming space to learn",
      summary: "A classroom feels more inviting when learners have the basic tools to take part, practise and explore new ideas.",
      highlight: "Illustrative focus: notebooks, pencils and age-appropriate reading materials.",
      detail: "This demo story follows a possible community learning initiative. Contributions to the Education for Children campaign are represented as support for school essentials. The example explains the intended purpose of the campaign; it is not a report of verified deliveries or measured outcomes.",
      label: "Learning essentials"
    },
    {
      id: "water-access", campaignId: "clean-water", category: "Water", art: "water",
      title: "Making water access a shared priority",
      summary: "Reliable water access can make everyday routines easier for households and strengthen community wellbeing.",
      highlight: "Illustrative focus: safer storage, community water access and hygiene awareness.",
      detail: "This demo story describes how a community water initiative could combine practical water points, safe storage and simple hygiene information. It is connected to the Clean Water for Communities sample campaign and does not claim that infrastructure has been installed.",
      label: "Community water"
    },
    {
      id: "nourishing-families", campaignId: "food-support", category: "Food", art: "food",
      title: "Supporting nourishing everyday meals",
      summary: "Food support can focus on useful household essentials and choices shaped by the needs of local families.",
      highlight: "Illustrative focus: nutritious pantry staples and family food-support packs.",
      detail: "This demo story outlines a possible food-support approach centred on practical pantry staples and community awareness. It links to the Nutrition for Every Child sample campaign. Any quantities, beneficiaries or completed distributions would need real project records before being reported as outcomes.",
      label: "Food support"
    }
  ];

  const art = {
    education: '<svg viewBox="0 0 520 220" aria-hidden="true"><circle cx="410" cy="55" r="45" fill="#FFF1D7"/><path d="M0 170Q120 130 250 170T520 165V220H0Z" fill="#D5F0E6"/><rect x="125" y="55" width="190" height="125" rx="12" fill="#fff"/><path d="M220 67v100" stroke="#C8E5DA" stroke-width="7"/><path d="M145 88h55m-55 20h55m35-20h55m-55 20h55" stroke="#4ECDC4" stroke-width="7" stroke-linecap="round"/><path d="M345 170v-38a48 48 0 0196 0v38" fill="#1A535C"/><circle cx="393" cy="112" r="22" fill="#FFCBAC"/></svg>',
    water: '<svg viewBox="0 0 520 220" aria-hidden="true"><circle cx="405" cy="55" r="48" fill="#DDF6F1"/><path d="M0 175q130-42 260 0t260 0v45H0Z" fill="#B9EDE5"/><path d="M260 25c-40 55-68 83-68 120a68 68 0 00136 0c0-37-28-65-68-120Z" fill="#4ECDC4"/><path d="M260 65c-22 31-38 52-38 78a38 38 0 0076 0c0-26-16-47-38-78Z" fill="#E9FCF6"/><path d="M95 125h90v58H95z" fill="#1A535C"/><path d="M85 125l55-38 55 38" fill="none" stroke="#1A535C" stroke-width="9"/></svg>',
    food: '<svg viewBox="0 0 520 220" aria-hidden="true"><circle cx="410" cy="55" r="47" fill="#FFF1D7"/><path d="M0 175q130-42 260 0t260 0v45H0Z" fill="#E6F3D9"/><path d="M165 80q95-50 190 0l-15 112H180Z" fill="#fff"/><path d="M168 83q90-48 184 0" fill="none" stroke="#1A535C" stroke-width="9" stroke-linecap="round"/><path d="M215 115c-22-18-52 12 0 48 52-36 22-66 0-48Z" fill="#FF6B6B"/><path d="M315 135c-16-14-40 9 0 36 40-27 16-50 0-36Z" fill="#4ECDC4"/></svg>'
  };

  const grid = document.getElementById("impact-story-grid");
  const search = document.getElementById("story-search");
  const count = document.getElementById("story-results-count");
  const empty = document.getElementById("story-empty-state");
  const reset = document.getElementById("clear-story-filters");
  const filterButtons = Array.from(document.querySelectorAll("[data-story-filter]"));
  let activeCategory = "all";

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[ch]);
  }

  function render() {
    const term = (search.value || "").trim().toLowerCase();
    const matches = stories.filter((story) => {
      const categoryMatch = activeCategory === "all" || story.category === activeCategory;
      const haystack = [story.title, story.category, story.summary, story.highlight, story.detail].join(" ").toLowerCase();
      return categoryMatch && haystack.includes(term);
    });

    grid.innerHTML = matches.map((story) => {
      const campaign = (window.CHARITREE_CAMPAIGNS || []).find((item) => item.id === story.campaignId);
      const campaignLink = campaign
        ? `<a class="impact-story-link" href="campaign-details.html?id=${encodeURIComponent(campaign.id)}">Explore ${escapeHTML(campaign.title)} →</a>`
        : "";
      return `
        <article class="impact-story-card">
          <div class="impact-story-art impact-story-art--${story.art}">
            ${art[story.art]}
            <span class="impact-story-tag">${escapeHTML(story.category)}</span>
          </div>
          <div class="impact-story-body">
            <div class="impact-story-meta"><span>${escapeHTML(story.label)}</span><span>Demo story</span></div>
            <h3>${escapeHTML(story.title)}</h3>
            <p>${escapeHTML(story.summary)}</p>
            <div class="impact-story-highlight"><strong>Potential area of impact</strong>${escapeHTML(story.highlight.replace("Illustrative focus: ", ""))}</div>
            <details class="impact-story-details">
              <summary>Read the full story</summary>
              <div class="impact-story-detail-copy">
                <p>${escapeHTML(story.detail)}</p>
                ${campaignLink}
                <span class="impact-story-disclaimer">Illustrative content — not a verified project outcome.</span>
              </div>
            </details>
          </div>
        </article>`;
    }).join("");

    grid.hidden = matches.length === 0;
    empty.hidden = matches.length !== 0;
    count.textContent = `Showing ${matches.length} of ${stories.length} illustrative demo stories`;
  }

  search.addEventListener("input", render);
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.storyFilter;
      filterButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      render();
    });
  });

  reset.addEventListener("click", () => {
    search.value = "";
    activeCategory = "all";
    filterButtons.forEach((button) => {
      const selected = button.dataset.storyFilter === "all";
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    render();
    search.focus();
  });

  document.addEventListener("DOMContentLoaded", render);
})();
