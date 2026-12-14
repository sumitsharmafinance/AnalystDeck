// Configure your live Dodo Payments checkout URL here once KYC is approved:
const DODO_CHECKOUT_URL = "";

const ENGINE_PREVIEWS = {
  corporate: {
    badge: "FCFF / WACC • CYCLICAL & INDUSTRIAL",
    rows: [
      ["Valuation Engine", "FCFF / WACC (Reinvestment-Locked)", "blue"],
      ["Clean Risk-Free Rate (Rf)", "5.70% (Nominal 7.30% − 1.60% CRP)", ""],
      ["Sales-to-Capital Discovery", "0.87x (Incr. 0.82x | Sector 1.05x)", ""],
      ["Equity Bridge Guardrail", "Minority Interest & Leases Isolated", ""],
      ["Scenario Range (Bear / Base / Bull)", "₹211.14  |  ₹578.47  |  ₹1,049.20", "gold"]
    ]
  },
  bank: {
    badge: "EXCESS RETURN • BANKS & NBFCS",
    rows: [
      ["Valuation Engine", "Equity Excess Return (WACC Blocked)", "blue"],
      ["Capital Retention Lock", "Retention = Book Growth (g) / ROE", ""],
      ["Cost of Equity (Ke)", "13.58% (Bottom-Up Financial Beta)", ""],
      ["Terminal Convergence", "ROE → Ke + Sustainable Spread", ""],
      ["Output Deliverable", "Live-Formula Excess Return Excel & PDF", "gold"]
    ]
  },
  apv: {
    badge: "APV • HIGH LEVERAGE & INFRA SPVS",
    rows: [
      ["Valuation Engine", "Adjusted Present Value (APV)", "blue"],
      ["Unlevered Cost of Equity (Ku)", "8.47% (Asset Beta Unlevered)", ""],
      ["Interest Tax Shields", "Discounted at Pre-Tax Kd (EBIT Capped)", ""],
      ["Distress Adjustment", "Rating-Implied P(Default) × Distress %", ""],
      ["Output Deliverable", "Unlevered + Tax Shield + Distress Bridge", "gold"]
    ]
  }
};

function renderPreview(key) {
  const data = ENGINE_PREVIEWS[key];
  if (!data) return;
  const badgeEl = document.getElementById("preview-badge");
  const rowsEl = document.getElementById("preview-rows");
  if (badgeEl) badgeEl.textContent = data.badge;
  if (rowsEl) {
    rowsEl.innerHTML = data.rows
      .map(
        ([k, v, cls]) =>
          `<div class="metric-row"><span class="k">${k}</span><span class="v ${cls}">${v}</span></div>`
      )
      .join("");
  }
  document.querySelectorAll(".sector-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.engine === key);
  });
}

function setCurrency(curr) {
  const isInr = curr === "INR";
  document.querySelectorAll(".curr-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.curr === curr);
  });
  const freePrice = document.getElementById("free-price");
  const proPrice = document.getElementById("pro-price");
  const proSub = document.getElementById("pro-sub");
  const heroCta = document.getElementById("hero-pro-cta");
  const buyBtn = document.getElementById("buy-pro-btn");

  if (freePrice) freePrice.textContent = isInr ? "₹0" : "$0";
  if (proPrice) proPrice.textContent = isInr ? "₹299" : "$5";
  if (proSub) {
    proSub.textContent = isInr
      ? "One-time payment (INR) • Lifetime access • Up to 2 Windows PCs"
      : "One-time payment (USD) • Lifetime access • Up to 2 Windows PCs";
  }
  if (heroCta) heroCta.textContent = isInr ? "Unlock Pro — ₹299" : "Unlock Pro — $5";
  if (buyBtn) buyBtn.textContent = isInr ? "Buy Pro License Key — ₹299" : "Buy Pro License Key — $5";
}

function handleBuyPro() {
  if (DODO_CHECKOUT_URL && DODO_CHECKOUT_URL.startsWith("http")) {
    window.open(DODO_CHECKOUT_URL, "_blank", "noopener,noreferrer");
    return;
  }
  const modal = document.getElementById("purchase-modal");
  if (modal) modal.classList.add("open");
}

function closePurchaseModal() {
  const modal = document.getElementById("purchase-modal");
  if (modal) modal.classList.remove("open");
}

document.addEventListener("DOMContentLoaded", () => {
  renderPreview("corporate");
  setCurrency("INR");
  document.querySelectorAll(".sector-tab").forEach((btn) => {
    btn.addEventListener("click", () => renderPreview(btn.dataset.engine));
  });
  document.querySelectorAll(".curr-btn").forEach((btn) => {
    btn.addEventListener("click", () => setCurrency(btn.dataset.curr));
  });
});
