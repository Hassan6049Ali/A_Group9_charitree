(function () {
  "use strict";

  const KEYS = {
    sessionDonations: "charitree_demo_donations",
    customDonations: "charitree_custom_donations_v1",
    pledgeStates: "charitree_pledge_states_v1"
  };

  const campaigns = window.CHARITREE_CAMPAIGNS || [];
  const currency = new Intl.NumberFormat("en-PK", { maximumFractionDigits: 0 });

  /* Shared starter donation records matching My Donations (Stage 1) */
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

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "Recent demo entry";
    return date.toLocaleString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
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

  function findCampaign(id) {
    return campaigns.find((item) => item.id === id) || campaigns[0] || {
      id: "education",
      title: "Education for Children",
      category: "Education",
      location: "Rural communities, Pakistan",
      impact: []
    };
  }

  function getImpactSnippet(campaign, amount) {
    const tiers = Array.isArray(campaign.impact) ? campaign.impact : [];
    const matched = [...tiers].reverse().find((tier) => Number(amount) >= tier.amount);
    if (matched) return `Your contribution ${matched.text}`;
    return `Your contribution helps support ${campaign.title.toLowerCase()}.`;
  }

  function getAllReceipts() {
    const pledgeStates = readJson(localStorage, KEYS.pledgeStates, {});
    const sessionList = readJson(sessionStorage, KEYS.sessionDonations, []);
    const customList = readJson(localStorage, KEYS.customDonations, []);

    const list = [];
    const seen = new Set();

    const addEntry = (raw) => {
      if (!raw || !raw.receipt || seen.has(raw.receipt)) return;
      seen.add(raw.receipt);
      const frequency = raw.frequency === "Monthly" ? "Monthly" : "One-time";
      const defaultStatus = frequency === "Monthly" ? "Active" : "Completed";
      const status = pledgeStates[raw.receipt] || raw.status || defaultStatus;
      list.push({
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

    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  }

  function buildReceiptText(item) {
    const campaign = findCampaign(item.campaignId);
    return [
      "==========================================",
      "         CHARITREE - DEMO RECEIPT         ",
      "          Growing hope together           ",
      "==========================================",
      `Receipt ID    : ${item.receipt}`,
      `Issue Date    : ${formatDateTime(item.createdAt)}`,
      `Campaign      : ${campaign.title}`,
      `Category      : ${campaign.category}`,
      `Location      : ${campaign.location || "Pakistan"}`,
      `Amount        : ${formatMoney(item.amount)} (PKR)`,
      `Frequency     : ${item.frequency}`,
      `Status        : ${item.status}`,
      `Impact Note   : ${getImpactSnippet(campaign, item.amount)}`,
      item.note ? `Donor Note    : ${item.note}` : null,
      "------------------------------------------",
      "PROTOTYPE NOTICE:",
      "This is an academic prototype receipt.",
      "No payment was collected and no money was",
      "transferred. Not valid for tax purposes.",
      "=========================================="
    ].filter(Boolean).join("\n");
  }

  function downloadReceiptFile(item) {
    const content = buildReceiptText(item);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = item.receipt.replace(/[^a-zA-Z0-9_-]/g, "");
    link.href = url;
    link.download = `charitree-receipt-${safeName || "demo"}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Downloaded ${item.receipt} receipt.`);
  }

  function initDonationReceipts() {
    const listEl = document.getElementById("receipts-list");
    if (!listEl) return;

    const searchInput = document.getElementById("receipt-search");
    const sortSelect = document.getElementById("receipt-sort");
    const filterButtons = Array.from(document.querySelectorAll("[data-receipt-filter]"));
    const countEl = document.getElementById("receipts-results-count");
    const emptyEl = document.getElementById("receipts-empty");
    const clearBtn = document.getElementById("clear-receipt-filters");

    const previewCard = document.getElementById("receipt-preview-card");
    const previewEmpty = document.getElementById("receipt-preview-empty");
    const alertBanner = document.getElementById("receipt-deep-link-alert");
    const alertMessage = document.getElementById("receipt-alert-message");
    const alertDismiss = document.getElementById("receipt-alert-dismiss");

    const emailForm = document.getElementById("receipt-email-form");
    const emailInput = document.getElementById("receipt-email-input");
    const emailError = document.getElementById("receipt-email-error");
    const emailStatus = document.getElementById("receipt-email-status");

    let activeFilter = "all";
    const allReceipts = getAllReceipts();
    const requestedReceipt = new URLSearchParams(window.location.search).get("receipt")?.trim() || "";
    let selectedReceiptId = "";

    if (requestedReceipt) {
      const matched = allReceipts.find((r) => r.receipt.toLowerCase() === requestedReceipt.toLowerCase());
      if (matched) {
        selectedReceiptId = matched.receipt;
      } else {
        selectedReceiptId = allReceipts[0]?.receipt || "";
        if (alertBanner && alertMessage) {
          alertMessage.textContent = `Receipt "${requestedReceipt}" was not found in your demo history. Showing the latest available receipt instead.`;
          alertBanner.hidden = false;
        }
      }
    } else {
      selectedReceiptId = allReceipts[0]?.receipt || "";
    }

    alertDismiss?.addEventListener("click", () => {
      alertBanner.hidden = true;
    });

    function updateKPIs() {
      const totalAmount = allReceipts.reduce((sum, item) => sum + item.amount, 0);
      const latestDate = allReceipts[0] ? formatDate(allReceipts[0].createdAt) : "None";

      document.getElementById("kpi-receipt-total").textContent = formatMoney(totalAmount);
      document.getElementById("kpi-receipt-count").textContent = String(allReceipts.length);
      document.getElementById("kpi-receipt-latest").textContent = latestDate;
      document.getElementById("kpi-receipt-selected").textContent = selectedReceiptId || "None";
    }

    function updateUrlParam(receiptId) {
      if (!receiptId || !window.history?.replaceState) return;
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("receipt", receiptId);
        window.history.replaceState(null, "", url.toString());
      } catch (error) {
        // Ignore history restrictions under file:// origins.
      }
    }

    function renderPreview() {
      const active = allReceipts.find((item) => item.receipt === selectedReceiptId);
      if (!active) {
        previewCard.hidden = true;
        previewEmpty.hidden = false;
        return;
      }

      previewCard.hidden = false;
      previewEmpty.hidden = true;

      const campaign = findCampaign(active.campaignId);
      document.getElementById("preview-amount").textContent = formatMoney(active.amount);
      document.getElementById("preview-status").textContent = active.status;
      document.getElementById("preview-receipt-id").textContent = active.receipt;
      document.getElementById("preview-date").textContent = formatDateTime(active.createdAt);
      document.getElementById("preview-campaign").textContent = campaign.title;
      document.getElementById("preview-category").textContent = `${campaign.category} · ${campaign.location || "Pakistan"}`;
      document.getElementById("preview-frequency").textContent = active.frequency;
      document.getElementById("preview-impact").textContent = getImpactSnippet(campaign, active.amount);

      const noteWrap = document.getElementById("preview-note-wrap");
      const noteEl = document.getElementById("preview-note");
      if (active.note) {
        noteWrap.hidden = false;
        noteEl.textContent = active.note;
      } else {
        noteWrap.hidden = true;
        noteEl.textContent = "";
      }

      document.getElementById("kpi-receipt-selected").textContent = active.receipt;
      emailStatus.hidden = true;
      emailStatus.textContent = "";
    }

    function selectReceipt(receiptId, updateQuery) {
      selectedReceiptId = receiptId;
      if (updateQuery) updateUrlParam(receiptId);
      renderList();
      renderPreview();
    }

    function renderList() {
      const term = (searchInput.value || "").trim().toLowerCase();
      let filtered = allReceipts.filter((item) => {
        const campaign = findCampaign(item.campaignId);
        const filterMatch =
          activeFilter === "all" ||
          activeFilter === campaign.category ||
          activeFilter === item.frequency;

        const searchable = `${item.receipt} ${campaign.title} ${campaign.category} ${item.frequency} ${item.status} ${item.note}`.toLowerCase();
        return filterMatch && searchable.includes(term);
      });

      const sortBy = sortSelect.value;
      if (sortBy === "newest") {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortBy === "oldest") {
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      } else if (sortBy === "amount-high") {
        filtered.sort((a, b) => b.amount - a.amount);
      } else if (sortBy === "amount-low") {
        filtered.sort((a, b) => a.amount - b.amount);
      } else if (sortBy === "receipt") {
        filtered.sort((a, b) => a.receipt.localeCompare(b.receipt));
      }

      countEl.textContent = `Showing ${filtered.length} of ${allReceipts.length} demo receipts`;
      listEl.hidden = filtered.length === 0;
      emptyEl.hidden = filtered.length !== 0;

      listEl.innerHTML = filtered.map((item) => {
        const campaign = findCampaign(item.campaignId);
        const isSelected = item.receipt === selectedReceiptId;
        const statusClass =
          item.status === "Active"
            ? "status-pill--active"
            : item.status === "Paused"
              ? "status-pill--paused"
              : "status-pill--completed";

        return `
          <article class="receipt-row ${isSelected ? "is-selected" : ""}" ${isSelected ? 'aria-current="true"' : ""}>
            <div>
              <div class="receipt-row__badges">
                <span class="receipt-code">${escapeHtml(item.receipt)}</span>
                <span class="status-pill ${statusClass}">${escapeHtml(item.status)}</span>
                <span class="status-pill status-pill--freq">${escapeHtml(item.frequency)}</span>
              </div>
              <h3 class="receipt-row__title">
                <a href="campaign-details.html?id=${encodeURIComponent(campaign.id)}">${escapeHtml(campaign.title)}</a>
              </h3>
              <div class="receipt-row__meta">
                <span>Date: ${escapeHtml(formatDate(item.createdAt))}</span>
                <span>Category: ${escapeHtml(campaign.category)}</span>
              </div>
            </div>
            <div class="receipt-row__side">
              <span class="receipt-row__amount">${escapeHtml(formatMoney(item.amount))}</span>
              <div class="receipt-row__actions">
                <button class="btn-chip ${isSelected ? "btn-chip--active" : ""}" type="button" data-preview-receipt="${escapeHtml(item.receipt)}" aria-pressed="${isSelected}">
                  ${isSelected ? "Previewing" : "Preview"}
                </button>
                <button class="btn-chip" type="button" data-download-receipt="${escapeHtml(item.receipt)}">Download</button>
              </div>
            </div>
          </article>
        `;
      }).join("");

      listEl.querySelectorAll("[data-preview-receipt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectReceipt(btn.dataset.previewReceipt, true);
          if (window.innerWidth <= 980) {
            previewCard.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      });

      listEl.querySelectorAll("[data-download-receipt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = allReceipts.find((r) => r.receipt === btn.dataset.downloadReceipt);
          if (item) downloadReceiptFile(item);
        });
      });
    }

    searchInput.addEventListener("input", renderList);
    sortSelect.addEventListener("change", renderList);
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.receiptFilter;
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
        const selected = item.dataset.receiptFilter === "all";
        item.classList.toggle("is-selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderList();
      searchInput.focus();
    });

    document.getElementById("print-receipt-btn")?.addEventListener("click", () => {
      window.print();
    });

    document.getElementById("download-receipt-btn")?.addEventListener("click", () => {
      const active = allReceipts.find((r) => r.receipt === selectedReceiptId);
      if (active) downloadReceiptFile(active);
    });

    document.getElementById("copy-receipt-btn")?.addEventListener("click", async () => {
      if (!selectedReceiptId) return;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(selectedReceiptId);
        }
        showToast(`Copied receipt ID ${selectedReceiptId}.`);
      } catch (error) {
        showToast(`Receipt ID: ${selectedReceiptId}`);
      }
    });

    emailForm?.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      emailError.textContent = "";
      emailInput.setAttribute("aria-invalid", "false");
      emailStatus.hidden = true;

      if (!emailPattern.test(email)) {
        emailError.textContent = "Enter a valid email address, such as name@example.com.";
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.focus();
        showToast("Please enter a valid email address.");
        return;
      }

      emailStatus.textContent = `Demo receipt ${selectedReceiptId} prepared for ${email}. No email was actually sent in this prototype.`;
      emailStatus.hidden = false;
      showToast("Demo receipt copy prepared.");
    });

    updateKPIs();
    renderList();
    renderPreview();
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (document.body.dataset.page === "donation-receipts") {
      initDonationReceipts();
    }
  });
})();
