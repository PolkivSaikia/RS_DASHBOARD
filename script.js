// This mirrors the shape of your real database/sheets.js and database/forms.js
// so you can swap this placeholder block for your actual imports later —
// nothing else in this file needs to change.

const companies = ["R.S.TRADE", "B.S.GROUP", "NORTHEAST FNB", "MEGHA AGRO", "PENTAGON", "OTHERS"];

// Placeholder — replace with your real `sheets` object from database/sheets.js
const sheets = {
  cn_fms_rs: { name: "CN FMS (R.S.Trade)", company: "R.S.TRADE" },
  gpo_rs: { name: "GPO (R.S.Trade)", company: "R.S.TRADE" },
  delegation: { name: "Delegation list", company: "R.S.TRADE" },
  gpo_bs: { name: "GPO (B.S.Retails)", company: "B.S.GROUP" },
  store_repair: { name: "Store repair FMS", company: "B.S.GROUP" },
  billwise: { name: "Billwise report", company: "B.S.GROUP" },
};

const companybar = document.getElementById("companybar");
const sidebar = document.getElementById("sidebar");
const pageTitle = document.getElementById("pageTitle");
const pageSub = document.getElementById("pageSub");

function renderSidebar(companyName) {
  sidebar.innerHTML = "";
  Object.entries(sheets)
    .filter(([, sheet]) => sheet.company === companyName)
    .forEach(([id, sheet]) => {
      const btn = document.createElement("button");
      btn.className = "sidebar-item";
      btn.innerHTML = `<span class="dot"></span><span class="label">${sheet.name}</span>`;
      btn.onclick = () => {
        sidebar.querySelectorAll(".sidebar-item").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        pageTitle.textContent = sheet.name;
        pageSub.textContent = `Live view — data for ${id} loads here once wired up.`;
      };
      sidebar.appendChild(btn);
    });

  const first = sidebar.querySelector(".sidebar-item");
  if (first) first.click();
}

companies.forEach(companyName => {
  const hasSheets = Object.values(sheets).some(s => s.company === companyName);
  if (!hasSheets) return;

  const tab = document.createElement("button");
  tab.className = "company-tab";
  tab.textContent = companyName;
  tab.onclick = () => {
    companybar.querySelectorAll(".company-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderSidebar(companyName);
  };
  companybar.appendChild(tab);
});

const firstTab = companybar.querySelector(".company-tab");
if (firstTab) firstTab.click();

document.getElementById("logout").onclick = () => {
  // Same behaviour as your current admin_script.js logout
  console.log("logout clicked");
};
document.getElementById("openNewTab").onclick = () => {
  console.log("open in new tab clicked");
};

// PWA: ensure service worker is registered on this page too (safe to call twice — browser reuses the existing registration)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}

// PWA: show install button when the browser says it's installable
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.hidden = false;
});

installBtn.onclick = async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.hidden = true;
};

window.addEventListener("appinstalled", () => {
  installBtn.hidden = true;
});
