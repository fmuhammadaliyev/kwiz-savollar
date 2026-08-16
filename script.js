const taunts = [
  "Ushlab bo'lmaydi 😏",
  "Bo'lmadi!",
  "Yo'q, unaqa emas 🙈",
  "Qani, urin!",
  "Sekinroq 😜",
  "Xaxaxaa 🤣",
];

const questions = [
  "Kayfiyating yaxshimi?",
  "Bugun kulishga tayyormisan?",
  "Sen ozingni yoqtirasanmi?",
  "Birgalikda vaqt o'tkazishni xohlaysanmi?",
  "Sir saqlashni bilasanmi?",
  "Bu o'yinda yutishingga ishonasanmi?",
  "Kulgili o'yinlarni yoqtirasanmi?",
  "Sayohat qilish yoqtirasanmi?",
  "Yangi kunni xush kayfiyat bilan boshlaymizmi?",
  "Kviz oxiriga yetishga tayyormisan?",
];

let step = -1;
const total = questions.length;
const card = document.getElementById("card");

function progressHeader() {
  const pct = step < 0 ? 0 : Math.round((step / total) * 100);
  const countLabel =
    step < 0 ? `0/${total}` : `${Math.min(step + 1, total)}/${total}`;
  const pips = Array.from(
    { length: total },
    (_, i) =>
      `<div class="step-pip ${i < step ? "done" : i === step ? "active" : ""}"></div>`,
  ).join("");
  return `
    <div class="progress-row">
      <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div class="progress-count">${countLabel}</div>
    </div>
    <div class="steps-row">${pips}</div>
  `;
}

function render() {
  card.innerHTML = "";

  if (step === -1) {
    card.innerHTML = `
      ${progressHeader()}
      <span class="badge">SEN UCHUN</span>
      <p class="script">kichkina o'yin ❤️</p>
      <h1>Kichkina kviz —<br>katta sir bilan</h1>
      <p class="subtitle">10 ta savolga javob ber... lekin ehtiyot bo'l — ba'zi tugmalar injiq 😏</p>
      <button class="cta" id="startBtn">Boshladik ✨</button>
      <div class="foot">♡ ♥ ♡</div>
    `;
    document.getElementById("startBtn").onclick = () => {
      step = 0;
      render();
    };
    return;
  }

  if (step === total) {
    card.innerHTML = `
      ${progressHeader()}
      <div class="end">
        <span class="badge">TABRIKLAYMIZ</span>
        <p class="script">yakunlandi ❤️</p>
        <h1>Kvizni yakunlading!</h1>
        <p class="subtitle">Ko'rinishidan, doim "Ha" deysan 😄</p>
        <button class="cta" id="restartBtn">Qaytadan boshlash</button>
      </div>
      <div class="foot">♡ ♥ ♡</div>
    `;
    document.getElementById("restartBtn").onclick = () => {
      step = -1;
      render();
    };
    return;
  }

  card.innerHTML = `
    ${progressHeader()}
    <span class="badge">SAVOL ${step + 1}</span>
    <div class="question">${questions[step]}</div>
    <div class="zone" id="zone"></div>
    <p class="hint">Faqat "Ha" ni bosishga harakat qil 😉</p>
  `;
  addButtons(document.getElementById("zone"));
}

function randomPos(zone) {
  const maxLeft = Math.max(10, zone.clientWidth - 140);
  const maxTop = Math.max(10, zone.clientHeight - 60);
  return {
    left: Math.random() * maxLeft,
    top: Math.random() * maxTop,
  };
}

function showTaunt(zone, btn) {
  const t = document.createElement("div");
  t.className = "taunt";
  t.textContent = taunts[Math.floor(Math.random() * taunts.length)];
  t.style.left = (parseFloat(btn.style.left) || 0) + "px";
  t.style.top = Math.max(0, (parseFloat(btn.style.top) || 0) - 28) + "px";
  zone.appendChild(t);
  requestAnimationFrame(() => t.classList.add("show"));
  setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => t.remove(), 250);
  }, 650);
}

function dodge(zone, btn) {
  const p = randomPos(zone);
  btn.style.left = p.left + "px";
  btn.style.top = p.top + "px";
  showTaunt(zone, btn);
}

function addButtons(zone) {
  const yes = document.createElement("button");
  yes.className = "opt yes";
  yes.textContent = "Ha";
  yes.style.top = "0px";
  yes.style.left = "0px";
  yes.onclick = () => {
    step++;
    render();
  };
  zone.appendChild(yes);

  const labels = ["Yo'q", "Balki"];
  labels.forEach((label, i) => {
    const b = document.createElement("button");
    b.className = "opt dodge";
    b.textContent = label;
    b.style.top = 90 + i * 10 + "px";
    b.style.left = (i === 0 ? 10 : 160) + "px";
    b.addEventListener("mouseenter", () => dodge(zone, b));
    b.addEventListener(
      "touchstart",
      (e) => {
        e.preventDefault();
        dodge(zone, b);
      },
      { passive: false },
    );
    zone.appendChild(b);
  });
}

render();
