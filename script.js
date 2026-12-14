// Paste your live Dodo Payments checkout URLs here once KYC is approved:
const DODO_CHECKOUT_URL_299 = ""; // Single App: Intrinsic Valuation Pro (₹299 / $5)
const DODO_CHECKOUT_URL_399 = ""; // Complete Suite: All 3 Apps (₹399 / $7)

const ENGINE_SPECS = {
  corporate: {
    badge: "FCFF / WACC • OPERATING & CYCLICAL",
    rows: [
      ["Valuation Engine", "FCFF / WACC (Reinvestment-Locked)", "blue"],
      ["Clean Risk-Free Rate (Rf)", "5.70% (7.30% Nominal − 1.60% CRP)", ""],
      ["Sales-to-Capital Blend", "0.87x (Incr. 0.82x | Sector 1.05x)", ""],
      ["Equity Bridge Isolation", "Leases, Cash, Non-Op & Minority Int.", ""],
      ["Bear / Base / Bull Range", "₹211.14  |  ₹578.47  |  ₹1,049.20", "gold"]
    ]
  },
  bank: {
    badge: "EXCESS RETURN • BANKS & NBFCS",
    rows: [
      ["Valuation Engine", "Equity Excess Return (WACC Blocked)", "blue"],
      ["Regulatory Retention Lock", "Retention = Book Growth (g) / ROE", ""],
      ["Cost of Equity (Ke)", "13.58% (Bottom-Up Financial Beta)", ""],
      ["Terminal ROE Convergence", "ROE → Ke + Sustainable Franchise Spread", ""],
      ["Deliverable", "Live-Formula Excess Return .xlsx & .pdf", "gold"]
    ]
  },
  apv: {
    badge: "APV • HIGH LEVERAGE & INFRA SPVS",
    rows: [
      ["Valuation Engine", "Adjusted Present Value (APV)", "blue"],
      ["Unlevered Cost of Equity (Ku)", "8.47% (Unlevered Asset Beta)", ""],
      ["Interest Tax Shields", "Discounted at Kd (Capped at EBIT)", ""],
      ["Distress Haircut", "Synthetic-Rating P(Default) × Cost %", ""],
      ["Deliverable", "Unlevered + Tax Shield + Distress Bridge", "gold"]
    ]
  }
};

const APP_SCREENS = {
  eic: {
    src: "assets/screen-eic.png",
    title: "1. EIC & 10-K Research — Macro Backdrop, Competitive Moat & Business Model (Light Mode)",
    chip: "Dual Theme: Light & Dark Mode"
  },
  assumptions: {
    src: "assets/screen-assumptions.png",
    title: "2. Assumptions & Scenarios — Bottom-Up Beta, Geo Revenue Weights & Year-by-Year Overrides",
    chip: "Live Recalculation Engine"
  },
  preview: {
    src: "assets/screen-preview.png",
    title: "3. Model Preview — Multi-Scenario Valuation Bridge (Worst / Base / Best) & Reverse-DCF",
    chip: "FCFF / WACC • Excess Return • APV"
  },
  export: {
    src: "assets/screen-export.png",
    title: "4. Export & History — Live-Formula Excel (.xlsx), Institutional PDF & Local Model Vault",
    chip: "Audit-Ready Deliverables"
  },
  decision: {
    src: "assets/screen-decision.png",
    title: "5. Decision & Teach Me — Automated Archetype Routing, Sales-to-Capital Discovery & Verdict",
    chip: "Reinvestment Lock & Guardrails"
  }
};

let currentCurrency = "INR";

function renderEngine(key) {
  const spec = ENGINE_SPECS[key];
  if (!spec) return;
  const badge = document.getElementById("engine-badge");
  const rows = document.getElementById("engine-rows");
  if (badge) badge.textContent = spec.badge;
  if (rows) {
    rows.innerHTML = spec.rows
      .map(
        ([k, v, cls]) =>
          `<div class="num-row"><span class="k">${k}</span><span class="v ${cls}">${v}</span></div>`
      )
      .join("");
  }
  document.querySelectorAll(".engine-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.engine === key);
  });
}

function switchScreen(key) {
  const item = APP_SCREENS[key];
  if (!item) return;
  const img = document.getElementById("showcase-img");
  const title = document.getElementById("showcase-title");
  const chip = document.getElementById("showcase-chip");
  if (img) img.src = item.src;
  if (title) title.textContent = item.title;
  if (chip) chip.textContent = item.chip;
  document.querySelectorAll(".screen-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.screen === key);
  });
}

