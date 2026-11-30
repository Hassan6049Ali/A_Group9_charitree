/**
 * Page 1: Fundraising Events
 * Handles search, category filtering, sorting, live countdown, pagination,
 * empty state, and merging published fundraisers from localStorage.
 */
(function () {
  "use strict";

  const PUBLISHED_STORAGE_KEY = "charitree_published_fundraisers";
  const CARDS_PER_PAGE = 6;

  const BASE_EVENTS = [
    {
      id: "margalla-charity-walk",
      title: "Margalla Charity Walk",
      category: "Charity Walk",
      dateLabel: "Sat 5 Dec",
      location: "Islamabad",
      eventDate: "2026-12-05T09:00:00",
      raised: 120000,
      goal: 200000,
      donors: 86,
      organiser: "Ayesha Khan",
      image: "../assets/images/margalla-walk.svg",
      story:
        "A 5km community trail walk at Trail 3 Margalla Hills supporting school supplies and scholarships for underserved students.",
      createdOrder: 1,
    },
    {
      id: "hope-gala-dinner",
      title: "Hope Gala Dinner",
      category: "Gala Dinner",
      dateLabel: "Fri 11 Dec",
      location: "Rawalpindi",
      eventDate: "2026-12-11T19:00:00",
      raised: 80000,
      goal: 300000,
      donors: 42,
      organiser: "Bilal Ahmed",
      image: "../assets/images/hope-gala.svg",
      story:
        "An evening community dinner and silent charity auction raising funds for pediatric clinic equipment in Rawalpindi.",
      createdOrder: 2,
    },
    {
      id: "bake-sale-drive",
      title: "Bake Sale Drive",
      category: "Bake Sale",
      dateLabel: "Sun 13 Dec",
      location: "F-7 Markaz",
      eventDate: "2026-12-13T11:00:00",
      raised: 45000,
      goal: 60000,
      donors: 64,
      organiser: "Sana Tariq",
      image: "../assets/images/bake-sale.svg",
      story:
        "Weekend artisan bake sale hosted by university volunteers to fund warm winter meal kits for daily wage families.",
      createdOrder: 3,
    },
    {
      id: "clean-water-5k",
      title: "Clean Water 5K Walk",
      category: "Charity Walk",
      dateLabel: "Sat 19 Dec",
      location: "F-9 Park",
      eventDate: "2026-12-19T08:30:00",
      raised: 95000,
      goal: 150000,
      donors: 58,
      organiser: "Hamza Raza",
      image: "../assets/images/clean-water.svg",
      story:
        "Morning park walk raising funds for solar-powered water filtration units in rural communities.",
      createdOrder: 4,
    },
    {
      id: "winter-warmth-online",
      title: "Winter Warmth Virtual Drive",
      category: "Online",
      dateLabel: "Mon 21 Dec",
      location: "Online",
      eventDate: "2026-12-21T18:00:00",
      raised: 140000,
      goal: 180000,
      donors: 112,
      organiser: "Zainab Malik",
      image: "../assets/images/winter-relief.svg",
      story:
        "Nationwide online campaign collecting funds for blankets, heaters, and winter clothing packages.",
      createdOrder: 5,
    },
    {
      id: "campus-cookie-fest",
      title: "Campus Cookie & Chai Fest",
      category: "Bake Sale",
      dateLabel: "Wed 23 Dec",
      location: "H-12 Campus",
      eventDate: "2026-12-23T12:00:00",
      raised: 32000,
      goal: 50000,
      donors: 49,
      organiser: "Omar Farooq",
      image: "../assets/images/bake-sale.svg",
      story:
        "Student-run bake stall and chai corner supporting digital literacy tablets for community libraries.",
      createdOrder: 6,
    },
    {
      id: "starlight-charity-banquet",
      title: "Starlight Charity Banquet",
      category: "Gala Dinner",
      dateLabel: "Sat 26 Dec",
      location: "Lahore",
      eventDate: "2026-12-26T19:30:00",
      raised: 210000,
      goal: 400000,
      donors: 74,
      organiser: "Mehreen Qureshi",
      image: "../assets/images/hope-gala.svg",
      story:
        "Annual community banquet supporting maternal healthcare outreach camps.",
      createdOrder: 7,
    },
    {
      id: "digital-books-stream",
      title: "24-Hour Readathon Online",
      category: "Online",
      dateLabel: "Tue 29 Dec",
      location: "Online",
      eventDate: "2026-12-29T10:00:00",
      raised: 68000,
      goal: 100000,
      donors: 53,
      organiser: "Nadia Hussain",
      image: "../assets/images/online-drive.svg",
      story:
        "Livestreamed community reading marathon funding bilingual storybooks for primary schools.",
      createdOrder: 8,
    },
    {
      id: "canal-side-walkathon",
      title: "Canal Side Walkathon",
      category: "Charity Walk",
      dateLabel: "Sat 2 Jan",
      location: "Lahore",
      eventDate: "2027-01-02T08:00:00",
      raised: 54000,
      goal: 120000,
      donors: 36,
      organiser: "Usman Javed",
      image: "../assets/images/margalla-walk.svg",
      story:
        "New Year morning charity walk funding tree plantation belts and shaded neighborhood parks.",
      createdOrder: 9,
    },
    {
      id: "artisan-pastry-sunday",
      title: "Artisan Pastry Sunday",
      category: "Bake Sale",
      dateLabel: "Sun 3 Jan",
      location: "G-6 Islamabad",
      eventDate: "2027-01-03T10:30:00",
      raised: 28000,
      goal: 45000,
      donors: 31,
      organiser: "Hira Siddiqui",
      image: "../assets/images/bake-sale.svg",
      story:
        "Home bakers uniting to sponsor school lunch boxes for one full semester.",
      createdOrder: 10,
    },
    {
      id: "community-iftaar-pledge",
      title: "Unity Gala & Fundraiser",
      category: "Gala Dinner",
      dateLabel: "Fri 8 Jan",
      location: "Karachi",
      eventDate: "2027-01-08T19:00:00",
      raised: 165000,
      goal: 250000,
      donors: 61,
      organiser: "Saad Memon",
      image: "../assets/images/hope-gala.svg",
      story:
        "Formal community dinner supporting coastal mangrove restoration and fisherfolk livelihoods.",
      createdOrder: 11,
    },
    {
      id: "coding-for-all-online",
      title: "Code for Change Telethon",
      category: "Online",
      dateLabel: "Sun 10 Jan",
      location: "Online",
      eventDate: "2027-01-10T16:00:00",
      raised: 112000,
      goal: 160000,
      donors: 89,
      organiser: "Taimoor Ali",
      image: "../assets/images/online-drive.svg",
      story:
        "Online tech workshop & pledge drive equipping youth centers with refurbished laptops.",
      createdOrder: 12,
    },
    {
      id: "run-for-education",
      title: "Run for Education",
      category: "Charity Walk",
      dateLabel: "Sat 16 Jan",
      location: "Islamabad",
      eventDate: "2027-01-16T08:00:00",
      raised: 120000,
      goal: 200000,
      donors: 86,
      organiser: "Ayesha Khan",
      image: "../assets/images/education-run.svg",
      story:
        "Community run covering full annual school fees and uniforms for 40 children.",
      createdOrder: 13,
    },
    {
      id: "neighborhood-cupcake-day",
      title: "Neighborhood Cupcake Day",
      category: "Bake Sale",
      dateLabel: "Sun 17 Jan",
      location: "Bahria Town",
      eventDate: "2027-01-17T13:00:00",
      raised: 19500,
      goal: 40000,
      donors: 22,
      organiser: "Fatima Noor",
      image: "../assets/images/bake-sale.svg",
      story:
        "Family-friendly bake sale raising emergency medical aid vouchers.",
      createdOrder: 14,
    },
    {
      id: "green-canopy-gala",
      title: "Green Canopy Benefit Dinner",
      category: "Gala Dinner",
      dateLabel: "Fri 22 Jan",
      location: "Islamabad",
      eventDate: "2027-01-22T19:30:00",
      raised: 190000,
      goal: 320000,
      donors: 67,
      organiser: "Kamran Aziz",
      image: "../assets/images/default-cover.svg",
      story:
        "Benefit dinner funding urban micro-forests and community composting hubs.",
      createdOrder: 15,
    },
  ];

  const searchInput = document.getElementById("event-search");
  const sortSelect = document.getElementById("event-sort");
  const categoryContainer = document.getElementById("category-pills");
  const eventsGrid = document.getElementById("events-grid");
  const emptyState = document.getElementById("empty-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const paginationNav = document.getElementById("pagination-nav");
  const countNote = document.getElementById("events-count-note");
  const countdownEl = document.getElementById("next-event-countdown");
  const countdownNameEl = document.getElementById("next-event-name");

  const state = {
    search: "",
    category: "All",
    sort: "soonest",
    page: 1,
  };

  function formatRs(amount) {
    return "Rs " + Number(amount || 0).toLocaleString("en-US");
  }

  function formatShortDate(isoDate) {
    const dt = new Date(isoDate);
    if (Number.isNaN(dt.getTime())) return "Upcoming";
    return dt.toLocaleDateString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });
  }

  function loadAllEvents() {
    let published = [];
    try {
      const raw = localStorage.getItem(PUBLISHED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          published = parsed.map((item, idx) => ({
            id: item.id,
            title: item.title,
            category: item.eventFilterCategory || "Online",
            causeCategory: item.category || "Community",
            dateLabel: formatShortDate(item.endDate),
            location: "Online",
            eventDate: item.endDate ? `${item.endDate}T18:00:00` : new Date().toISOString(),
            raised: Number(item.raised || 0),
            goal: Number(item.goal || 5000),
            donors: Number(item.donors || 0),
            organiser: item.organiser || "Community Organizer",
            image: item.coverImage || "../assets/images/default-cover.svg",
            story: item.story || "",
            createdOrder: 100 + idx,
          }));
        }
      }
    } catch (err) {
      console.warn("Unable to read published fundraisers:", err);
    }
    return [...BASE_EVENTS, ...published];
  }

  function getFilteredAndSortedEvents() {
    const allEvents = loadAllEvents();
    const query = state.search.trim().toLowerCase();

    const filtered = allEvents.filter((ev) => {
      const matchesCategory =
        state.category === "All" ||
        ev.category === state.category ||
        ev.causeCategory === state.category;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = `${ev.title} ${ev.location} ${ev.category} ${ev.causeCategory || ""} ${ev.story}`.toLowerCase();
      return haystack.includes(query);
    });

    filtered.sort((a, b) => {
      if (state.sort === "most-funded") {
        const pctA = a.goal > 0 ? a.raised / a.goal : 0;
        const pctB = b.goal > 0 ? b.raised / b.goal : 0;
        return pctB - pctA || b.raised - a.raised;
      }
      if (state.sort === "highest-goal") {
        return b.goal - a.goal;
      }
      if (state.sort === "newest") {
        return b.createdOrder - a.createdOrder;
      }
      // Default: soonest
      return new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime();
    });

    return filtered;
  }

  function createEventCard(ev) {
    const pct = ev.goal > 0 ? Math.min(100, Math.round((ev.raised / ev.goal) * 100)) : 0;
    const card = document.createElement("article");
    card.className = "event-card";

    const img = document.createElement("img");
    img.className = "event-thumb";
    img.src = ev.image || "../assets/images/default-cover.svg";
    img.alt = `${ev.title} banner`;
    img.onerror = function () {
      this.src = "../assets/images/default-cover.svg";
    };

    const header = document.createElement("div");
    header.className = "event-card-header";

    const title = document.createElement("h2");
    title.className = "event-title";
    title.textContent = ev.title;

    const badge = document.createElement("span");
    badge.className = "event-badge";
    badge.textContent = ev.causeCategory || ev.category;

    header.append(title, badge);

    const meta = document.createElement("p");
    meta.className = "event-meta";
    meta.textContent = `${ev.dateLabel} · ${ev.location}`;

    const track = document.createElement("div");
    track.className = "progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-valuenow", String(pct));
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    const funding = document.createElement("p");
    funding.className = "event-funding";
    funding.textContent = `${formatRs(ev.raised)} of ${formatRs(ev.goal)}`;

    const actions = document.createElement("div");
    actions.className = "event-actions";

    const detailsLink = document.createElement("a");
    detailsLink.className = "btn btn-primary btn-sm";
    detailsLink.href = `fundraiser-details.html?id=${encodeURIComponent(ev.id)}`;
    detailsLink.textContent = "View Details";

    actions.appendChild(detailsLink);
    card.append(img, header, meta, track, funding, actions);
    return card;
  }

  function renderPagination(totalPages) {
    paginationNav.innerHTML = "";
    if (totalPages <= 1) return;

    const label = document.createElement("span");
    label.className = "pagination-label";
    label.textContent = "Pagination:";
    paginationNav.appendChild(label);

    const prevBtn = document.createElement("button");
    prevBtn.className = "page-btn";
    prevBtn.type = "button";
    prevBtn.textContent = "<";
    prevBtn.setAttribute("aria-label", "Previous page");
    prevBtn.disabled = state.page <= 1;
    prevBtn.addEventListener("click", () => {
      if (state.page > 1) {
        state.page -= 1;
        render();
      }
    });
    paginationNav.appendChild(prevBtn);

    for (let p = 1; p <= totalPages; p += 1) {
      const btn = document.createElement("button");
      btn.className = "page-btn" + (p === state.page ? " is-active" : "");
      btn.type = "button";
      btn.textContent = String(p);
      btn.setAttribute("aria-label", `Page ${p}`);
      if (p === state.page) btn.setAttribute("aria-current", "page");
      btn.addEventListener("click", () => {
        state.page = p;
        render();
      });
      paginationNav.appendChild(btn);
    }

    const nextBtn = document.createElement("button");
    nextBtn.className = "page-btn";
    nextBtn.type = "button";
    nextBtn.textContent = ">";
    nextBtn.setAttribute("aria-label", "Next page");
    nextBtn.disabled = state.page >= totalPages;
    nextBtn.addEventListener("click", () => {
      if (state.page < totalPages) {
        state.page += 1;
        render();
      }
    });
    paginationNav.appendChild(nextBtn);
  }

  function render() {
    const items = getFilteredAndSortedEvents();
    const totalPages = Math.max(1, Math.ceil(items.length / CARDS_PER_PAGE));
    if (state.page > totalPages) state.page = totalPages;

    eventsGrid.innerHTML = "";

    if (items.length === 0) {
      eventsGrid.hidden = true;
      emptyState.hidden = false;
      countNote.textContent = "Showing 0 events";
      renderPagination(0);
      return;
    }

    eventsGrid.hidden = false;
    emptyState.hidden = true;

    const startIdx = (state.page - 1) * CARDS_PER_PAGE;
    const pageItems = items.slice(startIdx, startIdx + CARDS_PER_PAGE);

    pageItems.forEach((ev) => {
      eventsGrid.appendChild(createEventCard(ev));
    });

    const endIdx = startIdx + pageItems.length;
    countNote.textContent = `Showing ${startIdx + 1}–${endIdx} of ${items.length} events`;
    renderPagination(totalPages);
  }

  function updateCountdown() {
    if (!countdownEl) return;
    const now = Date.now();
    const allEvents = loadAllEvents()
      .map((ev) => ({ ...ev, ts: new Date(ev.eventDate).getTime() }))
      .filter((ev) => !Number.isNaN(ev.ts) && ev.ts > now)
      .sort((a, b) => a.ts - b.ts);

    let targetTs;
    let targetTitle;
    if (allEvents.length > 0) {
      targetTs = allEvents[0].ts;
      targetTitle = allEvents[0].title;
    } else {
      // Fallback offset if all sample dates have passed in the future
      targetTs = now + (12 * 24 * 60 + 4 * 60 + 30) * 60 * 1000;
      targetTitle = "Upcoming Community Event";
    }

    const diffMs = Math.max(0, targetTs - now);
    const totalMinutes = Math.floor(diffMs / 60000);
    const days = Math.floor(totalMinutes / (60 * 24));
    const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
    const mins = totalMinutes % 60;

    const pad = (n) => String(n).padStart(2, "0");
    countdownEl.textContent = `${days}d ${pad(hours)}h ${pad(mins)}m`;
    if (countdownNameEl) {
      countdownNameEl.textContent = targetTitle;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      state.search = searchInput.value;
      state.page = 1;
      render();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.page = 1;
      render();
    });
  }

  if (categoryContainer) {
    categoryContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-pill");
      if (!btn) return;
      state.category = btn.getAttribute("data-category") || "All";
      state.page = 1;

      categoryContainer.querySelectorAll(".filter-pill").forEach((pill) => {
        const active = pill === btn;
        pill.classList.toggle("is-active", active);
        pill.setAttribute("aria-selected", String(active));
      });
      render();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      state.search = "";
      state.category = "All";
      state.sort = "soonest";
      state.page = 1;
      if (searchInput) searchInput.value = "";
      if (sortSelect) sortSelect.value = "soonest";
      if (categoryContainer) {
        categoryContainer.querySelectorAll(".filter-pill").forEach((pill) => {
          const isAll = pill.getAttribute("data-category") === "All";
          pill.classList.toggle("is-active", isAll);
          pill.setAttribute("aria-selected", String(isAll));
        });
      }
      render();
    });
  }

  render();
  updateCountdown();
  window.setInterval(updateCountdown, 30000);
})();
