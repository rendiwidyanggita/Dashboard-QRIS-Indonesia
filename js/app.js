const DATA_URL = "./data/qris-indonesia.json";

const PALETTE = {
  navy: "#0f3d6e",
  navyFill: "rgba(15, 61, 110, 0.12)",
  teal: "#0e7a6d",
  tealFill: "rgba(14, 122, 109, 0.12)",
  accent: "#b81d2b",
  grid: "#e7e4dc",
  ink: "#16202a",
  inkSecondary: "#4b5b6b",
  white: "#ffffff",
};

const chartInstances = {};

function formatNumberID(value, maxDecimals = 2) {
  return new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

function setViewState(state, message) {
  const loadingEl = document.getElementById("loading-state");
  const errorEl = document.getElementById("error-state");
  const emptyEl = document.getElementById("empty-state");
  const contentEl = document.getElementById("dashboard-content");
  const errorMessageEl = document.getElementById("error-message");

  loadingEl.hidden = state !== "loading";
  errorEl.hidden = state !== "error";
  emptyEl.hidden = state !== "empty";
  contentEl.hidden = state !== "ready";

  if (state === "error" && message) {
    errorMessageEl.textContent = message;
  }
}

function destroyCharts() {
  Object.keys(chartInstances).forEach((key) => {
    if (chartInstances[key]) {
      chartInstances[key].destroy();
      delete chartInstances[key];
    }
  });
}

function configureChartDefaults() {
  if (typeof Chart === "undefined") {
    throw new Error("Library Chart.js gagal dimuat. Periksa koneksi internet Anda lalu muat ulang halaman.");
  }

  Chart.defaults.font.family = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  Chart.defaults.color = PALETTE.inkSecondary;
  Chart.defaults.animation = false;
}

function renderHeaderAndSources(metadata) {
  document.getElementById("dashboard-title").textContent = metadata.title;
  document.getElementById("dashboard-subtitle").textContent = metadata.subtitle;
  document.getElementById("kpi-period").textContent = `Cakupan data: ${metadata.period}`;

  const sourceList = document.getElementById("source-list");
  sourceList.textContent = "";

  metadata.sources.forEach((src) => {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = src.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = src.name;

    const scope = document.createElement("span");
    scope.className = "source-scope";
    scope.textContent = src.scope;

    li.appendChild(link);
    li.appendChild(scope);
    sourceList.appendChild(li);
  });
}

function renderKpis(kpis) {
  const grid = document.getElementById("kpi-grid");
  grid.textContent = "";

  kpis.forEach((kpi) => {
    const card = document.createElement("article");
    card.className = "kpi-card";
    card.dataset.accent = kpi.accent || "primary";

    const label = document.createElement("p");
    label.className = "kpi-label";
    label.textContent = kpi.label;

    const valueRow = document.createElement("div");
    valueRow.className = "kpi-value-row";

    const valueEl = document.createElement("span");
    valueEl.className = "kpi-value";
    valueEl.textContent = formatNumberID(kpi.value, 2);

    const unitEl = document.createElement("span");
    unitEl.className = "kpi-unit";
    unitEl.textContent = kpi.unit;

    valueRow.appendChild(valueEl);
    valueRow.appendChild(unitEl);

    const context = document.createElement("p");
    context.className = "kpi-context";
    context.textContent = kpi.context;

    card.appendChild(label);
    card.appendChild(valueRow);
    card.appendChild(context);
    grid.appendChild(card);
  });
}

function renderTrendChart(yearlyTrend) {
  document.getElementById("trend-title").textContent = yearlyTrend.title;
  document.getElementById("trend-insight").textContent = yearlyTrend.insight;
  document.getElementById("trend-source").textContent = yearlyTrend.sourceNote;

  const ctx = document.getElementById("trendChart").getContext("2d");
  const labels = yearlyTrend.items.map((item) => item.year);
  const users = yearlyTrend.items.map((item) => item.usersMillion);
  const merchants = yearlyTrend.items.map((item) => item.merchantsMillion);

  chartInstances.trend = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: "Pengguna QRIS (Juta)",
          data: users,
          borderColor: PALETTE.navy,
          backgroundColor: PALETTE.navyFill,
          fill: true,
          tension: 0.25,
          borderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: PALETTE.navy,
          pointBorderColor: PALETTE.white,
          pointBorderWidth: 2,
        },
        {
          label: "Merchant QRIS (Juta)",
          data: merchants,
          borderColor: PALETTE.teal,
          backgroundColor: PALETTE.tealFill,
          fill: true,
          tension: 0.25,
          borderWidth: 3,
          pointRadius: 5,
          pointHoverRadius: 7,
          pointBackgroundColor: PALETTE.teal,
          pointBorderColor: PALETTE.white,
          pointBorderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false,
      },
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: PALETTE.ink,
          titleColor: PALETTE.white,
          bodyColor: PALETTE.white,
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label(context) {
              return `${context.dataset.label}: ${formatNumberID(context.parsed.y)} juta`;
            },
            afterBody(items) {
              const row = yearlyTrend.items[items[0].dataIndex];
              if (!row || typeof row.volumeBillion !== "number") return "";
              const suffix = row.volumeNote ? ` (${row.volumeNote})` : "";
              return `Volume transaksi: ${formatNumberID(row.volumeBillion)} miliar${suffix}`;
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            color: PALETTE.ink,
            font: { weight: "600", size: 12 },
          },
          title: {
            display: true,
            text: "Periode Tahun",
            color: PALETTE.inkSecondary,
            font: { weight: "600", size: 12 },
          },
        },
        y: {
          beginAtZero: true,
          suggestedMax: 80,
          grid: {
            color: PALETTE.grid,
          },
          ticks: {
            color: PALETTE.inkSecondary,
            callback(value) {
              return `${formatNumberID(value, 0)} jt`;
            },
          },
          title: {
            display: true,
            text: "Jumlah (Juta)",
            color: PALETTE.inkSecondary,
            font: { weight: "600", size: 12 },
          },
        },
      },
    },
  });
}

