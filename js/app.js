(() => {
  const todayKey = Store.todayKey();

  const els = {
    todayLabel: document.getElementById("todayLabel"),
    kcalTotal: document.getElementById("kcalTotal"),
    kcalGoalLabel: document.getElementById("kcalGoalLabel"),
    kcalBar: document.getElementById("kcalBar"),
    proteinTotal: document.getElementById("proteinTotal"),
    proteinGoalLabel: document.getElementById("proteinGoalLabel"),
    proteinBar: document.getElementById("proteinBar"),
    logList: document.getElementById("logList"),
    emptyState: document.getElementById("emptyState"),

    addBtn: document.getElementById("addBtn"),
    addDialog: document.getElementById("addDialog"),
    closeAddBtn: document.getElementById("closeAddBtn"),

    tabTextBtn: document.getElementById("tabTextBtn"),
    tabPhotoBtn: document.getElementById("tabPhotoBtn"),
    tabText: document.getElementById("tabText"),
    tabPhoto: document.getElementById("tabPhoto"),

    searchInput: document.getElementById("searchInput"),
    searchResults: document.getElementById("searchResults"),
    recentWrap: document.getElementById("recentWrap"),
    recentList: document.getElementById("recentList"),

    photoInput: document.getElementById("photoInput"),
    photoPreview: document.getElementById("photoPreview"),
    photoPickerLabel: document.getElementById("photoPickerLabel"),
    recognizeBtn: document.getElementById("recognizeBtn"),
    photoStatus: document.getElementById("photoStatus"),
    noKeyHint: document.getElementById("noKeyHint"),
    openSettingsFromPhoto: document.getElementById("openSettingsFromPhoto"),

    quantityStep: document.getElementById("quantityStep"),
    chosenFoodName: document.getElementById("chosenFoodName"),
    chosenFoodSource: document.getElementById("chosenFoodSource"),
    unitGramBtn: document.getElementById("unitGramBtn"),
    unitStukBtn: document.getElementById("unitStukBtn"),
    gramFields: document.getElementById("gramFields"),
    stukFields: document.getElementById("stukFields"),
    gramInput: document.getElementById("gramInput"),
    stukCountInput: document.getElementById("stukCountInput"),
    stukGramInput: document.getElementById("stukGramInput"),
    previewKcal: document.getElementById("previewKcal"),
    previewProtein: document.getElementById("previewProtein"),
    addEntryBtn: document.getElementById("addEntryBtn"),

    settingsBtn: document.getElementById("settingsBtn"),
    settingsDialog: document.getElementById("settingsDialog"),
    closeSettingsBtn: document.getElementById("closeSettingsBtn"),
    apiKeyInput: document.getElementById("apiKeyInput"),
    kcalGoalInput: document.getElementById("kcalGoalInput"),
    proteinGoalInput: document.getElementById("proteinGoalInput"),
    saveSettingsBtn: document.getElementById("saveSettingsBtn"),
    clearDataBtn: document.getElementById("clearDataBtn")
  };

  let selectedFood = null; // { name, kcal100, protein100, gramPerStuk, source }
  let selectedPhotoFile = null;
  let unit = "gram";

  // ---------- Rendering ----------

  function formatDate(d) {
    return d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" });
  }

  function round1(n) {
    return Math.round(n * 10) / 10;
  }

  function renderSummary() {
    const settings = Store.getSettings();
    const totals = Store.getTotals(todayKey);
    els.kcalTotal.textContent = Math.round(totals.kcal);
    els.proteinTotal.textContent = round1(totals.protein);

    if (settings.kcalGoal) {
      els.kcalGoalLabel.textContent = ` / ${settings.kcalGoal} kcal`;
      els.kcalBar.style.width = `${Math.min(100, (totals.kcal / settings.kcalGoal) * 100)}%`;
    } else {
      els.kcalGoalLabel.textContent = " kcal";
      els.kcalBar.style.width = "0%";
    }

    if (settings.proteinGoal) {
      els.proteinGoalLabel.textContent = ` / ${settings.proteinGoal} g`;
      els.proteinBar.style.width = `${Math.min(100, (totals.protein / settings.proteinGoal) * 100)}%`;
    } else {
      els.proteinGoalLabel.textContent = "";
      els.proteinBar.style.width = "0%";
    }
  }

  function renderLog() {
    const entries = [...Store.getLog(todayKey)].reverse();
    els.logList.innerHTML = "";
    els.emptyState.classList.toggle("hidden", entries.length > 0);
    for (const entry of entries) {
      const li = document.createElement("li");
      li.className = "log-item";
      const time = new Date(entry.time).toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" });
      li.innerHTML = `
        <div class="log-main">
          <span class="log-name">${escapeHtml(entry.name)}</span>
          <span class="log-detail">${entry.grams} g · ${time}</span>
        </div>
        <div class="log-macros">
          <span>${Math.round(entry.kcal)} kcal</span>
          <span>${round1(entry.protein)} g eiwit</span>
        </div>
        <button class="icon-btn small" aria-label="Verwijderen" data-id="${entry.id}">🗑</button>
      `;
      li.querySelector("button").addEventListener("click", () => {
        Store.removeEntry(todayKey, entry.id);
        renderLog();
        renderSummary();
      });
      els.logList.appendChild(li);
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ---------- Add-food dialog ----------

  function openAddDialog() {
    resetAddDialog();
    els.addDialog.showModal();
    els.searchInput.focus();
  }

  function resetAddDialog() {
    selectedFood = null;
    selectedPhotoFile = null;
    els.searchInput.value = "";
    els.searchResults.innerHTML = "";
    els.photoPreview.classList.add("hidden");
    els.photoPreview.src = "";
    els.photoPickerLabel.textContent = "📷 Maak of kies een foto";
    els.recognizeBtn.classList.add("hidden");
    els.photoStatus.textContent = "";
    els.photoInput.value = "";
    els.quantityStep.classList.add("hidden");
    switchTab("text");
    renderRecent();
    updateNoKeyHint();
  }

  function switchTab(tab) {
    const isText = tab === "text";
    els.tabText.classList.toggle("hidden", !isText);
    els.tabPhoto.classList.toggle("hidden", isText);
    els.tabTextBtn.classList.toggle("active", isText);
    els.tabPhotoBtn.classList.toggle("active", !isText);
    els.tabTextBtn.setAttribute("aria-selected", String(isText));
    els.tabPhotoBtn.setAttribute("aria-selected", String(!isText));
  }

  function renderRecent() {
    const recent = Store.getRecent();
    els.recentWrap.classList.toggle("hidden", recent.length === 0);
    els.recentList.innerHTML = "";
    for (const item of recent) {
      els.recentList.appendChild(buildResultItem(item));
    }
  }

  function buildResultItem(item) {
    const li = document.createElement("li");
    li.className = "result-item";
    li.innerHTML = `
      <span class="result-name">${escapeHtml(item.name)}</span>
      <span class="result-macros">${Math.round(item.kcal100)} kcal · ${round1(item.protein100)} g eiwit /100g</span>
    `;
    li.addEventListener("click", () => selectFood(item));
    return li;
  }

  let searchTimer = null;
  els.searchInput.addEventListener("input", () => {
    clearTimeout(searchTimer);
    const q = els.searchInput.value.trim();
    if (q.length < 2) {
      els.searchResults.innerHTML = "";
      return;
    }
    searchTimer = setTimeout(async () => {
      const results = await Nutrition.searchFood(q);
      els.searchResults.innerHTML = "";
      if (results.length === 0) {
        const li = document.createElement("li");
        li.className = "result-item empty";
        li.textContent = "Geen resultaten. Probeer een andere zoekterm.";
        els.searchResults.appendChild(li);
        return;
      }
      for (const item of results) {
        els.searchResults.appendChild(buildResultItem(item));
      }
    }, 300);
  });

  function selectFood(item) {
    selectedFood = item;
    els.chosenFoodName.textContent = item.name;
    els.chosenFoodSource.textContent = item.source ? `Bron: ${item.source}` : "";
    els.quantityStep.classList.remove("hidden");

    if (item.gramPerStuk) {
      setUnit("stuk");
      els.stukCountInput.value = "1";
      els.stukGramInput.value = item.gramPerStuk;
    } else {
      setUnit("gram");
      els.gramInput.value = "100";
    }
    updatePreview();
    els.quantityStep.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function setUnit(newUnit) {
    unit = newUnit;
    const isGram = unit === "gram";
    els.gramFields.classList.toggle("hidden", !isGram);
    els.stukFields.classList.toggle("hidden", isGram);
    els.unitGramBtn.classList.toggle("active", isGram);
    els.unitStukBtn.classList.toggle("active", !isGram);
  }

  els.unitGramBtn.addEventListener("click", () => {
    setUnit("gram");
    updatePreview();
  });
  els.unitStukBtn.addEventListener("click", () => {
    setUnit("stuk");
    updatePreview();
  });

  function currentGrams() {
    if (unit === "gram") {
      return Number(els.gramInput.value) || 0;
    }
    const count = Number(els.stukCountInput.value) || 0;
    const perStuk = Number(els.stukGramInput.value) || 0;
    return count * perStuk;
  }

  function updatePreview() {
    if (!selectedFood) return;
    const grams = currentGrams();
    const kcal = (selectedFood.kcal100 * grams) / 100;
    const protein = (selectedFood.protein100 * grams) / 100;
    els.previewKcal.textContent = Math.round(kcal);
    els.previewProtein.textContent = round1(protein);
  }

  [els.gramInput, els.stukCountInput, els.stukGramInput].forEach((input) => {
    input.addEventListener("input", updatePreview);
  });

  els.addEntryBtn.addEventListener("click", () => {
    if (!selectedFood) return;
    const grams = currentGrams();
    if (grams <= 0) {
      els.gramInput.focus();
      return;
    }
    const entry = {
      name: selectedFood.name,
      grams: Math.round(grams),
      kcal: (selectedFood.kcal100 * grams) / 100,
      protein: (selectedFood.protein100 * grams) / 100,
      kcal100: selectedFood.kcal100,
      protein100: selectedFood.protein100,
      gramPerStuk: selectedFood.gramPerStuk || null
    };
    Store.addEntry(todayKey, entry);
    renderLog();
    renderSummary();
    els.addDialog.close();
  });

  // ---------- Tabs ----------

  els.tabTextBtn.addEventListener("click", () => switchTab("text"));
  els.tabPhotoBtn.addEventListener("click", () => switchTab("photo"));

  // ---------- Photo flow ----------

  function updateNoKeyHint() {
    const settings = Store.getSettings();
    const hasKey = !!settings.apiKey;
    els.noKeyHint.classList.toggle("hidden", hasKey);
    els.recognizeBtn.classList.toggle("hidden", !hasKey || !selectedPhotoFile);
  }

  els.photoInput.addEventListener("change", () => {
    const file = els.photoInput.files[0];
    if (!file) return;
    selectedPhotoFile = file;
    const url = URL.createObjectURL(file);
    els.photoPreview.src = url;
    els.photoPreview.classList.remove("hidden");
    els.photoPickerLabel.textContent = "📷 Andere foto kiezen";
    els.photoStatus.textContent = "";
    updateNoKeyHint();
  });

  els.openSettingsFromPhoto.addEventListener("click", () => openSettingsDialog());

  els.recognizeBtn.addEventListener("click", async () => {
    const settings = Store.getSettings();
    if (!settings.apiKey || !selectedPhotoFile) return;
    els.recognizeBtn.disabled = true;
    els.photoStatus.textContent = "Bezig met herkennen...";
    try {
      const result = await Vision.identifyFood(selectedPhotoFile, settings.apiKey);
      els.photoStatus.textContent = `Herkend: ${result.naam} (± ${result.gram} g)`;
      const localMatches = Nutrition.localSearch(result.naam);
      let food;
      if (localMatches.length > 0) {
        food = localMatches[0];
      } else {
        const online = navigator.onLine ? await Nutrition.searchFood(result.naam).catch(() => []) : [];
        food = online[0] || {
          name: result.naam,
          kcal100: 0,
          protein100: 0,
          gramPerStuk: null,
          source: "onbekend, macro's handmatig aanpassen"
        };
      }
      food = { ...food, name: result.naam };
      selectFood(food);
      setUnit("gram");
      els.gramInput.value = result.gram;
      updatePreview();
    } catch (err) {
      console.error(err);
      els.photoStatus.textContent = `⚠️ ${err.message}`;
    } finally {
      els.recognizeBtn.disabled = false;
    }
  });

  // ---------- Dialog open/close ----------

  els.addBtn.addEventListener("click", openAddDialog);
  els.closeAddBtn.addEventListener("click", () => els.addDialog.close());
  els.addDialog.addEventListener("click", (e) => {
    if (e.target === els.addDialog) els.addDialog.close();
  });

  function openSettingsDialog() {
    const settings = Store.getSettings();
    els.apiKeyInput.value = settings.apiKey || "";
    els.kcalGoalInput.value = settings.kcalGoal || "";
    els.proteinGoalInput.value = settings.proteinGoal || "";
    els.settingsDialog.showModal();
  }

  els.settingsBtn.addEventListener("click", openSettingsDialog);
  els.closeSettingsBtn.addEventListener("click", () => els.settingsDialog.close());
  els.settingsDialog.addEventListener("click", (e) => {
    if (e.target === els.settingsDialog) els.settingsDialog.close();
  });

  els.saveSettingsBtn.addEventListener("click", () => {
    Store.setSettings({
      apiKey: els.apiKeyInput.value.trim(),
      kcalGoal: Number(els.kcalGoalInput.value) || null,
      proteinGoal: Number(els.proteinGoalInput.value) || null
    });
    renderSummary();
    updateNoKeyHint();
    els.settingsDialog.close();
  });

  els.clearDataBtn.addEventListener("click", () => {
    if (confirm("Alle dagboekgegevens wissen? Dit kan niet ongedaan worden gemaakt.")) {
      Store.clearAll();
      renderLog();
      renderSummary();
      els.settingsDialog.close();
    }
  });

  // ---------- Init ----------

  els.todayLabel.textContent = formatDate(new Date());
  renderSummary();
  renderLog();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch((err) => console.warn("SW-registratie mislukt:", err));
    });
  }
})();
