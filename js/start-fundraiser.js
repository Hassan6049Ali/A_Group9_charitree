/**
 * Page 2: Start a Fundraiser (3-Step Wizard)
 * Supports Basics -> Goal -> Review -> Publish, character counter,
 * validation states, daily target calculation, and localStorage draft persistence.
 */
(function () {
  "use strict";

  const DRAFT_STORAGE_KEY = "charitree_fundraiser_draft";
  const PUBLISHED_STORAGE_KEY = "charitree_published_fundraisers";
  const DEFAULT_COVER = "../assets/images/default-cover.svg";
  const MIN_GOAL = 5000;
  const MAX_STORY_LEN = 500;

  const form = document.getElementById("fundraiser-form");
  const stepperButtons = Array.from(document.querySelectorAll("#wizard-stepper .step-item"));
  const panes = {
    1: document.getElementById("step-pane-1"),
    2: document.getElementById("step-pane-2"),
    3: document.getElementById("step-pane-3"),
  };
  const successPane = document.getElementById("publish-success-pane");

  // Step 1 fields
  const titleInput = document.getElementById("fundraiser-title");
  const categorySelect = document.getElementById("fundraiser-category");
  const storyInput = document.getElementById("fundraiser-story");
  const storyCounter = document.getElementById("story-counter");
  const coverInput = document.getElementById("fundraiser-cover");
  const uploadLabelText = document.getElementById("upload-label-text");
  const previewWrap = document.getElementById("upload-preview-wrap");
  const previewImg = document.getElementById("upload-preview-img");
  const previewName = document.getElementById("upload-preview-name");
  const removeCoverBtn = document.getElementById("remove-cover-btn");

  const titleError = document.getElementById("title-error");
  const categoryError = document.getElementById("category-error");
  const storyError = document.getElementById("story-error");
  const coverError = document.getElementById("cover-error");
  const step1NextBtn = document.getElementById("step1-next-btn");

  // Step 2 fields
  const goalInput = document.getElementById("fundraiser-goal");
  const dateInput = document.getElementById("fundraiser-end-date");
  const goalError = document.getElementById("goal-error");
  const dateError = document.getElementById("date-error");
  const step2BackBtn = document.getElementById("step2-back-btn");
  const step2NextBtn = document.getElementById("step2-next-btn");

  // Step 3 fields
  const reviewCoverImg = document.getElementById("review-cover-img");
  const reviewTitle = document.getElementById("review-title");
  const reviewCategory = document.getElementById("review-category");
  const reviewStory = document.getElementById("review-story");
  const reviewGoal = document.getElementById("review-goal");
  const reviewEndDate = document.getElementById("review-end-date");
  const reviewDailyTarget = document.getElementById("review-daily-target");
  const step3BackBtn = document.getElementById("step3-back-btn");

  // Success & Draft status UI
  const publishedIdText = document.getElementById("published-id-text");
  const viewFundraiserLink = document.getElementById("view-fundraiser-link");
  const draftButtons = Array.from(document.querySelectorAll(".save-draft-trigger"));
  const draftStatusText = document.getElementById("draft-status-text");
  const draftStatusSub = document.getElementById("draft-status-sub");
  const clearDraftBtn = document.getElementById("clear-draft-btn");

  const wizardState = {
    currentStep: 1,
    highestValidStep: 1,
    coverImage: DEFAULT_COVER,
    coverFileName: "",
    touched: {
      title: false,
      category: false,
      story: false,
      goal: false,
      endDate: false,
    },
  };

  function getTodayLocalISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function getMinFutureDateISO() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const y = tomorrow.getFullYear();
    const m = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const d = String(tomorrow.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatRs(amount) {
    return "Rs " + Number(amount || 0).toLocaleString("en-US");
  }

  function validateStep1(showErrorsForUntouched) {
    const titleOk = titleInput.value.trim().length >= 3;
    const categoryOk = categorySelect.value.trim() !== "";
    const storyLen = storyInput.value.trim().length;
    const storyOk = storyLen > 0 && storyInput.value.length <= MAX_STORY_LEN;

    titleError.classList.toggle("is-visible", !titleOk && (showErrorsForUntouched || wizardState.touched.title));
    categoryError.classList.toggle("is-visible", !categoryOk && (showErrorsForUntouched || wizardState.touched.category));
    storyError.classList.toggle("is-visible", !storyOk && (showErrorsForUntouched || wizardState.touched.story));

    const allValid = titleOk && categoryOk && storyOk;
    step1NextBtn.disabled = !allValid;
    return allValid;
  }

  function calculateDaysRemaining(dateStr) {
    if (!dateStr) return 0;
    const todayParts = getTodayLocalISO().split("-").map(Number);
    const endParts = dateStr.split("-").map(Number);
    if (todayParts.length !== 3 || endParts.length !== 3) return 0;
    const todayUtc = Date.UTC(todayParts[0], todayParts[1] - 1, todayParts[2]);
    const endUtc = Date.UTC(endParts[0], endParts[1] - 1, endParts[2]);
    return Math.round((endUtc - todayUtc) / 86400000);
  }

  function validateStep2(showErrorsForUntouched) {
    const rawGoal = goalInput.value.trim();
    const goalNum = Number(rawGoal);
    const goalOk = rawGoal !== "" && Number.isFinite(goalNum) && goalNum >= MIN_GOAL;

    const dateStr = dateInput.value.trim();
    const daysLeft = calculateDaysRemaining(dateStr);
    const dateOk = dateStr !== "" && daysLeft >= 1;

    goalError.classList.toggle("is-visible", !goalOk && (showErrorsForUntouched || wizardState.touched.goal));
    dateError.classList.toggle("is-visible", !dateOk && (showErrorsForUntouched || wizardState.touched.endDate));

    const allValid = goalOk && dateOk;
    step2NextBtn.disabled = !allValid;
    return allValid;
  }

  function updateStoryCounter() {
    const len = storyInput.value.length;
    storyCounter.textContent = `${len} / ${MAX_STORY_LEN}`;
    storyCounter.classList.toggle("is-limit", len >= MAX_STORY_LEN);
  }

  function updateCoverPreview() {
    const hasCustom = wizardState.coverImage && wizardState.coverImage !== DEFAULT_COVER;
    previewImg.src = wizardState.coverImage || DEFAULT_COVER;
    previewName.textContent = hasCustom
      ? wizardState.coverFileName || "Custom cover image attached"
      : "Using default Charitree cover image";
    uploadLabelText.textContent = hasCustom
      ? `Selected: ${wizardState.coverFileName || "cover image"}`
      : "Upload image (JPG or PNG)";
    previewWrap.classList.toggle("is-visible", hasCustom);
  }

  function renderReviewSummary() {
    const title = titleInput.value.trim();
    const category = categorySelect.value.trim();
    const story = storyInput.value.trim();
    const goalNum = Number(goalInput.value);
    const dateStr = dateInput.value;
    const daysLeft = Math.max(1, calculateDaysRemaining(dateStr));
    const dailyTarget = Math.ceil(goalNum / daysLeft);

    reviewCoverImg.src = wizardState.coverImage || DEFAULT_COVER;
    reviewTitle.textContent = title;
    reviewCategory.textContent = category;
    reviewStory.textContent = story;
    reviewGoal.textContent = formatRs(goalNum);
    reviewEndDate.textContent = `${dateStr} (${daysLeft} day${daysLeft === 1 ? "" : "s"} left)`;
    reviewDailyTarget.textContent = `${daysLeft} day${daysLeft === 1 ? "" : "s"}: ${formatRs(dailyTarget)} / day`;
  }

  function goToStep(stepNum) {
    wizardState.currentStep = stepNum;
    if (stepNum > wizardState.highestValidStep) {
      wizardState.highestValidStep = stepNum;
    }

    Object.entries(panes).forEach(([key, pane]) => {
      pane.classList.toggle("is-active", Number(key) === stepNum);
    });

    stepperButtons.forEach((btn) => {
      const target = Number(btn.getAttribute("data-step-target"));
      const circle = btn.querySelector(".step-circle");
      const isActive = target === stepNum;
      const isCompleted = target < stepNum;
      btn.classList.toggle("is-active", isActive);
      btn.classList.toggle("is-completed", isCompleted);
      btn.classList.toggle("is-clickable", target < stepNum);
      if (circle) {
        circle.textContent = isCompleted ? "✓" : String(target);
      }
    });

    if (stepNum === 3) {
      renderReviewSummary();
    }
  }

  function showToast(message) {
    if (window.CharitreeUI && typeof window.CharitreeUI.showToast === "function") {
      window.CharitreeUI.showToast(message);
    }
  }

  function updateDraftStatusUI(savedAtIso, restored) {
    if (!savedAtIso) {
      draftStatusText.textContent = "No draft saved yet.";
      draftStatusSub.textContent = "Your progress is saved locally and kept after page reload.";
      clearDraftBtn.hidden = true;
      return;
    }
    const timeStr = new Date(savedAtIso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    draftStatusText.textContent = restored ? `Draft restored (saved at ${timeStr})` : `Draft saved at ${timeStr}`;
    draftStatusSub.textContent = "Kept after page reload in your browser.";
    clearDraftBtn.hidden = false;
  }

  function saveDraft(showPopup) {
    const payload = {
      title: titleInput.value,
      category: categorySelect.value,
      story: storyInput.value,
      goal: goalInput.value,
      endDate: dateInput.value,
      coverImage: wizardState.coverImage,
      coverFileName: wizardState.coverFileName,
      currentStep: wizardState.currentStep,
      savedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
      updateDraftStatusUI(payload.savedAt, false);
      if (showPopup) {
        showToast("Draft saved");
      }
    } catch (err) {
      // If a large uploaded image exceeds quota, save draft with default cover fallback
      payload.coverImage = DEFAULT_COVER;
      payload.coverFileName = "";
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
        updateDraftStatusUI(payload.savedAt, false);
        if (showPopup) {
          showToast("Draft saved (cover image reset to default due to size)");
        }
      } catch (innerErr) {
        console.warn("Unable to save draft:", innerErr);
      }
    }
  }

  function restoreDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) {
        updateDraftStatusUI(null, false);
        return;
      }
      const draft = JSON.parse(raw);
      if (!draft || typeof draft !== "object") return;

      if (typeof draft.title === "string") titleInput.value = draft.title;
      if (typeof draft.category === "string") categorySelect.value = draft.category;
      if (typeof draft.story === "string") storyInput.value = draft.story.slice(0, MAX_STORY_LEN);
      if (typeof draft.goal === "string" || typeof draft.goal === "number") goalInput.value = String(draft.goal);
      if (typeof draft.endDate === "string") dateInput.value = draft.endDate;

      wizardState.coverImage = draft.coverImage || DEFAULT_COVER;
      wizardState.coverFileName = draft.coverFileName || "";

      updateStoryCounter();
      updateCoverPreview();

      const step1Valid = validateStep1(false);
      const step2Valid = validateStep2(false);

      let restoredStep = Number(draft.currentStep) || 1;
      if (restoredStep === 3 && (!step1Valid || !step2Valid)) restoredStep = step1Valid ? 2 : 1;
      if (restoredStep === 2 && !step1Valid) restoredStep = 1;

      goToStep(restoredStep);
      updateDraftStatusUI(draft.savedAt || new Date().toISOString(), true);
    } catch (err) {
      console.warn("Unable to restore draft:", err);
    }
  }

  function generateFundraiserId(existingCount) {
    const seq = 14 + existingCount;
    return `FR-2026-${String(seq).padStart(3, "0")}`;
  }

  function publishFundraiser() {
    if (!validateStep1(true)) {
      goToStep(1);
      return;
    }
    if (!validateStep2(true)) {
      goToStep(2);
      return;
    }

    let publishedList = [];
    try {
      const raw = localStorage.getItem(PUBLISHED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) publishedList = parsed;
      }
    } catch (err) {
      publishedList = [];
    }

    const newId = generateFundraiserId(publishedList.length);
    const chosenCategory = categorySelect.value.trim();
    const filterCategories = ["Charity Walk", "Gala Dinner", "Bake Sale", "Online"];

    const newFundraiser = {
      id: newId,
      title: titleInput.value.trim(),
      category: chosenCategory,
      eventFilterCategory: filterCategories.includes(chosenCategory) ? chosenCategory : "Online",
      story: storyInput.value.trim(),
      goal: Number(goalInput.value),
      raised: 0,
      donors: 0,
      endDate: dateInput.value,
      organiser: "You (Community Organizer)",
      coverImage: wizardState.coverImage || DEFAULT_COVER,
      createdAt: new Date().toISOString(),
    };

    publishedList.push(newFundraiser);
    try {
      localStorage.setItem(PUBLISHED_STORAGE_KEY, JSON.stringify(publishedList));
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch (err) {
      console.warn("Storage write error on publish:", err);
    }

    form.hidden = true;
    document.getElementById("wizard-stepper").hidden = true;
    successPane.hidden = false;
    publishedIdText.textContent = `ID: ${newId}`;
    viewFundraiserLink.href = `fundraiser-details.html?id=${encodeURIComponent(newId)}`;
    updateDraftStatusUI(null, false);
    showToast(`Published ${newId}!`);
  }

  // Event Listeners
  dateInput.min = getMinFutureDateISO();

  titleInput.addEventListener("input", () => {
    wizardState.touched.title = true;
    validateStep1(false);
    saveDraft(false);
  });

  categorySelect.addEventListener("change", () => {
    wizardState.touched.category = true;
    validateStep1(false);
    saveDraft(false);
  });

  storyInput.addEventListener("input", () => {
    wizardState.touched.story = true;
    updateStoryCounter();
    validateStep1(false);
    saveDraft(false);
  });

  coverInput.addEventListener("change", () => {
    coverError.classList.remove("is-visible");
    const file = coverInput.files && coverInput.files[0];
    if (!file) return;

    const validTypes = ["image/jpeg", "image/png"];
    if (!validTypes.includes(file.type)) {
      coverError.classList.add("is-visible");
      coverInput.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      wizardState.coverImage = typeof reader.result === "string" ? reader.result : DEFAULT_COVER;
      wizardState.coverFileName = file.name;
      updateCoverPreview();
      saveDraft(false);
    };
    reader.readAsDataURL(file);
  });

  removeCoverBtn.addEventListener("click", () => {
    coverInput.value = "";
    wizardState.coverImage = DEFAULT_COVER;
    wizardState.coverFileName = "";
    updateCoverPreview();
    saveDraft(false);
  });

  step1NextBtn.addEventListener("click", () => {
    if (!validateStep1(true)) return;
    goToStep(2);
    saveDraft(true);
  });

  goalInput.addEventListener("input", () => {
    wizardState.touched.goal = true;
    validateStep2(false);
    saveDraft(false);
  });

  dateInput.addEventListener("change", () => {
    wizardState.touched.endDate = true;
    validateStep2(false);
    saveDraft(false);
  });

  step2BackBtn.addEventListener("click", () => {
    goToStep(1);
    saveDraft(false);
  });

  step2NextBtn.addEventListener("click", () => {
    if (!validateStep2(true)) return;
    goToStep(3);
    saveDraft(true);
  });

  step3BackBtn.addEventListener("click", () => {
    goToStep(2);
    saveDraft(false);
  });

  stepperButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = Number(btn.getAttribute("data-step-target"));
      if (target < wizardState.currentStep) {
        goToStep(target);
        saveDraft(false);
      }
    });
  });

  draftButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      saveDraft(true);
    });
  });

  clearDraftBtn.addEventListener("click", () => {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    form.reset();
    wizardState.coverImage = DEFAULT_COVER;
    wizardState.coverFileName = "";
    wizardState.touched = { title: false, category: false, story: false, goal: false, endDate: false };
    updateStoryCounter();
    updateCoverPreview();
    titleError.classList.remove("is-visible");
    categoryError.classList.remove("is-visible");
    storyError.classList.remove("is-visible");
    goalError.classList.remove("is-visible");
    dateError.classList.remove("is-visible");
    validateStep1(false);
    validateStep2(false);
    goToStep(1);
    updateDraftStatusUI(null, false);
    showToast("Saved draft cleared");
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    publishFundraiser();
  });

  // Initial setup
  updateStoryCounter();
  updateCoverPreview();
  validateStep1(false);
  validateStep2(false);
  restoreDraft();
})();
