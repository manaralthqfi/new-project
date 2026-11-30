let stars = 0;
let currentChallenge = 0;

const screens = [...document.querySelectorAll(".screen")];
const gameScreen = document.getElementById("gameScreen");
const finishScreen = document.getElementById("finishScreen");
const gameBoard = document.getElementById("gameBoard");
const gameFeedback = document.getElementById("gameFeedback");
const starCount = document.getElementById("starCount");
const gameProgress = document.getElementById("gameProgress");

function showScreen(screen) {
  screens.forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
}

document.getElementById("startButton").addEventListener("click", () => {
  showScreen(document.getElementById("learnScreen"));
});

document.getElementById("startGameButton").addEventListener("click", () => {
  stars = 0;
  starCount.textContent = "٠";
  gameProgress.style.width = "0%";
  currentChallenge = 0;
  showScreen(gameScreen);
  setupChallenge();
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.go === "intro") showScreen(document.getElementById("introScreen"));
    if (button.dataset.go === "learn") showScreen(document.getElementById("learnScreen"));
  });
});

function updateStars() {
  stars++;
  starCount.textContent = "٠١٢٣"[stars];
  gameProgress.style.width = `${stars * 33.333}%`;
}

function setupChallenge() {
  gameFeedback.textContent = "";
  document.getElementById("gameKicker").textContent = `اللعبة ${"١٢٣"[currentChallenge]}`;
  if (currentChallenge === 0) setupPath();
  if (currentChallenge === 1) setupMemory();
  if (currentChallenge === 2) setupFriends();
}

function nextChallenge(message = "⭐ نجمة رائعة!") {
  gameFeedback.textContent = message;
  updateStars();
  window.setTimeout(() => {
    currentChallenge++;
    if (currentChallenge < 3) {
      setupChallenge();
    } else {
      showScreen(finishScreen);
    }
  }, 850);
}

function setupPath() {
  document.getElementById("gameTitle").textContent = "نسهل الطريق";
  document.getElementById("gameInstruction").textContent = "اختر الطريق المنحدر ليسهل وصول أصدقائنا إلى المدرسة";
  let pathSteps = 0;

  function showPathChoices() {
    const rampPosition = [1, 0, 1][pathSteps];
    gameBoard.innerHTML = `
      <div class="path-board">
        <img class="path-friends" src="assets/friends-help-cutout.png?v=2" alt="">
        <div class="path-tiles">
          ${[0, 1].map(index => `
            <button class="path-tile" type="button" data-accessible="${index === rampPosition}" aria-label="${index === rampPosition ? "طريق منحدر" : "طريق فيه درج"}">
              <svg class="route-art" viewBox="0 0 120 90" aria-hidden="true">
                <path class="route-ground" d="M10 76H110"></path>
                ${index === rampPosition
                  ? '<path class="route-shape ramp-shape" d="M23 70H35L98 32H108"></path>'
                  : '<path class="route-shape stairs-shape" d="M18 70H42V56H62V42H82V28H106"></path>'}
              </svg>
              <span>${index === rampPosition ? "طريق منحدر" : "درج"}</span>
            </button>
          `).join("")}
        </div>
        <div class="path-destination">المدرسة</div>
        <div class="path-route" aria-label="قطع الطريق: ${pathSteps} من ٣">
          ${[0, 1, 2].map(index => `<span class="${index < pathSteps ? "done" : ""}">${index < pathSteps ? "✓" : "·"}</span>`).join("")}
        </div>
      </div>
    `;

    document.querySelectorAll(".path-tile").forEach(tile => {
      tile.addEventListener("click", () => {
        if (tile.dataset.accessible !== "true") {
          gameFeedback.textContent = "جرّب الطريق المنحدر، فهو أسهل لأصدقائنا!";
          return;
        }

        tile.classList.add("accessible");
        tile.disabled = true;
        pathSteps++;
        gameFeedback.textContent = "أحسنت! صار الطريق أسهل.";

        if (pathSteps === 3) {
          nextChallenge("وصل صديقنا إلى المدرسة! ⭐");
        } else {
          window.setTimeout(showPathChoices, 500);
        }
      });
    });
  }

  showPathChoices();
}

function setupMemory() {
  document.getElementById("gameTitle").textContent = "أزواج المساعدة";
  document.getElementById("gameInstruction").textContent = "اختر الأزواج المتشابهة";
  const cards = ["🤝", "📚", "🤝", "🎨", "📚", "🎨"];
  gameBoard.innerHTML = `<div class="memory-game">${cards.map((icon, index) =>
    `<button class="memory-card" type="button" data-icon="${icon}" data-index="${index}" aria-label="بطاقة">${icon === "🤝" ? "?" : icon === "📚" ? "?" : "?"}</button>`
  ).join("")}</div>`;

  let open = [];
  let matches = 0;
  let locked = false;
  document.querySelectorAll(".memory-card").forEach(card => {
    card.addEventListener("click", () => {
      if (locked || card.classList.contains("open") || card.classList.contains("matched")) return;
      card.classList.add("open");
      card.textContent = card.dataset.icon;
      open.push(card);
      if (open.length !== 2) return;
      locked = true;
      if (open[0].dataset.icon === open[1].dataset.icon) {
        window.setTimeout(() => {
          open.forEach(item => item.classList.add("matched"));
          open = [];
          locked = false;
          matches++;
          if (matches === 3) nextChallenge();
        }, 350);
      } else {
        window.setTimeout(() => {
          open.forEach(item => {
            item.classList.remove("open");
            item.textContent = "?";
          });
          open = [];
          locked = false;
          gameFeedback.textContent = "الصورتان مختلفتان، جرّب مرة أخرى!";
        }, 650);
      }
    });
  });
}