function renderProvinceChart(topProvinces) {
  document.getElementById("province-title").textContent = topProvinces.title;
  document.getElementById("province-insight").textContent = topProvinces.insight;
  document.getElementById("province-source").textContent = topProvinces.sourceNote;

  const ctx = document.getElementById("provinceChart").getContext("2d");
  const labels = topProvinces.items.map((item) => item.province);
  const values = topProvinces.items.map((item) => item.merchantsMillion);
  const colors = topProvinces.items.map((item) =>
    item.region === "Pulau Jawa" ? PALETTE.navy : PALETTE.teal
  );

  chartInstances.province = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Jumlah Merchant (Juta)",
          data: values,
          backgroundColor: colors,
          borderRadius: 5,
          borderSkipped: false,
          barThickness: 20,
        },
      ],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: PALETTE.ink,
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label(context) {
              const item = topProvinces.items[context.dataIndex];
              return `${formatNumberID(context.parsed.x)} juta merchant (${item.region})`;
            },
          },
        },
      },
      scales: {
        x: {
          beginAtZero: true,
          suggestedMax: 10,
          grid: {
            color: PALETTE.grid,
          },
          ticks: {
            color: PALETTE.inkSecondary,
            callback(value) {
              return `${formatNumberID(value, 0)} jt`;
            },
          },
          title: {
            display: true,
            text: "Jumlah Merchant (Juta)",
            color: PALETTE.inkSecondary,
            font: { weight: "600", size: 12 },
          },
        },
        y: {
          grid: {
            display: false,
          },
          ticks: {
            color: PALETTE.ink,
            font: { weight: "600", size: 12 },
          },
        },
      },
    },
  });
}

function renderCompositionChart(merchantComposition) {
  document.getElementById("composition-title").textContent = merchantComposition.title;
  document.getElementById("composition-insight").textContent = merchantComposition.insight;
  document.getElementById("composition-source").textContent = merchantComposition.sourceNote;

  const ctx = document.getElementById("compositionChart").getContext("2d");
  const labels = merchantComposition.items.map((item) => item.shortLabel);
  const percentages = merchantComposition.items.map((item) => item.percentage);
  const sliceColors = [PALETTE.navy, PALETTE.accent];

  chartInstances.composition = new Chart(ctx, {
    type: "pie",
    data: {
      labels,
      datasets: [
        {
          label: "Proporsi Merchant (%)",
          data: percentages,
          backgroundColor: sliceColors,
          borderColor: PALETTE.white,
          borderWidth: 3,
          hoverOffset: 6,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          backgroundColor: PALETTE.ink,
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            label(context) {
              const item = merchantComposition.items[context.dataIndex];
              return `${item.shortLabel}: ${formatNumberID(item.percentage)}% (~${formatNumberID(item.estimatedMillion)} jt merchant)`;
            },
          },
        },
      },
    },
  });

  const breakdownList = document.getElementById("composition-breakdown");
  breakdownList.textContent = "";

  merchantComposition.items.forEach((item, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "breakdown-item";

    const top = document.createElement("div");
    top.className = "breakdown-top";

    const dt = document.createElement("dt");
    dt.className = "breakdown-name";

    const swatch = document.createElement("span");
    swatch.className = index === 0 ? "swatch swatch-navy" : "swatch swatch-accent";
    swatch.setAttribute("aria-hidden", "true");

    dt.appendChild(swatch);
    dt.appendChild(document.createTextNode(item.shortLabel));

    const stat = document.createElement("span");
    stat.className = "breakdown-stat";
    stat.textContent = `${formatNumberID(item.percentage)}% (~${formatNumberID(item.estimatedMillion)} jt)`;

    top.appendChild(dt);
    top.appendChild(stat);

    const dd = document.createElement("dd");
    dd.className = "breakdown-desc";
    dd.textContent = item.description;

    wrapper.appendChild(top);
    wrapper.appendChild(dd);
    breakdownList.appendChild(wrapper);
  });
}

async function loadDashboardData() {
  setViewState("loading");
  destroyCharts();

  try {
    configureChartDefaults();
    const response = await fetch(DATA_URL, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Dataset gagal dimuat (HTTP ${response.status}).`);
    }

    const data = await response.json();
    const hasData =
      data &&
      Array.isArray(data.kpis) &&
      data.kpis.length > 0 &&
      data.yearlyTrend &&
      Array.isArray(data.yearlyTrend.items) &&
      data.yearlyTrend.items.length > 0 &&
      data.topProvinces &&
      Array.isArray(data.topProvinces.items) &&
      data.topProvinces.items.length > 0 &&
      data.merchantComposition &&
      Array.isArray(data.merchantComposition.items) &&
      data.merchantComposition.items.length > 0;

    if (!hasData) {
      setViewState("empty");
      return;
    }

    renderHeaderAndSources(data.metadata);
    renderKpis(data.kpis);
    setViewState("ready");

    renderTrendChart(data.yearlyTrend);
    renderProvinceChart(data.topProvinces);
    renderCompositionChart(data.merchantComposition);
  } catch (error) {
    setViewState(
      "error",
      `Gagal memuat dataset (${error.message}). Jalankan halaman melalui server HTTP lokal atau URL deployment agar fetch JSON dapat bekerja.`
    );
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("retry-button").addEventListener("click", loadDashboardData);
  document.getElementById("empty-retry-button").addEventListener("click", loadDashboardData);
  loadDashboardData();
});