function updateSandbox() {
  const gInput = document.getElementById("sim-growth");
  const wInput = document.getElementById("sim-wacc");
  if (!gInput || !wInput) return;

  const gPct = parseFloat(gInput.value);
  const wPct = parseFloat(wInput.value);
  document.getElementById("sim-growth-val").textContent = gPct.toFixed(1) + "%";
  document.getElementById("sim-wacc-val").textContent = wPct.toFixed(2) + "%";

  function calcShare(gRate, wRate) {
    const s2c = 1.5;
    const margin = 0.16;
    const tax = 0.25;
    const gTerm = 0.045;
    let rev = 1000.0;
    let pv = 0.0;
    let df = 1.0;
    for (let t = 1; t <= 5; t++) {
      const nextRev = rev * (1 + gRate);
      const nopat = nextRev * margin * (1 - tax);
      const reinv = Math.max(0, nextRev - rev) / s2c;
      const fcff = nopat - reinv;
      df /= 1 + wRate;
      pv += fcff * df;
      rev = nextRev;
    }
    const nopatTerm = rev * (1 + gTerm) * margin * (1 - tax);
    const reinvRateTerm = gTerm / Math.max(wRate, 0.06);
    const fcffTerm = nopatTerm * (1 - reinvRateTerm);
    const tv = fcffTerm / Math.max(0.015, wRate - gTerm);
    const eq = Math.max(0, pv + tv * df - 120.0);
    return eq / 10.0;
  }

  const g = gPct / 100.0;
  const w = wPct / 100.0;
  const bear = calcShare(Math.max(0.02, g - 0.025), w + 0.0125);
  const base = calcShare(g, w);
  const bull = calcShare(g + 0.025, Math.max(0.065, w - 0.01));

  document.getElementById("out-bear").textContent = "₹" + bear.toFixed(0);
  document.getElementById("out-base").textContent = "₹" + base.toFixed(0);
  document.getElementById("out-bull").textContent = "₹" + bull.toFixed(0);
}

function setCurrency(curr) {
  currentCurrency = curr;
  const isInr = curr === "INR";
  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.curr === curr);
  });

  const navCta = document.getElementById("nav-cta");
  const heroCta = document.getElementById("hero-cta");
  const freePrice = document.getElementById("free-price");
  const singlePrice = document.getElementById("single-price");
  const suitePrice = document.getElementById("suite-price");
  const buy299 = document.getElementById("buy-299-btn");
  const buy399 = document.getElementById("buy-399-btn");

  if (navCta) navCta.textContent = isInr ? "Own Forever — From ₹299" : "Own Forever — From $5";
  if (heroCta) heroCta.textContent = isInr ? "Buy Once, Own Forever — ₹299 / ₹399" : "Buy Once, Own Forever — $5 / $7";
  if (freePrice) freePrice.textContent = isInr ? "₹0" : "$0";
  if (singlePrice) singlePrice.textContent = isInr ? "₹299" : "$5";
  if (suitePrice) suitePrice.textContent = isInr ? "₹399" : "$7";
  if (buy299) buy299.textContent = isInr ? "Buy Intrinsic Valuation — ₹299 Forever" : "Buy Intrinsic Valuation — $5 Forever";
  if (buy399) buy399.textContent = isInr ? "Buy All 3 Apps Suite — ₹399 Forever" : "Buy All 3 Apps Suite — $7 Forever";
}

function handleTierCheckout(tier) {
  const isSuite = tier === "suite";
  const url = isSuite ? DODO_CHECKOUT_URL_399 : DODO_CHECKOUT_URL_299;
  if (url && url.startsWith("http")) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }
  const modal = document.getElementById("checkout-modal");
  const mTitle = document.getElementById("modal-title");
  const mSubject = document.getElementById("modal-subject");
  if (mTitle) {
    mTitle.textContent = isSuite
      ? "AnalystDeck Complete Suite — All 3 Apps (₹399 / $7 Forever)"
      : "Intrinsic Valuation Pro — Single App (₹299 / $5 Forever)";
  }
  if (mSubject) {
    mSubject.innerHTML = isSuite
      ? "Email: mailme0219@gmail.com<br/>Subject: AnalystDeck 3-App Suite License (₹399 / $7 — Yours Forever)"
      : "Email: mailme0219@gmail.com<br/>Subject: Intrinsic Valuation Pro License (₹299 / $5 — Yours Forever)";
  }
  if (modal) modal.classList.add("open");
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderEngine("corporate");
  switchScreen("preview");
  setCurrency("INR");
  updateSandbox();

  document.querySelectorAll(".engine-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderEngine(btn.dataset.engine));
  });
  document.querySelectorAll(".screen-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchScreen(btn.dataset.screen));
  });
  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCurrency(btn.dataset.curr));
  });
  const gSlider = document.getElementById("sim-growth");
  const wSlider = document.getElementById("sim-wacc");
  if (gSlider) gSlider.addEventListener("input", updateSandbox);
  if (wSlider) wSlider.addEventListener("input", updateSandbox);
});
