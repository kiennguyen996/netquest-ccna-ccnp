const STORAGE_KEY = "netquest_ccna_ccnp_v1";

const DEFAULT_STATE = {
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  track: "ccna",
  completedDays: { ccna: [], ccna_ccnp: [] },
  solvedCli: [],
  fcMastered: [],
  completedLectures: []
};

let state = loadState();
let activeWeek = "all";

// ---------- Persistence & HUD ----------
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function addXp(amount) {
  state.xp += amount;
  const today = new Date().toISOString().slice(0, 10);
  if (state.lastStudyDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak = state.lastStudyDate === yesterday ? state.streak + 1 : 1;
    state.lastStudyDate = today;
  }
  saveState();
  renderHud();
}

function getRank(level) {
  if (level >= 15) return "CCNP Architect";
  if (level >= 10) return "CCNA Certified";
  if (level >= 5) return "Junior NetEng";
  if (level >= 2) return "Packet Apprentice";
  return "Trainee";
}

function renderHud() {
  const level = Math.floor(state.xp / 100) + 1;
  const pct = state.xp % 100;
  document.getElementById("xpLabel").textContent = `${state.xp} XP`;
  document.getElementById("levelLabel").textContent = `Lv. ${level}`;
  document.getElementById("xpProgress").style.width = `${pct}%`;
  document.getElementById("playerRank").textContent = getRank(level);
  document.getElementById("streakPill").textContent = `🔥 ${state.streak} ngày`;
  document.getElementById("trackSelect").value = state.track;
  document.getElementById("cliSolvedCount").textContent = state.solvedCli.length;
  const lecCountEl = document.getElementById("lecCompletedCount");
  if (lecCountEl && typeof LECTURES_80_20 !== "undefined") {
    lecCountEl.textContent = `${state.completedLectures.length}/${LECTURES_80_20.length}`;
  }
}

// ---------- Navigation ----------
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("trackSelect").addEventListener("change", (e) => {
  state.track = e.target.value;
  saveState();
  renderRoadmap();
});

document.getElementById("resetProgressBtn").addEventListener("click", () => {
  if (confirm("Bạn có chắc muốn đặt lại toàn bộ XP, streak và tiến độ không?")) {
    state = structuredClone(DEFAULT_STATE);
    saveState();
    renderHud();
    renderRoadmap();
    renderCliMissions();
    initFlashcards();
  }
});

