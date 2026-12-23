(() => {
  "use strict";

  let activeBundle = window.DEFAULT_CLINICAL_BUNDLE;
  let currentTab = "predict";

  const SAMPLE_PROFILES = {
    low: {
      label: "Patient A (Low Risk)",
      age: "[30-40)", gender: "Female", race: "Caucasian",
      time_in_hospital: 2, num_lab_procedures: 25, num_procedures: 0, num_medications: 6,
      number_outpatient: 0, number_emergency: 0, number_inpatient: 0, number_diagnoses: 3,
      admission_type_id: "3", discharge_disposition_id: "1",
      A1Cresult: "Norm", max_glu_serum: "Norm", insulin: "No", change: "No", diabetesMed: "No",
    },
    moderate: {
      label: "Patient B (Moderate Risk)",
      age: "[50-60)", gender: "Male", race: "AfricanAmerican",
      time_in_hospital: 5, num_lab_procedures: 45, num_procedures: 1, num_medications: 15,
      number_outpatient: 1, number_emergency: 0, number_inpatient: 1, number_diagnoses: 7,
      admission_type_id: "1", discharge_disposition_id: "1",
      A1Cresult: ">7", max_glu_serum: "Not_Tested", insulin: "Up", change: "Ch", diabetesMed: "Yes",
    },
    high: {
      label: "Patient C (High Risk)",
      age: "[70-80)", gender: "Male", race: "Caucasian",
      time_in_hospital: 9, num_lab_procedures: 70, num_procedures: 2, num_medications: 24,
      number_outpatient: 1, number_emergency: 2, number_inpatient: 4, number_diagnoses: 9,
      admission_type_id: "1", discharge_disposition_id: "3",
      A1Cresult: ">8", max_glu_serum: ">200", insulin: "Down", change: "Ch", diabetesMed: "Yes",
    },
  };

  function softmax(logits) {
    const maxL = Math.max(...logits);
    const exps = logits.map((v) => Math.exp(v - maxL));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((e) => e / sum);
  }

  function predictRecord(record, bundle) {
    const m = bundle.inference_model;
    const dim = m.feature_names_out.length;
    const vec = new Float64Array(dim);

    m.numerical_features.forEach((col, i) => {
      const raw = record[col];
      const val = raw === "" || raw === null || raw === undefined || Number.isNaN(Number(raw))
        ? m.num_medians[i]
        : Number(raw);
      vec[i] = (val - m.num_means[i]) / (m.num_scales[i] || 1.0);
    });

    m.categorical_features.forEach((col) => {
      const map = m.cat_encoding[col];
      if (!map) return;
      const val = record[col] ? String(record[col]).trim() : "Missing";
      const idx = map[val] !== undefined ? map[val] : map["Missing"];
      if (idx !== undefined && idx < dim) vec[idx] = 1.0;
    });

    const logits = m.coef.map((weights, c) =>
      weights.reduce((acc, w, j) => acc + w * vec[j], m.intercept[c])
    );
    const probs = softmax(logits);
    const predIdx = probs.indexOf(Math.max(...probs));
    return { predIdx, predClass: bundle.meta.class_names[predIdx], probs };
  }

  function getTriageInfo(probs) {
    const pLt30 = probs[2];
    const pGt30 = probs[1];
    if (pLt30 >= 0.20) {
      return { tier: "High Risk", cls: "triage-high", action: "Schedule early follow-up within 48–72 hours after discharge." };
    }
    if (pLt30 + pGt30 >= 0.45) {
      return { tier: "Moderate Risk", cls: "triage-mod", action: "Schedule routine 2-week outpatient check-up." };
    }
    return { tier: "Low Risk", cls: "triage-low", action: "Standard discharge instructions." };
  }

  function updateLivePrediction() {
    const form = document.getElementById("patient-form");
    const record = { ...(activeBundle.inference_model.defaults || {}) };
    for (const [k, v] of new FormData(form).entries()) record[k] = v;

    const res = predictRecord(record, activeBundle);
    const triage = getTriageInfo(res.probs);

    const badge = document.getElementById("pred-class-badge");
    badge.textContent = res.predClass;
    badge.className = "class-badge " + (res.predIdx === 0 ? "badge-no" : res.predIdx === 1 ? "badge-gt30" : "badge-lt30");

    const tierEl = document.getElementById("pred-triage-tier");
    tierEl.textContent = triage.tier;
    tierEl.className = "triage-pill " + triage.cls;
    document.getElementById("pred-action-text").textContent = triage.action;

    const [pNo, pGt30, pLt30] = res.probs;
    document.getElementById("prob-no-val").textContent = (pNo * 100).toFixed(1) + "%";
    document.getElementById("prob-gt30-val").textContent = (pGt30 * 100).toFixed(1) + "%";
    document.getElementById("prob-lt30-val").textContent = (pLt30 * 100).toFixed(1) + "%";
    document.getElementById("prob-no-bar").style.width = (pNo * 100).toFixed(1) + "%";
    document.getElementById("prob-gt30-bar").style.width = (pGt30 * 100).toFixed(1) + "%";
    document.getElementById("prob-lt30-bar").style.width = (pLt30 * 100).toFixed(1) + "%";
  }

  function renderSampleTable() {
    const defaults = activeBundle.inference_model.defaults || {};
    const rows = Object.values(SAMPLE_PROFILES).map((p) => {
      const full = { ...defaults, ...p };
      const res = predictRecord(full, activeBundle);
      const triage = getTriageInfo(res.probs);
      return `
        <tr>
          <td><strong>${escapeHtml(p.label)}</strong></td>
          <td>${escapeHtml(p.age)}</td>
          <td>${p.time_in_hospital}d</td>
          <td>${p.number_inpatient}</td>
          <td><span class="chip">${escapeHtml(res.predClass)}</span></td>
          <td>${(res.probs[0] * 100).toFixed(1)}%</td>
          <td>${(res.probs[1] * 100).toFixed(1)}%</td>
          <td><strong>${(res.probs[2] * 100).toFixed(1)}%</strong></td>
          <td><span class="triage-pill ${triage.cls}">${escapeHtml(triage.tier)}</span></td>
        </tr>`;
    }).join("");

    document.getElementById("sample-records-table").innerHTML = `
      <thead><tr><th>Profile</th><th>Age</th><th>Stay</th><th>Inpatient</th><th>Pred</th><th>P(NO)</th><th>P(&gt;30)</th><th>P(&lt;30)</th><th>Risk</th></tr></thead>
      <tbody>${rows}</tbody>`;
  }

  function renderDatasetKPIs() {
    const m = activeBundle.meta;
    const lt30Pct = ((m.class_counts["<30"] / m.total_patients) * 100).toFixed(1);
    document.getElementById("dataset-kpis").innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Unique Patients</div><div class="kpi-val">${m.total_patients.toLocaleString()}</div></div>
      <div class="kpi-card"><div class="kpi-label">Train / Test (80/20)</div><div class="kpi-val">${m.train_size.toLocaleString()} / ${m.test_size.toLocaleString()}</div></div>
      <div class="kpi-card"><div class="kpi-label">&lt;30 High-Risk Rate</div><div class="kpi-val">${lt30Pct}%</div></div>
      <div class="kpi-card"><div class="kpi-label">Encoded Features</div><div class="kpi-val">${activeBundle.inference_model.feature_names_out.length}</div></div>
    `;
  }

  function renderResultsTables() {
    const cols = ["Model", "Accuracy", "Macro F1", "ROC-AUC (OvR)", "<30 Brier Score"];
    document.getElementById("model-comparison-table").innerHTML = `
      <thead><tr>${cols.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}</tr></thead>
      <tbody>${activeBundle.model_comparison.map((r) => `<tr>${cols.map((c, i) => `<td>${i === 0 ? `<strong>${escapeHtml(r[c])}</strong>` : Number(r[c]).toFixed(4)}</td>`).join("")}</tr>`).join("")}</tbody>`;

    const cm = activeBundle.rf_confusion_matrix;
    const names = activeBundle.meta.class_names;
    const maxCell = Math.max(...cm.flat());
    document.getElementById("confusion-matrix-grid").innerHTML = `
      <table class="cm-table">
        <thead><tr><th></th>${names.map((n) => `<th>Pred: ${escapeHtml(n)}</th>`).join("")}</tr></thead>
        <tbody>
          ${cm.map((row, r) => `<tr><th>Actual: ${escapeHtml(names[r])}</th>${row.map((v) => {
            const alpha = (0.1 + (v / maxCell) * 0.7).toFixed(2);
            const color = v / maxCell > 0.5 ? "#fff" : "#0f172a";
            return `<td class="cm-cell" style="background:rgba(15,118,110,${alpha});color:${color}">${v.toLocaleString()}</td>`;
          }).join("")}</tr>`).join("")}
        </tbody>
      </table>`;

    const rep = activeBundle.rf_report;
    document.getElementById("class-report-table").innerHTML = `
      <thead><tr><th>Class</th><th>Precision</th><th>Recall</th><th>F1-Score</th><th>Support</th></tr></thead>
      <tbody>${names.map((n) => `<tr><td><strong>${escapeHtml(n)}</strong></td><td>${rep[n].precision.toFixed(3)}</td><td>${rep[n].recall.toFixed(3)}</td><td>${rep[n]["f1-score"].toFixed(3)}</td><td>${rep[n].support.toLocaleString()}</td></tr>`).join("")}</tbody>`;
  }

  function setupCanvas(id, heightPx) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;
    const dpr = window.devicePixelRatio || 1;
    const width = Math.max(280, canvas.parentElement.clientWidth - 28);
    canvas.width = width * dpr;
    canvas.height = heightPx * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = heightPx + "px";
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, heightPx);
    return { ctx, width, height: heightPx };
  }

  function drawClassChart() {
    const c = setupCanvas("class-dist-chart", 220);
    if (!c) return;
    const { ctx, width, height } = c;
    const names = activeBundle.meta.class_names;
    const counts = activeBundle.meta.class_counts;
    const colors = ["#0d9488", "#d97706", "#dc2626"];
    const maxV = Math.max(...names.map((n) => counts[n])) * 1.18;
    const padL = 46, padR = 16, padT = 20, padB = 32;
    const w = width - padL - padR, h = height - padT - padB;
    const barW = Math.min(80, w / 5);

    ctx.strokeStyle = "#cbd5e1";
    ctx.beginPath();
    ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + h); ctx.lineTo(padL + w, padT + h);
    ctx.stroke();

    names.forEach((n, i) => {
      const val = counts[n];
      const bh = (val / maxV) * h;
      const x = padL + ((i + 0.5) * w) / names.length - barW / 2;
      const y = padT + h - bh;
      ctx.fillStyle = colors[i];
      ctx.fillRect(x, y, barW, bh);
      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(val.toLocaleString(), x + barW / 2, y - 6);
      ctx.fillText(n, x + barW / 2, padT + h + 18);
    });
  }

  function drawCalibChart() {
    const c = setupCanvas("calib-chart", 250);
    if (!c) return;
    const { ctx, width, height } = c;
    const padL = 42, padR = 16, padT = 16, padB = 34;
    const w = width - padL - padR, h = height - padT - padB;

    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(padL, padT); ctx.lineTo(padL, padT + h); ctx.lineTo(padL + w, padT + h);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(padL, padT + h); ctx.lineTo(padL + w, padT);
    ctx.stroke();
    ctx.restore();

    const series = [
      { key: "Logistic Regression", color: "#2563eb" },
      { key: "Random Forest", color: "#0f766e" },
    ];
    series.forEach((s, idx) => {
      const pts = activeBundle.calibration_lt30[s.key];
      if (!pts) return;
      ctx.strokeStyle = s.color;
      ctx.fillStyle = s.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      pts.prob_pred.forEach((px, i) => {
        const cx = padL + px * w, cy = padT + (1 - pts.prob_true[i]) * h;
        if (i === 0) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
      });
      ctx.stroke();
      pts.prob_pred.forEach((px, i) => {
        ctx.beginPath();
        ctx.arc(padL + px * w, padT + (1 - pts.prob_true[i]) * h, 3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.font = "12px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(s.key, padL + 10, padT + 16 + idx * 16);
    });
  }

  function drawFeatureChart() {
    const c = setupCanvas("perm-chart", 340);
    if (!c) return;
    const { ctx, width, height } = c;
    const items = activeBundle.feature_importance.slice(0, 10);
    const padL = 200, padR = 48, padT = 10, padB = 20;
    const w = width - padL - padR, h = height - padT - padB;
    const maxV = Math.max(0.01, ...items.map((d) => d.Importance)) * 1.1;
    const rowH = h / items.length;

    items.forEach((item, i) => {
      const y = padT + i * rowH + 4;
      const bh = Math.max(10, rowH - 8);
      const bw = (item.Importance / maxV) * w;
      ctx.fillStyle = "#0f766e";
      ctx.fillRect(padL, y, bw, bh);
      ctx.fillStyle = "#0f172a";
      ctx.font = "12px monospace";
      ctx.textAlign = "right";
      ctx.fillText(item.Feature, padL - 8, y + bh * 0.72);
      ctx.font = "11px sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(item.Importance.toFixed(4), padL + bw + 6, y + bh * 0.72);
    });
  }

  function renderActiveCharts(tab) {
    if (tab === "dataset") drawClassChart();
    if (tab === "results") drawCalibChart();
    if (tab === "features") drawFeatureChart();
  }

  function refreshAll(isLive) {
    const pill = document.getElementById("sync-status-pill");
    const banner = document.getElementById("mode-banner");
    const resetBtn = document.getElementById("reset-bundle-btn");
    if (isLive) {
      pill.textContent = "Colab Synced";
      pill.className = "status-pill status-live";
      banner.className = "banner banner-success";
      resetBtn.hidden = false;
    } else {
      pill.textContent = "Demo Mode";
      pill.className = "status-pill status-demo";
      banner.className = "banner banner-info";
      resetBtn.hidden = true;
    }
    document.getElementById("banner-source-text").textContent = activeBundle.meta.source;
    renderDatasetKPIs();
    renderResultsTables();
    renderSampleTable();
    updateLivePrediction();
    renderActiveCharts(currentTab);
  }

  function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll(".nav-tab").forEach((b) => {
      const active = b.dataset.tab === tab;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".tab-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `tab-${tab}`);
    });
    renderActiveCharts(tab);
  }

  function escapeHtml(v) {
    return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));
    document.querySelectorAll("[data-preset]").forEach((b) => {
      b.addEventListener("click", () => {
        const form = document.getElementById("patient-form");
        Object.entries(SAMPLE_PROFILES[b.dataset.preset]).forEach(([k, v]) => {
          const el = form.elements.namedItem(k);
          if (el) el.value = String(v);
        });
        updateLivePrediction();
      });
    });

    const form = document.getElementById("patient-form");
    form.addEventListener("submit", (e) => { e.preventDefault(); updateLivePrediction(); });
    form.addEventListener("change", updateLivePrediction);
    form.addEventListener("input", updateLivePrediction);

    document.getElementById("bundle-upload").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (!parsed.meta || !parsed.inference_model) {
            alert("Invalid clinical_model_bundle.json file.");
            return;
          }
          activeBundle = parsed;
          refreshAll(true);
        } catch (err) {
          alert("Could not read JSON: " + err.message);
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("reset-bundle-btn").addEventListener("click", () => {
      activeBundle = window.DEFAULT_CLINICAL_BUNDLE;
      refreshAll(false);
    });

    window.addEventListener("resize", () => renderActiveCharts(currentTab));
    refreshAll(false);
  });
})();
