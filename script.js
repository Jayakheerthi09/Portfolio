// script.js

// ---------- Config ----------
// This is a SOFT gate only — the site's source is public, so anyone can read
// this file and find the password. It just stops casual visitors from
// clicking "Add a case" by accident. Don't use it to protect anything real.
const EDIT_PASSWORD = "kheerthiPM2026";
const STORAGE_KEY_UNLOCKED = "notebook_unlocked";
const STORAGE_KEY_LOCAL_CASES = "notebook_local_cases";

// ---------- State ----------
function getLocalCases() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY_LOCAL_CASES)) || [];
  } catch { return []; }
}
function saveLocalCases(cases) {
  localStorage.setItem(STORAGE_KEY_LOCAL_CASES, JSON.stringify(cases));
}
function allCases() {
  return [...CASES, ...getLocalCases()];
}
function isUnlocked() {
  return sessionStorage.getItem(STORAGE_KEY_UNLOCKED) === "true";
}

// ---------- Rendering: list view ----------
function renderList() {
  const grid = document.getElementById("caseGrid");
  grid.innerHTML = "";
  allCases().forEach(c => {
    const card = document.createElement("div");
    card.className = "case-card";
    card.innerHTML = `
      <span class="cat">${escapeHtml(c.category)}</span>
      <h3>${escapeHtml(c.title)}</h3>
      <p>${escapeHtml(c.summary)}</p>
    `;
    card.addEventListener("click", () => { location.hash = `#/${c.id}`; });
    grid.appendChild(card);
  });
}

// ---------- Rendering: detail view ----------
function renderDetail(id) {
  const c = allCases().find(x => x.id === id);
  const listView = document.getElementById("listView");
  const detailView = document.getElementById("detailView");
  const content = document.getElementById("detailContent");

  if (!c) {
    location.hash = "#/";
    return;
  }

  listView.hidden = true;
  detailView.hidden = false;

  content.innerHTML = `
    <span class="cat">${escapeHtml(c.category)}</span>
    <h1>${escapeHtml(c.title)}</h1>
    <p class="standfirst">${escapeHtml(c.standfirst)}</p>
    ${c.prompt ? `<div class="prompt">${escapeHtml(c.prompt)}</div>` : ""}
    ${c.sections.map(s => `
      <section>
        <h2>${escapeHtml(s.heading)}</h2>
        <p>${escapeHtml(s.body)}</p>
      </section>
    `).join("")}
  `;
  window.scrollTo(0, 0);
}

// ---------- Router ----------
function route() {
  const hash = location.hash.replace(/^#\/?/, "");
  const listView = document.getElementById("listView");
  const detailView = document.getElementById("detailView");
  if (!hash) {
    listView.hidden = false;
    detailView.hidden = true;
    renderList();
  } else {
    renderDetail(hash);
  }
}
window.addEventListener("hashchange", route);

// ---------- Modals ----------
const unlockModal = document.getElementById("unlockModal");
const editModal = document.getElementById("editModal");

function openModal(modal) { modal.hidden = false; }
function closeModal(modal) { modal.hidden = true; }

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", e => closeModal(e.target.closest(".modal")));
});

document.getElementById("unlockBtn").addEventListener("click", () => {
  if (isUnlocked()) {
    openModal(editModal);
  } else {
    openModal(unlockModal);
  }
});

document.getElementById("unlockConfirm").addEventListener("click", () => {
  const input = document.getElementById("passwordInput");
  const error = document.getElementById("unlockError");
  if (input.value === EDIT_PASSWORD) {
    sessionStorage.setItem(STORAGE_KEY_UNLOCKED, "true");
    closeModal(unlockModal);
    input.value = "";
    error.hidden = true;
    openModal(editModal);
  } else {
    error.hidden = false;
  }
});

// ---------- Add-case form: dynamic sections ----------
const sectionsList = document.getElementById("sectionsList");

function addSectionRow(heading = "", body = "") {
  const row = document.createElement("div");
  row.className = "section-row";
  row.innerHTML = `
    <div style="flex:1">
      <input type="text" placeholder="Section heading" class="sec-heading" value="${escapeAttr(heading)}">
      <textarea rows="2" placeholder="Section text" class="sec-body">${escapeHtml(body)}</textarea>
    </div>
    <button type="button" class="ghost-btn small remove-section">✕</button>
  `;
  row.querySelector(".remove-section").addEventListener("click", () => row.remove());
  sectionsList.appendChild(row);
}
document.getElementById("addSectionBtn").addEventListener("click", () => addSectionRow());
addSectionRow(); // start with one blank section

function readForm() {
  const title = document.getElementById("f_title").value.trim();
  const category = document.getElementById("f_category").value.trim();
  const summary = document.getElementById("f_summary").value.trim();
  const standfirst = document.getElementById("f_standfirst").value.trim();
  const prompt = document.getElementById("f_prompt").value.trim();
  const sections = [...sectionsList.querySelectorAll(".section-row")].map(row => ({
    heading: row.querySelector(".sec-heading").value.trim(),
    body: row.querySelector(".sec-body").value.trim()
  })).filter(s => s.heading || s.body);

  const id = title.toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || `case-${Date.now()}`;

  return { id, title, category, summary, standfirst, prompt, sections };
}

document.getElementById("addToSiteBtn").addEventListener("click", () => {
  const newCase = readForm();
  if (!newCase.title) { alert("Give the case a title first."); return; }
  const local = getLocalCases();
  local.push(newCase);
  saveLocalCases(local);
  closeModal(editModal);
  location.hash = `#/${newCase.id}`;
});

document.getElementById("copyCodeBtn").addEventListener("click", () => {
  const newCase = readForm();
  const code = JSON.stringify(newCase, null, 2) + ",";
  const output = document.getElementById("codeOutput");
  output.hidden = false;
  output.value = code;
  output.select();
  navigator.clipboard?.writeText(code).catch(() => {});
});

// ---------- Utilities ----------
function escapeHtml(str = "") {
  return str.replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}
function escapeAttr(str = "") { return escapeHtml(str); }

// ---------- Init ----------
route();