// ---------- 1. Roadmap ----------
function renderRoadmap() {
  const list = ROADMAPS[state.track];
  const doneList = state.completedDays[state.track] || [];
  const totalWeeks = Math.max(...list.map((d) => d.week));

  document.getElementById("completedDaysCount").textContent = `${doneList.length}/${list.length}`;
  document.getElementById("completionPct").textContent = `${Math.round((doneList.length / list.length) * 100)}%`;

  const banner = document.getElementById("realityBanner");
  banner.innerHTML =
    state.track === "ccna"
      ? `💡 <strong>Mục tiêu CCNA 60 ngày:</strong> Chỉ cần <strong>45–60 phút/ngày</strong> (1 bài Roadmap + 5 phút Subnetting + 1–2 bài CLI) là hoàn toàn khả thi để tốt nghiệp CCNA.`
      : `⚡ <strong>Mục tiêu CCNA + CCNP 60 ngày (Cường độ cao):</strong> Bạn cần <strong>2–3 giờ/ngày</strong>, hoàn thành CCNA cốt lõi trong 14 ngày đầu rồi chuyển sang CCNP ENCOR từ ngày 15.`;

  const filterEl = document.getElementById("weekFilter");
  filterEl.innerHTML = `<button class="chip ${activeWeek === "all" ? "active" : ""}" data-w="all">Tất cả</button>`;
  for (let w = 1; w <= totalWeeks; w++) {
    filterEl.innerHTML += `<button class="chip ${activeWeek == w ? "active" : ""}" data-w="${w}">Tuần ${w}</button>`;
  }
  filterEl.querySelectorAll(".chip").forEach((c) => {
    c.addEventListener("click", () => {
      activeWeek = c.dataset.w;
      renderRoadmap();
    });
  });

  const grid = document.getElementById("roadmapGrid");
  const filtered = activeWeek === "all" ? list : list.filter((d) => d.week == activeWeek);

  grid.innerHTML = filtered
    .map((item) => {
      const isDone = doneList.includes(item.day);
      return `
        <div class="day-card ${isDone ? "done" : ""}">
          <div class="day-head">
            <span class="day-num">Ngày ${item.day} • Tuần ${item.week}</span>
            <span class="tag">${item.tag}</span>
          </div>
          <h4>${item.title}</h4>
          <p>${item.task}</p>
          <button class="day-check-btn" data-day="${item.day}">
            ${isDone ? "✓ Đã hoàn thành (+30 XP)" : "Đánh dấu hoàn thành"}
          </button>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".day-check-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dayNum = Number(btn.dataset.day);
      const arr = state.completedDays[state.track];
      if (arr.includes(dayNum)) {
        state.completedDays[state.track] = arr.filter((x) => x !== dayNum);
      } else {
        arr.push(dayNum);
        addXp(30);
      }
      saveState();
      renderRoadmap();
    });
  });
}

// ---------- 2. Subnetting Arena ----------
let currentSubnet = null;
let subnetScore = 0;
let subnetCombo = 1;
let blitzTimer = null;
let blitzSeconds = 0;

function intToIp(num) {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
}

function generateSubnetQuestion() {
  const cidrs = [24, 25, 26, 27, 28, 29, 30];
  const cidr = cidrs[Math.floor(Math.random() * cidrs.length)];
  const oct1 = [10, 172, 192][Math.floor(Math.random() * 3)];
  const oct2 = oct1 === 192 ? 168 : oct1 === 172 ? 16 + Math.floor(Math.random() * 16) : Math.floor(Math.random() * 255);
  const oct3 = Math.floor(Math.random() * 255);
  const oct4 = 1 + Math.floor(Math.random() * 254);

  const ipInt = ((oct1 << 24) | (oct2 << 16) | (oct3 << 8) | oct4) >>> 0;
  const mask = (~((1 << (32 - cidr)) - 1)) >>> 0;
  const netInt = (ipInt & mask) >>> 0;
  const bcastInt = (netInt | (~mask >>> 0)) >>> 0;
  const hosts = Math.pow(2, 32 - cidr) - 2;
  const magic = 256 - (mask & 255);

  currentSubnet = {
    ipStr: `${oct1}.${oct2}.${oct3}.${oct4}/${cidr}`,
    cidr,
    network: intToIp(netInt),
    broadcast: intToIp(bcastInt),
    hosts,
    magic
  };

  document.getElementById("subnetQuestionText").textContent = `Tính thông số cho địa chỉ: ${currentSubnet.ipStr}`;
  document.getElementById("ansNetwork").value = "";
  document.getElementById("ansBroadcast").value = "";
  document.getElementById("ansHosts").value = "";
  document.getElementById("subnetFeedback").classList.add("hidden");
  document.getElementById("ansNetwork").focus();
}

function checkSubnetAnswer() {
  if (!currentSubnet) return;
  const net = document.getElementById("ansNetwork").value.trim();
  const bcast = document.getElementById("ansBroadcast").value.trim();
  const hosts = Number(document.getElementById("ansHosts").value.trim());

  const fb = document.getElementById("subnetFeedback");
  fb.classList.remove("hidden", "ok", "err");

  if (net === currentSubnet.network && bcast === currentSubnet.broadcast && hosts === currentSubnet.hosts) {
    const pts = 25 * subnetCombo;
    subnetScore += pts;
    subnetCombo = Math.min(subnetCombo + 1, 10);
    addXp(25);
    fb.classList.add("ok");
    fb.innerHTML = `✅ <strong>Chính xác!</strong> +${pts} điểm Arena (+25 XP). Chuẩn bị câu tiếp theo...`;
    document.getElementById("subnetScore").textContent = subnetScore;
    document.getElementById("subnetCombo").textContent = `x${subnetCombo}`;
    if (blitzSeconds > 0) setTimeout(generateSubnetQuestion, 600);
  } else {
    subnetCombo = 1;
    document.getElementById("subnetCombo").textContent = `x1`;
    fb.classList.add("err");
    fb.innerHTML = `
      ❌ <strong>Chưa đúng!</strong> Đáp án chuẩn cho <code>${currentSubnet.ipStr}</code>:<br/>
      • Network ID: <strong>${currentSubnet.network}</strong><br/>
      • Broadcast: <strong>${currentSubnet.broadcast}</strong><br/>
      • Số Host khả dụng: <strong>${currentSubnet.hosts}</strong><br/>
      • <em>Mẹo Magic Number:</em> /${currentSubnet.cidr} có bước nhảy <strong>${currentSubnet.magic}</strong> ở octet cuối.
    `;
  }
}

document.getElementById("newSubnetBtn").addEventListener("click", () => {
  clearInterval(blitzTimer);
  blitzSeconds = 0;
  document.getElementById("subnetTimer").textContent = "--";
  generateSubnetQuestion();
});

document.getElementById("startBlitzBtn").addEventListener("click", () => {
  clearInterval(blitzTimer);
  subnetScore = 0;
  subnetCombo = 1;
  blitzSeconds = 60;
  document.getElementById("subnetScore").textContent = "0";
  document.getElementById("subnetCombo").textContent = "x1";
  document.getElementById("subnetTimer").textContent = "60s";
  generateSubnetQuestion();

  blitzTimer = setInterval(() => {
    blitzSeconds--;
    document.getElementById("subnetTimer").textContent = `${blitzSeconds}s`;
    if (blitzSeconds <= 0) {
      clearInterval(blitzTimer);
      const fb = document.getElementById("subnetFeedback");
      fb.classList.remove("hidden", "err");
      fb.classList.add("ok");
      fb.innerHTML = `⏱️ <strong>Hết giờ!</strong> Tổng điểm Blitz của bạn: <strong>${subnetScore}</strong>.`;
    }
  }, 1000);
});

document.getElementById("checkSubnetBtn").addEventListener("click", checkSubnetAnswer);

// ---------- 3. Cisco IOS CLI Simulator ----------
let activeMission = CLI_MISSIONS[0];
let missionStepIdx = 0;

function renderCliMissions() {
  const container = document.getElementById("cliMissionList");
  container.innerHTML = CLI_MISSIONS.map((m) => {
    const solved = state.solvedCli.includes(m.id);
    const active = activeMission.id === m.id;
    return `<button class="mission-item ${active ? "active" : ""} ${solved ? "solved" : ""}" data-id="${m.id}">[${m.tag}] ${m.title}</button>`;
  }).join("");

  container.querySelectorAll(".mission-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMission = CLI_MISSIONS.find((m) => m.id === btn.dataset.id);
      resetCliLab();
      renderCliMissions();
    });
  });
}

function appendTerm(text, cls = "info") {
  const out = document.getElementById("terminalOutput");
  const div = document.createElement("div");
  div.className = `term-line ${cls}`;
  div.textContent = text;
  out.appendChild(div);
  out.scrollTop = out.scrollHeight;
}

function resetCliLab() {
  missionStepIdx = 0;
  document.getElementById("cliTag").textContent = activeMission.tag;
  document.getElementById("cliTitle").textContent = activeMission.title;
  document.getElementById("cliDesc").textContent = activeMission.desc;
  document.getElementById("cliHintBox").textContent = activeMission.hint;
  document.getElementById("cliHintBox").classList.add("hidden");
  document.getElementById("terminalOutput").innerHTML = "";
  appendTerm(`--- Bắt đầu Lab: ${activeMission.title} ---`, "info");
  appendTerm(`Gõ '?' để xem gợi ý lệnh ở bước hiện tại.`, "info");
  document.getElementById("termPrompt").textContent = activeMission.steps[0].prompt;
}

document.getElementById("cliHintBtn").addEventListener("click", () => {
  document.getElementById("cliHintBox").classList.toggle("hidden");
});

document.getElementById("cliResetBtn").addEventListener("click", resetCliLab);

document.getElementById("termInput").addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const raw = e.target.value.trim();
  e.target.value = "";
  if (!raw) return;

  const promptEl = document.getElementById("termPrompt");
  appendTerm(`${promptEl.textContent} ${raw}`, "cmd");

  if (missionStepIdx >= activeMission.steps.length) {
    appendTerm("Lab đã hoàn thành! Hãy chọn lab khác hoặc nhấn 'Làm lại'.", "success");
    return;
  }

  const step = activeMission.steps[missionStepIdx];
  if (raw === "?") {
    appendTerm(`Gợi ý lệnh hợp lệ: ${step.expect.join("  |  ")}`, "info");
    return;
  }

  const normalized = raw.toLowerCase().replace(/\s+/g, " ");
  const matched = step.expect.some((exp) => exp.toLowerCase() === normalized);

  if (matched) {
    if (step.reply) appendTerm(step.reply, missionStepIdx === activeMission.steps.length - 1 ? "success" : "info");
    promptEl.textContent = step.nextPrompt;
    missionStepIdx++;
    if (missionStepIdx === activeMission.steps.length) {
      if (!state.solvedCli.includes(activeMission.id)) {
        state.solvedCli.push(activeMission.id);
        addXp(40);
        renderCliMissions();
      }
      appendTerm("🎉 Chúc mừng! Bạn đã hoàn thành toàn bộ lab (+40 XP).", "success");
    }
  } else {
    appendTerm("% Invalid input detected at '^' marker. (Gõ '?' để xem lệnh đúng)", "err");
  }
});

// ---------- 4. Flashcards ----------
let fcQueue = [];
let fcFilter = "all";

function initFlashcards() {
  fcQueue = FLASHCARDS.filter((c) => fcFilter === "all" || c.cat === fcFilter);
  renderCurrentCard();
}

function renderCurrentCard() {
  const cardEl = document.getElementById("flashcardEl");
  cardEl.classList.remove("flipped");
  document.getElementById("fcRemaining").textContent = fcQueue.length;

  if (fcQueue.length === 0) {
    document.getElementById("fcCategory").textContent = "Xong!";
    document.getElementById("fcFrontText").textContent = "🎉 Bạn đã ôn hết bộ thẻ này!";
    document.getElementById("fcBackText").textContent = "Chọn bộ lọc khác hoặc quay lại sau để ôn tập.";
    document.getElementById("fcExtraCode").classList.add("hidden");
    return;
  }

  const card = fcQueue[0];
  document.getElementById("fcCategory").textContent = card.cat;
  document.getElementById("fcFrontText").textContent = card.q;
  document.getElementById("fcBackText").textContent = card.a;
  const codeEl = document.getElementById("fcExtraCode");
  if (card.code) {
    codeEl.textContent = card.code;
    codeEl.classList.remove("hidden");
  } else {
    codeEl.classList.add("hidden");
  }
}

document.getElementById("flashcardEl").addEventListener("click", () => {
  document.getElementById("flashcardEl").classList.toggle("flipped");
});

document.querySelectorAll(".fc-filter-row .chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".fc-filter-row .chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    fcFilter = chip.dataset.fc;
    initFlashcards();
  });
});

document.querySelectorAll(".btn-rate").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (fcQueue.length === 0) return;
    const current = fcQueue.shift();
    const rate = btn.dataset.rate;
    if (rate === "hard") {
      fcQueue.splice(Math.min(2, fcQueue.length), 0, current);
    } else if (rate === "good") {
      addXp(15);
    } else if (rate === "easy") {
      addXp(20);
    }
    renderCurrentCard();
  });
});

// ---------- 5. Boss Battle Quiz ----------
let playerHp = 100;
let bossHp = 100;
let bossDeck = [];
let currentBossQ = null;

function startBossBattle() {
  playerHp = 100;
  bossHp = 100;
  bossDeck = [...BOSS_QUESTIONS].sort(() => Math.random() - 0.5);
  updateBossHp();
  nextBossQuestion();
}

function updateBossHp() {
  document.getElementById("playerHpText").textContent = `${playerHp}/100`;
  document.getElementById("bossHpText").textContent = `${bossHp}/100`;
  document.getElementById("playerHpBar").style.width = `${playerHp}%`;
  document.getElementById("bossHpBar").style.width = `${bossHp}%`;
}

function nextBossQuestion() {
  const fb = document.getElementById("bossFeedback");
  fb.classList.add("hidden");

  if (bossHp <= 0) {
    document.getElementById("bossQText").textContent = "🏆 CHIẾN THẮNG! Bạn đã hạ gục Exam Boss (+80 XP)!";
    document.getElementById("bossOptions").innerHTML = "";
    addXp(80);
    return;
  }
  if (playerHp <= 0) {
    document.getElementById("bossQText").textContent = "💀 Bạn đã kiệt sức! Hãy ôn lại Flashcards rồi khiêu chiến lại.";
    document.getElementById("bossOptions").innerHTML = "";
    return;
  }

  if (bossDeck.length === 0) {
    bossDeck = [...BOSS_QUESTIONS].sort(() => Math.random() - 0.5);
  }
  currentBossQ = bossDeck.pop();
  document.getElementById("bossQTag").textContent = currentBossQ.tag;
  document.getElementById("bossQText").textContent = currentBossQ.q;

  const optsEl = document.getElementById("bossOptions");
  optsEl.innerHTML = currentBossQ.options
    .map((opt, idx) => `<button class="boss-opt-btn" data-idx="${idx}">${String.fromCharCode(65 + idx)}. ${opt}</button>`)
    .join("");

  optsEl.querySelectorAll(".boss-opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => handleBossAnswer(Number(btn.dataset.idx)));
  });
}

function handleBossAnswer(chosenIdx) {
  const fb = document.getElementById("bossFeedback");
  fb.classList.remove("hidden", "ok", "err");

  document.querySelectorAll(".boss-opt-btn").forEach((b) => (b.disabled = true));

  if (chosenIdx === currentBossQ.answer) {
    bossHp = Math.max(0, bossHp - 25);
    fb.classList.add("ok");
    fb.innerHTML = `⚔️ <strong>Chí mạng! Boss mất 25 HP.</strong><br/>${currentBossQ.explain}`;
  } else {
    playerHp = Math.max(0, playerHp - 25);
    fb.classList.add("err");
    fb.innerHTML = `💥 <strong>Bạn dính đòn! Mất 25 HP.</strong><br/>Đáp án đúng là <strong>${String.fromCharCode(65 + currentBossQ.answer)}</strong>. ${currentBossQ.explain}`;
  }
  updateBossHp();
  setTimeout(nextBossQuestion, 2200);
}

document.getElementById("restartBossBtn").addEventListener("click", startBossBattle);

// ---------- 6. 80/20 Video Lecture Player ----------
let activeLectureIdx = 0;
let activeSlideIdx = 0;
let isLecturePlaying = false;
let fallbackSlideTimer = null;

function stopLectureSpeech() {
  isLecturePlaying = false;
  clearTimeout(fallbackSlideTimer);
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  const playBtn = document.getElementById("lecPlayBtn");
  if (playBtn) playBtn.textContent = "▶ Phát bài giảng";
}

function renderLectureModules() {
  const listEl = document.getElementById("lectureModuleList");
  if (!listEl || typeof LECTURES_80_20 === "undefined") return;

  listEl.innerHTML = LECTURES_80_20.map((lec, idx) => {
    const solved = state.completedLectures.includes(lec.id);
    const active = idx === activeLectureIdx;
    return `<button class="mission-item ${active ? "active" : ""} ${solved ? "solved" : ""}" data-idx="${idx}">${lec.title}</button>`;
  }).join("");

  listEl.querySelectorAll(".mission-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      stopLectureSpeech();
      activeLectureIdx = Number(btn.dataset.idx);
      activeSlideIdx = 0;
      renderLectureModules();
      renderCurrentSlide();
    });
  });
}

function renderCurrentSlide() {
  const lec = LECTURES_80_20[activeLectureIdx];
  const slide = lec.slides[activeSlideIdx];
  const total = lec.slides.length;

  document.getElementById("lecTag").textContent = lec.tag;
  document.getElementById("lecTitle").textContent = lec.title;
  document.getElementById("lecSummary").textContent = lec.summary;
  document.getElementById("lecSlideCounter").textContent = `Slide ${activeSlideIdx + 1} / ${total}`;
  document.getElementById("slideHeading").textContent = slide.heading;
  document.getElementById("slideBullets").innerHTML = slide.bullets.map((b) => `<li>${b}</li>`).join("");
  document.getElementById("slideDiagram").textContent = slide.diagram;
  document.getElementById("slideNarration").textContent = slide.narration;
  document.getElementById("lecProgressFill").style.width = `${((activeSlideIdx + 1) / total) * 100}%`;
}

function playCurrentSlide() {
  const lec = LECTURES_80_20[activeLectureIdx];
  const slide = lec.slides[activeSlideIdx];
  isLecturePlaying = true;
  document.getElementById("lecPlayBtn").textContent = "⏸ Tạm dừng";

  const advance = () => {
    if (!isLecturePlaying) return;
    if (activeSlideIdx < lec.slides.length - 1) {
      activeSlideIdx++;
      renderCurrentSlide();
      playCurrentSlide();
    } else {
      stopLectureSpeech();
    }
  };

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(slide.narration);
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().includes("vi"));
    if (viVoice) utter.voice = viVoice;
    utter.lang = "vi-VN";
    utter.rate = Number(document.getElementById("lecSpeedSelect").value) || 1;
    utter.onend = advance;
    utter.onerror = () => {
      fallbackSlideTimer = setTimeout(advance, 8000);
    };
    window.speechSynthesis.speak(utter);
  } else {
    fallbackSlideTimer = setTimeout(advance, 8000);
  }
}

document.getElementById("lecPlayBtn").addEventListener("click", () => {
  if (isLecturePlaying) {
    stopLectureSpeech();
  } else {
    playCurrentSlide();
  }
});

document.getElementById("lecPrevBtn").addEventListener("click", () => {
  const wasPlaying = isLecturePlaying;
  stopLectureSpeech();
  if (activeSlideIdx > 0) activeSlideIdx--;
  renderCurrentSlide();
  if (wasPlaying) playCurrentSlide();
});

document.getElementById("lecNextBtn").addEventListener("click", () => {
  const wasPlaying = isLecturePlaying;
  stopLectureSpeech();
  const max = LECTURES_80_20[activeLectureIdx].slides.length - 1;
  if (activeSlideIdx < max) activeSlideIdx++;
  renderCurrentSlide();
  if (wasPlaying) playCurrentSlide();
});

document.getElementById("lecCompleteBtn").addEventListener("click", () => {
  const lec = LECTURES_80_20[activeLectureIdx];
  if (!state.completedLectures.includes(lec.id)) {
    state.completedLectures.push(lec.id);
    addXp(35);
    renderLectureModules();
  }
});

// ---------- Init ----------
renderHud();
renderRoadmap();
renderCliMissions();
resetCliLab();
initFlashcards();
startBossBattle();
renderLectureModules();
renderCurrentSlide();
