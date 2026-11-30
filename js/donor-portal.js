(function () {
  "use strict";

  const KEYS = {
    favorites: "charitree_favorites_v1",
    sessionDonations: "charitree_demo_donations",
    customDonations: "charitree_custom_donations_v1",
    pledgeStates: "charitree_pledge_states_v1"
  };

  const campaigns = window.CHARITREE_CAMPAIGNS || [];
  const page = document.body.dataset.page || "";
  const currency = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

  /* Illustrative starter donation history aligned with js/data.js campaigns */
  const SEED_DONATIONS = [
    {
      receipt: "CHR-DEMO-4810923",
      campaignId: "education",
      amount: 2500,
      frequency: "Monthly",
      status: "Active",
      createdAt: "2026-11-18T10:15:00.000Z",
      note: "For classroom notebooks and reading kits."
    },
    {
      receipt: "CHR-DEMO-4763210",
      campaignId: "clean-water",
      amount: 5000,
      frequency: "One-time",
      status: "Completed",
      createdAt: "2026-11-05T14:40:00.000Z",
      note: "Community water storage support."
    },
    {
      receipt: "CHR-DEMO-4701588",
      campaignId: "food-support",
      amount: 1000,
      frequency: "One-time",
      status: "Completed",
      createdAt: "2026-10-21T09:05:00.000Z",
      note: "Family nutrition pack contribution."
    },
    {
      receipt: "CHR-DEMO-4658901",
      campaignId: "education",
      amount: 1500,
      frequency: "Monthly",
      status: "Paused",
      createdAt: "2026-09-14T16:30:00.000Z",
      note: "Student stationery supplies."
    }
  ];

  function readJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeJson(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      return false;
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  function formatMoney(value) {
    return `Rs. ${currency.format(Number(value) || 0)}`;
  }

  function formatDate(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "Recent demo entry";
    return date.toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const toast = document.createElement("div");
    toast.className = "toast-message";
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3400);
  }

  function campaignArtwork(kind) {
    const start = '<svg viewBox="0 0 520 260" class="campaign-art__svg" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    const end = "</svg>";
    if (kind === "education") {
      return `${start}<circle cx="395" cy="74" r="56" fill="#FFF1D7"/><path d="M0 205Q110 160 220 205T520 195V260H0Z" fill="#D5F0E6"/><rect x="128" y="93" width="188" height="126" rx="12" fill="#fff"/><path d="M222 106v104" stroke="#C8E5DA" stroke-width="7"/><path d="M147 119h60M147 139h60M244 119h49M244 139h49" stroke="#4ECDC4" stroke-width="7" stroke-linecap="round"/><path d="M337 181c0-31 24-55 55-55s55 24 55 55v40H337Z" fill="#1A535C"/><circle cx="391" cy="119" r="24" fill="#FFCBAC"/><path d="M372 112q20-29 41 0" fill="#1A535C"/><path d="M356 160q35-28 70 0" fill="#4ECDC4"/>${end}`;
    }
    if (kind === "water") {
      return `${start}<circle cx="386" cy="80" r="61" fill="#DDF6F1"/><path d="M0 197q90-36 180 0t180 0 160 0v63H0Z" fill="#B9EDE5"/><path d="M259 44c-42 57-74 90-74 132a74 74 0 00148 0c0-42-32-75-74-132Z" fill="#4ECDC4"/><path d="M259 81c-23 35-40 58-40 88a40 40 0 0080 0c0-30-17-53-40-88Z" fill="#E9FCF6"/><path d="M115 145h82v67h-82z" fill="#1A535C" opacity=".9"/>${end}`;
    }
    return `${start}<circle cx="393" cy="80" r="59" fill="#FFF1D7"/><path d="M0 204q130-42 260 0t260 0v56H0Z" fill="#E6F3D9"/><path d="M165 98q95-54 190 0l-15 118H180Z" fill="#fff"/><path d="M216 157c-21-18-52 12 0 48 52-36 21-66 0-48Z" fill="#FF6B6B"/><path d="M315 158c-16-14-40 9 0 36 40-27 16-50 0-36Z" fill="#4ECDC4"/>${end}`;
  }

  function findCampaign(id) {
    return campaigns.find((item) => item.id === id) || campaigns[0] || {
      id: "education",
      title: "Education for Children",
      category: "Education",
      location: "Rural communities, Pakistan",
      art: "education",
      target: 500000,
      raised: 327500,
      impact: []
    };
  }

  function getImpactSnippet(campaign, amount) {
    const tiers = Array.isArray(campaign.impact) ? campaign.impact : [];
    const matched = [...tiers].reverse().find((tier) => Number(amount) >= tier.amount);
    if (matched) return `Your contribution ${matched.text}`;
    return `Your contribution helps support ${campaign.title.toLowerCase()}.`;
  }

  function getAllDonations() {
    const pledgeStates = readJson(localStorage, KEYS.pledgeStates, {});
    const sessionList = readJson(sessionStorage, KEYS.sessionDonations, []);
    const customList = readJson(localStorage, KEYS.customDonations, []);

    const normalized = [];
    const seen = new Set();

    const addEntry = (raw) => {
      if (!raw || !raw.receipt || seen.has(raw.receipt)) return;
      seen.add(raw.receipt);
      const frequency = raw.frequency === "Monthly" ? "Monthly" : "One-time";
      const defaultStatus = frequency === "Monthly" ? "Active" : "Completed";
      const status = pledgeStates[raw.receipt] || raw.status || defaultStatus;
      normalized.push({
        receipt: String(raw.receipt),
        campaignId: raw.campaignId || "education",
        amount: Number(raw.amount) || 500,
        frequency,
        status,
        createdAt: raw.createdAt || new Date().toISOString(),
        note: raw.note ? String(raw.note) : ""
      });
    };

    customList.forEach(addEntry);
    sessionList.forEach(addEntry);
    SEED_DONATIONS.forEach(addEntry);

    return normalized;
  }

  function initMyDonations() {
    const listEl = document.getElementById("donations-list");
    if (!listEl) return;

    const searchInput = document.getElementById("donation-search");
    const sortSelect = document.getElementById("donation-sort");
    const filterButtons = Array.from(document.querySelectorAll("[data-donation-filter]"));
    const countEl = document.getElementById("donations-results-count");
    const emptyEl = document.getElementById("donations-empty");
    const clearBtn = document.getElementById("clear-donation-filters");

    let activeFilter = "all";

    function updateKPIs(all) {
      const totalAmount = all.reduce((sum, item) => sum + item.amount, 0);
      const uniqueCauses = new Set(all.map((item) => item.campaignId)).size;
      const activeMonthly = all.filter((item) => item.frequency === "Monthly" && item.status === "Active").length;

      document.getElementById("kpi-total-amount").textContent = formatMoney(totalAmount);
      document.getElementById("kpi-donation-count").textContent = String(all.length);
      document.getElementById("kpi-causes-count").textContent = String(uniqueCauses);
      document.getElementById("kpi-monthly-count").textContent = String(activeMonthly);
    }

    function renderList() {
      const all = getAllDonations();
      updateKPIs(all);

      const term = (searchInput.value || "").trim().toLowerCase();
      let filtered = all.filter((item) => {
        const campaign = findCampaign(item.campaignId);
        const filterMatch =
          activeFilter === "all" ||
          (activeFilter === "Monthly" && item.frequency === "Monthly") ||
          (activeFilter === "One-time" && item.frequency === "One-time") ||
          (activeFilter === "Active" && item.status === "Active");

        const searchable = `${campaign.title} ${campaign.category} ${item.receipt} ${item.note} ${item.status} ${item.frequency}`.toLowerCase();
        return filterMatch && searchable.includes(term);
      });

      const sortBy = sortSelect.value;
      if (sortBy === "newest") {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortBy === "amount-high") {
        filtered.sort((a, b) => b.amount - a.amount);
      } else if (sortBy === "amount-low") {
        filtered.sort((a, b) => a.amount - b.amount);
      } else if (sortBy === "campaign") {
        filtered.sort((a, b) => findCampaign(a.campaignId).title.localeCompare(findCampaign(b.campaignId).title));
      }

      countEl.textContent = `Showing ${filtered.length} of ${all.length} demo donations`;
      listEl.hidden = filtered.length === 0;
      emptyEl.hidden = filtered.length !== 0;

      listEl.innerHTML = filtered.map((item) => {
        const campaign = findCampaign(item.campaignId);
        const statusClass =
          item.status === "Active"
            ? "status-pill--active"
            : item.status === "Paused"
              ? "status-pill--paused"
              : "status-pill--completed";
        const toggleButton = item.frequency === "Monthly"
          ? `<button class="btn-chip ${item.status === "Active" ? "btn-chip--coral" : ""}" type="button" data-toggle-pledge="${escapeHtml(item.receipt)}">${item.status === "Active" ? "Pause monthly" : "Resume monthly"}</button>`
          : "";

        return `
          <article class="donation-item">
            <a class="donation-item__art campaign-art campaign-art--${escapeHtml(campaign.art)}" href="campaign-details.html?id=${encodeURIComponent(campaign.id)}" aria-label="View ${escapeHtml(campaign.title)}">
              ${campaignArtwork(campaign.art)}
            </a>
            <div class="donation-item__main">
              <div class="donation-item__badges">
                <span class="status-pill ${statusClass}">${escapeHtml(item.status)}</span>
                <span class="status-pill status-pill--freq">${escapeHtml(item.frequency)}</span>
                <span class="status-pill status-pill--freq">${escapeHtml(campaign.category)}</span>
              </div>
              <h3 class="donation-item__title">
                <a href="campaign-details.html?id=${encodeURIComponent(campaign.id)}">${escapeHtml(campaign.title)}</a>
              </h3>
              <div class="donation-item__meta">
                <span>Ref: <strong>${escapeHtml(item.receipt)}</strong></span>
                <span>Date: ${escapeHtml(formatDate(item.createdAt))}</span>
              </div>
              <p class="donation-item__impact">${escapeHtml(item.note || getImpactSnippet(campaign, item.amount))}</p>
            </div>
            <div class="donation-item__side">
              <span class="donation-item__amount">${escapeHtml(formatMoney(item.amount))}</span>
              <div class="donation-item__actions">
                <a class="btn-chip" href="donation-receipts.html?receipt=${encodeURIComponent(item.receipt)}">View receipt</a>
                <a class="btn-chip" href="campaign-details.html?id=${encodeURIComponent(campaign.id)}#donate">Donate again</a>
                ${toggleButton}
              </div>
            </div>
          </article>
        `;
      }).join("");

      listEl.querySelectorAll("[data-toggle-pledge]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const receiptId = btn.dataset.togglePledge;
          const states = readJson(localStorage, KEYS.pledgeStates, {});
          const current = all.find((d) => d.receipt === receiptId)?.status || "Active";
          const next = current === "Active" ? "Paused" : "Active";
          states[receiptId] = next;
          writeJson(localStorage, KEYS.pledgeStates, states);
          renderList();
          showToast(`Monthly pledge ${receiptId} is now ${next.toLowerCase()} (demo).`);
        });
      });
    }

    searchInput.addEventListener("input", renderList);
    sortSelect.addEventListener("change", renderList);
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.donationFilter;
        filterButtons.forEach((item) => {
          const selected = item === btn;
          item.classList.toggle("is-selected", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        renderList();
      });
    });

    clearBtn?.addEventListener("click", () => {
      searchInput.value = "";
      sortSelect.value = "newest";
      activeFilter = "all";
      filterButtons.forEach((item) => {
        const selected = item.dataset.donationFilter === "all";
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderList();
      searchInput.focus();
    });

    initQuickDonationForm(renderList);
    renderSavedCauses();
    renderList();
  }

  function initQuickDonationForm(onDonationAdded) {
    const form = document.getElementById("quick-donation-form");
    if (!form) return;

    const campaignSelect = document.getElementById("quick-campaign");
    const amountInput = document.getElementById("quick-amount");
    const amountButtons = Array.from(form.querySelectorAll("[data-quick-amount]"));
    const noteInput = document.getElementById("quick-note");
    const noteCount = document.getElementById("quick-note-count");
    const impactCopy = document.getElementById("quick-impact-copy");
    const successBox = document.getElementById("quick-donation-success");
    const successSummary = document.getElementById("quick-success-summary");
    const successReceiptLink = document.getElementById("quick-receipt-link");
    const resetBtn = document.getElementById("quick-reset");

    let selectedAmount = 1000;

    if (campaigns.length && campaignSelect.options.length === 0) {
      campaigns.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${c.title} (${c.category})`;
        campaignSelect.appendChild(opt);
      });
    }

    function updateImpact() {
      if (amountInput.validity && amountInput.validity.badInput) {
        impactCopy.textContent = "Enter a valid numeric amount between Rs. 100 and Rs. 1,000,000.";
        return;
      }
      const typed = amountInput.value.trim();
      const amount = typed === "" ? selectedAmount : Number(typed);
      const campaign = findCampaign(campaignSelect.value);
      if (!Number.isFinite(amount) || amount <= 0) {
        impactCopy.textContent = "Enter a valid amount between Rs. 100 and Rs. 1,000,000.";
        return;
      }
      impactCopy.textContent = getImpactSnippet(campaign, amount);
    }

    function clearError(input, errorId) {
      document.getElementById(errorId).textContent = "";
      input.setAttribute("aria-invalid", "false");
    }

    amountButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedAmount = Number(btn.dataset.quickAmount);
        amountInput.value = "";
        clearError(amountInput, "quick-amount-error");
        amountButtons.forEach((item) => {
          const chosen = item === btn;
          item.classList.toggle("is-selected", chosen);
          item.setAttribute("aria-pressed", String(chosen));
        });
        updateImpact();
      });
    });

    amountInput.addEventListener("input", () => {
      amountButtons.forEach((item) => {
        item.classList.remove("is-selected");
        item.setAttribute("aria-pressed", "false");
      });
      clearError(amountInput, "quick-amount-error");
      updateImpact();
    });

    campaignSelect.addEventListener("change", () => {
      clearError(campaignSelect, "quick-campaign-error");
      updateImpact();
    });

    noteInput.addEventListener("input", () => {
      noteCount.textContent = `${noteInput.value.length}/120`;
      clearError(noteInput, "quick-note-error");
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const campaignId = campaignSelect.value;
      const hasBadNumber = Boolean(amountInput.validity && amountInput.validity.badInput);
      const amount = hasBadNumber ? NaN : (amountInput.value.trim() === "" ? selectedAmount : Number(amountInput.value));
      const frequency = form.querySelector('input[name="quickFrequency"]:checked')?.value || "One-time";
      const note = noteInput.value.trim();

      let valid = true;
      clearError(campaignSelect, "quick-campaign-error");
      clearError(amountInput, "quick-amount-error");
      clearError(noteInput, "quick-note-error");

      if (!campaignId || !campaigns.some((c) => c.id === campaignId)) {
        document.getElementById("quick-campaign-error").textContent = "Please choose a campaign.";
        campaignSelect.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (!Number.isFinite(amount) || amount < 100 || amount > 1000000) {
        document.getElementById("quick-amount-error").textContent = "Enter an amount between Rs. 100 and Rs. 1,000,000.";
        amountInput.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (note.length > 120) {
        document.getElementById("quick-note-error").textContent = "Note must be 120 characters or fewer.";
        noteInput.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (!valid) {
        form.querySelector('[aria-invalid="true"]')?.focus();
        showToast("Please check the highlighted form fields.");
        return;
      }

      const campaign = findCampaign(campaignId);
      const receipt = `CHR-DEMO-${Date.now().toString().slice(-7)}`;
      const entry = {
        receipt,
        campaignId,
        amount: Math.round(amount),
        frequency,
        status: frequency === "Monthly" ? "Active" : "Completed",
        createdAt: new Date().toISOString(),
        note
      };

      const customList = readJson(localStorage, KEYS.customDonations, []);
      customList.unshift(entry);
      writeJson(localStorage, KEYS.customDonations, customList.slice(0, 20));

      const sessionList = readJson(sessionStorage, KEYS.sessionDonations, []);
      sessionList.push(entry);
      writeJson(sessionStorage, KEYS.sessionDonations, sessionList.slice(-10));

      form.hidden = true;
      successBox.hidden = false;
      successSummary.textContent = `${formatMoney(entry.amount)} (${frequency}) added to your demo history for ${campaign.title}. Reference: ${receipt}. No real payment was made.`;
      successReceiptLink.href = `donation-receipts.html?receipt=${encodeURIComponent(receipt)}`;
      successBox.focus?.();

      if (typeof onDonationAdded === "function") onDonationAdded();
      showToast("Demo pledge recorded in My Donations.");
    });

    resetBtn?.addEventListener("click", () => {
      form.reset();
      selectedAmount = 1000;
      amountInput.value = "";
      noteCount.textContent = "0/120";
      amountButtons.forEach((item) => {
        const chosen = Number(item.dataset.quickAmount) === 1000;
        item.classList.toggle("is-selected", chosen);
        item.setAttribute("aria-pressed", String(chosen));
      });
      clearError(campaignSelect, "quick-campaign-error");
      clearError(amountInput, "quick-amount-error");
      clearError(noteInput, "quick-note-error");
      successBox.hidden = true;
      form.hidden = false;
      updateImpact();
    });

    updateImpact();
  }

  function renderSavedCauses() {
    const container = document.getElementById("my-saved-causes");
    if (!container) return;

    const favorites = readJson(localStorage, KEYS.favorites, []);
    const savedCampaigns = favorites
      .map((id) => campaigns.find((c) => c.id === id))
      .filter(Boolean);

    if (!savedCampaigns.length) {
      container.className = "";
      container.innerHTML = `
        <div class="saved-empty-banner">
          <p>You have not saved any campaigns yet. Save causes on <strong>Explore Campaigns</strong> to keep them handy here.</p>
          <a class="button button--outline button--small" href="explore-campaigns.html">Browse campaigns →</a>
        </div>
      `;
      return;
    }

    container.className = "saved-causes-grid";
    container.innerHTML = savedCampaigns.map((c) => {
      const percent = Math.min(100, Math.round((c.raised / c.target) * 100));
      return `
        <article class="campaign-card">
          <a class="campaign-card__visual campaign-art campaign-art--${escapeHtml(c.art)}" href="campaign-details.html?id=${encodeURIComponent(c.id)}">
            ${campaignArtwork(c.art)}
            <span class="campaign-card__category">${escapeHtml(c.category)}</span>
          </a>
          <div class="campaign-card__body">
            <h3><a href="campaign-details.html?id=${encodeURIComponent(c.id)}">${escapeHtml(c.title)}</a></h3>
            <div class="progress-meta"><span><strong>${escapeHtml(formatMoney(c.raised))}</strong> raised</span><span>${percent}%</span></div>
            <div class="progress-track"><span style="width:${percent}%"></span></div>
            <div class="campaign-card__bottom">
              <span>Goal: ${escapeHtml(formatMoney(c.target))}</span>
              <a class="text-link text-link--small" href="campaign-details.html?id=${encodeURIComponent(c.id)}#donate">Donate now →</a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (page === "my-donations") initMyDonations();
  });
})();