function setupFriends() {
  document.getElementById("gameTitle").textContent = "مرحبًا بالجميع";
  document.getElementById("gameInstruction").textContent = "اضغط على الأصدقاء الأربعة";
  gameBoard.innerHTML = `
    <div class="friends-game">
      <button class="friend-card" type="button"><span>👧</span><strong>نور</strong></button>
      <button class="friend-card" type="button"><span>👦</span><strong>سليم</strong></button>
      <button class="friend-card" type="button"><span>🧒</span><strong>ليان</strong></button>
      <button class="friend-card" type="button"><span>♿</span><strong>فهد</strong></button>
    </div>
  `;
  let selected = 0;
  document.querySelectorAll(".friend-card").forEach(card => {
    card.addEventListener("click", () => {
      if (card.classList.contains("selected")) return;
      card.classList.add("selected");
      selected++;
      gameFeedback.textContent = `مرحبا يا صديق ${"١٢٣٤"[selected - 1]}!`;
      if (selected === 4) nextChallenge();
    });
  });
}

document.getElementById("againButton").addEventListener("click", () => {
  stars = 0;
  starCount.textContent = "٠";
  currentChallenge = 0;
  showScreen(document.getElementById("introScreen"));
});

const certificateDialog = document.getElementById("certificateDialog");
const participantName = document.getElementById("participantName");
const nameError = document.getElementById("nameError");

document.getElementById("certificateButton").addEventListener("click", () => {
  participantName.value = "";
  nameError.textContent = "";
  certificateDialog.showModal();
});

document.getElementById("downloadCertificate").addEventListener("click", () => {
  const name = participantName.value.trim();
  if (!name) {
    nameError.textContent = "اكتب اسمك أولًا";
    participantName.focus();
    return;
  }
  const certificateWindow = window.open("", "_blank");
  if (!certificateWindow) {
    nameError.textContent = "تعذر فتح الشهادة. اسمح بالنوافذ المنبثقة ثم حاول مرة أخرى.";
    return;
  }
  generateCertificate(name, certificateWindow);
});

function generateCertificate(name, certificateWindow) {
  const canvas = document.getElementById("certificateCanvas");
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fbfaf6";
  ctx.fillRect(0, 0, 1400, 990);
  ctx.strokeStyle = "#6954b8";
  ctx.lineWidth = 18;
  ctx.strokeRect(45, 45, 1310, 900);
  ctx.strokeStyle = "#ffe96b";
  ctx.lineWidth = 7;
  ctx.strokeRect(72, 72, 1256, 846);

  ctx.fillStyle = "#6954b8";
  ctx.beginPath();
  ctx.arc(700, 190, 88, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffe96b";
  ctx.textAlign = "center";
  ctx.font = "900 72px Tahoma";
  ctx.fillText("★", 700, 214);

  ctx.fillStyle = "#332d48";
  ctx.font = "900 78px Tahoma";
  ctx.fillText("شهادة بطل الشمولية", 700, 390);
  ctx.fillStyle = "#77718a";
  ctx.font = "38px Tahoma";
  ctx.fillText("تشهد هذه الشهادة بأن", 700, 465);
  ctx.fillStyle = "#6954b8";
  ctx.font = "900 68px Tahoma";
  ctx.fillText(name, 700, 555);
  ctx.fillStyle = "#332d48";
  ctx.font = "38px Tahoma";
  ctx.fillText("أكمل مغامرة اليوم العالمي للإعاقة", 700, 635);
  ctx.fillStyle = "#6954b8";
  ctx.font = "34px Tahoma";
  ctx.fillText("بإشراف المعلمة ثامرة الثقفي", 700, 750);
  ctx.fillText("٣ ديسمبر", 700, 820);

  canvas.toBlob(blob => {
    if (!blob) {
      certificateWindow.close();
      nameError.textContent = "تعذر إنشاء الشهادة. حاول مرة أخرى.";
      return;
    }

    const certificateUrl = URL.createObjectURL(blob);
    const safeName = name.replace(/[\\/:*?"<>|]/g, "-");
    const escapedName = name.replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[character]);
    const document = certificateWindow.document;
    document.open();
    document.write(`<!doctype html>
      <html lang="ar" dir="rtl">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>شهادة ${escapedName}</title>
          <style>
            body { margin: 0; padding: 24px; background: #f3f1f8; color: #332d48; font: 16px Arial, sans-serif; text-align: center; }
            main { max-width: 1000px; margin: 0 auto; }
            img { display: block; width: 100%; height: auto; margin: 24px auto; box-shadow: 0 8px 32px #332d4830; }
            a { display: inline-block; padding: 12px 24px; border-radius: 12px; background: #6954b8; color: white; font-weight: bold; text-decoration: none; }
          </style>
        </head>
        <body>
          <main>
            <h1>شهادتك يا ${escapedName}</h1>
            <a id="saveCertificate">حفظ الشهادة</a>
            <img id="certificateImage" alt="شهادة ${escapedName}">
          </main>
        </body>
      </html>`);
    document.close();
    document.getElementById("certificateImage").src = certificateUrl;
    const saveLink = document.getElementById("saveCertificate");
    saveLink.href = certificateUrl;
    saveLink.download = `شهادة-${safeName}.png`;
    certificateWindow.addEventListener("pagehide", () => URL.revokeObjectURL(certificateUrl), { once: true });
    certificateDialog.close();
  }, "image/png");
}
