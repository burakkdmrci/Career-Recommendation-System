const API_BASE = "http://localhost:8080";

const OCEAN_LABELS = {
  openness:          "Openness (Açıklık)",
  conscientiousness: "Conscientiousness (Sorumluluk)",
  extraversion:      "Extraversion (Dışadönüklük)",
  agreeableness:     "Agreeableness (Uyumluluk)",
  neuroticism:       "Neuroticism (Nevrotizm)",
};

let selectedAlan = null;
let sessionId = null;

function init() {
  const raw = localStorage.getItem("kariyerSonucu");

  if (!raw) {
    document.getElementById("errorState").style.display = "block";
    return;
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    document.getElementById("errorState").style.display = "block";
    return;
  }

  sessionId = data.sessionId;
  document.getElementById("resultsContent").style.display = "block";

  renderOcean(data.scores);
  renderResults(data.onerilenAlanlar);
}

function renderOcean(scores) {
  if (!scores) return;
  const grid = document.getElementById("oceanGrid");
  grid.innerHTML = "";

  Object.entries(scores).forEach(([key, val]) => {
    const label = OCEAN_LABELS[key] || key;
    const pct = Math.round(val * 100);
    grid.innerHTML += `
      <div class="ocean-item">
        <div class="ocean-label">${label}</div>
        <div class="ocean-value">${pct}%</div>
        <div class="score-bar-wrap" style="margin-top:0.4rem;">
          <div class="score-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  });
}

function renderResults(alanlar) {
  if (!alanlar || alanlar.length === 0) {
    document.getElementById("resultsList").innerHTML =
      '<p class="subtitle">Sonuç bulunamadı.</p>';
    return;
  }

  const list = document.getElementById("resultsList");
  list.innerHTML = "";

  alanlar.forEach((alan, i) => {
    const pct = alan.uyumSkoru ? Math.round(alan.uyumSkoru * 100) : 0;
    const scoreHtml = alan.uyumSkoru
      ? `<div class="result-score">Uyum skoru: %${pct}</div>
         <div class="score-bar-wrap"><div class="score-bar-fill" style="width:${pct}%"></div></div>`
      : "";

    const descHtml = alan.aciklama
      ? `<div class="result-desc" style="margin-top:0.4rem;">${alan.aciklama}</div>`
      : "";

    const card = document.createElement("div");
    card.className = "result-card";
    card.dataset.alan = alan.alanAdi;
    card.innerHTML = `
      <div class="result-title">${i + 1}. ${alan.alanAdi}</div>
      ${scoreHtml}
      ${descHtml}
    `;
    card.onclick = () => selectCard(alan.alanAdi, card);
    list.appendChild(card);
  });
}

function selectCard(alanAdi, cardEl) {
  selectedAlan = alanAdi;

  document.querySelectorAll(".result-card").forEach(c => c.classList.remove("selected"));
  cardEl.classList.add("selected");

  document.getElementById("saveBtn").disabled = false;
}

async function saveSelection() {
  if (!selectedAlan || !sessionId) return;

  document.getElementById("loadingOverlay").classList.add("active");

  try {
    const res = await fetch(`${API_BASE}/api/v1/kariyer/secim`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, secilenAlan: selectedAlan }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || "Kayıt sırasında hata oluştu.");
    }

    // Başarılı — localStorage temizle
    localStorage.removeItem("kariyerSonucu");

    document.getElementById("loadingOverlay").classList.remove("active");
    showToast("Seçimin kaydedildi! Teşekkürler 🎉", "success");

    // Kaydet butonunu devre dışı bırak, tekrar kaydı engelle
    document.getElementById("saveBtn").disabled = true;
    document.getElementById("saveBtn").textContent = "Kaydedildi ✓";

  } catch (err) {
    document.getElementById("loadingOverlay").classList.remove("active");
    showToast("Hata: " + err.message, "error");
  }
}

function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove("show"), 4000);
}

init();