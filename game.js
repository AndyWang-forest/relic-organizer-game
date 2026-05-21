const cases = [
  {
    tag: "雨夜失物柜 01",
    title: "未寄出的蓝色包裹",
    intro: "一只便利店失物箱被送到档案室。箱子里没有身份证，只有五件东西和一张被雨水泡开的快递单。",
    owner: "搬走的姐姐",
    items: [
      { icon: "📦", name: "蓝色包裹", clue: "快递单被撕掉了门牌号，只剩收件人姓氏和一行手写的“别再退回”。", zone: "return" },
      { icon: "🎧", name: "旧耳机", clue: "耳机里卡着一段练歌录音，背景有同一座天桥下的雨声。", zone: "person" },
      { icon: "🎫", name: "车站票根", clue: "票根日期比包裹寄出日晚一天，目的地是临海小城。", zone: "timeline" },
      { icon: "🧵", name: "红线手环", clue: "手环内侧刻着两个名字，后一个名字被反复磨掉。", zone: "person" },
      { icon: "📝", name: "退件便签", clue: "便签上写着“她已经不住这里”，笔迹却和包裹备注相同。", zone: "timeline" },
    ],
    choices: ["搬走的姐姐", "便利店店员", "匿名寄件人"],
    success: "你把包裹寄往临海。三天后，档案室收到一张明信片：有人终于承认，离开不是失踪，只是需要被允许。",
    fail: "包裹被退回失物柜。雨季结束后，里面的录音再也播放不出最后一句。",
  },
  {
    tag: "雨夜失物柜 02",
    title: "鼓手的碎裂节拍器",
    intro: "地下乐队解散的夜里，鼓手把一只纸箱留在后门。纸箱被转交过四个人，每个人都说自己不是收件人。",
    owner: "主唱阿眠",
    items: [
      { icon: "🥁", name: "裂开的鼓棒", clue: "鼓棒断口很新，木纹里沾着舞台银粉。", zone: "timeline" },
      { icon: "⏱️", name: "节拍器", clue: "节拍器停在 92 BPM，和乐队最后一首歌的速度一致。", zone: "return" },
      { icon: "📼", name: "排练磁带", clue: "磁带标签写着“给阿眠，不要公开”。", zone: "person" },
      { icon: "🌂", name: "黑伞", clue: "伞柄里塞着一张欠款收据，收款人不是鼓手。", zone: "person" },
      { icon: "🪙", name: "游戏币", clue: "游戏币来自演出场地隔壁的旧街机厅，日期是解散前一晚。", zone: "timeline" },
    ],
    choices: ["主唱阿眠", "场地方老板", "街机厅老板"],
    success: "你把磁带和节拍器交给阿眠。她没有复出，只是在深夜上传了那首未完成的歌。",
    fail: "物品被错交给场地方。几周后，一首相似的旋律出现在广告里，没人再提那支乐队。",
  },
  {
    tag: "雨夜失物柜 03",
    title: "无人认领的相机",
    intro: "旧相机来自拆迁前的照相馆。它还能开机，存储卡里只有七张空街照片，全部拍摄于同一分钟。",
    owner: "照相馆学徒",
    items: [
      { icon: "📷", name: "旧相机", clue: "相机时间被手动调慢了十分钟，镜头边缘有新鲜划痕。", zone: "return" },
      { icon: "🖼️", name: "空街照片", clue: "七张照片里只有霓虹招牌亮灭不同，像在记录某个暗号。", zone: "timeline" },
      { icon: "🔑", name: "铜钥匙", clue: "钥匙齿口很旧，却能打开照相馆后门的新锁。", zone: "return" },
      { icon: "🧾", name: "冲印小票", clue: "小票付款人是照相馆师傅，取件人却写着学徒的小名。", zone: "person" },
      { icon: "🕯️", name: "白蜡烛", clue: "蜡烛底部压着一枚毕业胸针，年份是照相馆停业那年。", zone: "person" },
    ],
    choices: ["照相馆学徒", "拆迁队负责人", "路过的摄影师"],
    success: "学徒取回相机后，把七张空街照贴在新店门口。老街没有回来，但有人记住了它最后一次亮灯。",
    fail: "相机被交给了路人。照片很快被删掉，旧街只剩地图上一个被改名的站点。",
  },
];

const zoneNames = {
  timeline: "时间线",
  person: "人物线索",
  return: "归还箱",
};

const state = {
  caseIndex: 0,
  selectedItem: null,
  selectedChoice: null,
  placed: {},
  log: [],
};

const el = {
  caseIndex: document.querySelector("#caseIndex"),
  caseTag: document.querySelector("#caseTag"),
  caseTitle: document.querySelector("#caseTitle"),
  caseIntro: document.querySelector("#caseIntro"),
  meterFill: document.querySelector("#meterFill"),
  meterText: document.querySelector("#meterText"),
  itemsGrid: document.querySelector("#itemsGrid"),
  selectedHint: document.querySelector("#selectedHint"),
  clueLog: document.querySelector("#clueLog"),
  choices: document.querySelector("#choices"),
  submitBtn: document.querySelector("#submitBtn"),
  resultTitle: document.querySelector("#resultTitle"),
  resultText: document.querySelector("#resultText"),
  resetBtn: document.querySelector("#resetBtn"),
  counts: {
    timeline: document.querySelector("#timelineCount"),
    person: document.querySelector("#personCount"),
    return: document.querySelector("#returnCount"),
  },
};

function currentCase() {
  return cases[state.caseIndex];
}

function load() {
  const demoState = new URLSearchParams(window.location.search).get("store_state");
  if (demoState) {
    applyDemoState(demoState);
    render();
    return;
  }
  const saved = localStorage.getItem("relic-organizer-save-v1");
  if (saved) {
    try {
      Object.assign(state, JSON.parse(saved));
    } catch {
      reset();
    }
  }
  render();
}

function applyDemoState(demoState) {
  state.caseIndex = demoState === "result" ? 1 : 0;
  state.selectedItem = null;
  state.selectedChoice = null;
  state.placed = {};
  state.log = [];

  const data = currentCase();
  if (demoState === "core" || demoState === "result") {
    const count = demoState === "core" ? 3 : data.items.length;
    data.items.slice(0, count).forEach((item) => {
      state.placed[item.name] = { zone: item.zone, correct: true };
      state.log.unshift({
        text: `${item.name} 放入「${zoneNames[item.zone]}」：${item.clue}`,
        correct: true,
      });
    });
  }
  if (demoState === "result") {
    state.selectedChoice = data.owner;
  }
}

function save() {
  localStorage.setItem("relic-organizer-save-v1", JSON.stringify(state));
}

function reset() {
  state.caseIndex = 0;
  state.selectedItem = null;
  state.selectedChoice = null;
  state.placed = {};
  state.log = [];
  save();
  render();
}

function startCase(index) {
  state.caseIndex = index;
  state.selectedItem = null;
  state.selectedChoice = null;
  state.placed = {};
  state.log = [];
  save();
  render();
}

function placedCount() {
  return Object.keys(state.placed).length;
}

function selectItem(index) {
  const item = currentCase().items[index];
  if (state.placed[item.name]) return;
  state.selectedItem = index;
  save();
  render();
}

function placeSelected(zone) {
  if (state.selectedItem === null) return;
  const item = currentCase().items[state.selectedItem];
  const correct = item.zone === zone;
  state.placed[item.name] = { zone, correct };
  state.log.unshift({
    text: `${item.name} 放入「${zoneNames[zone]}」：${item.clue}`,
    correct,
  });
  state.selectedItem = null;
  save();
  render();
}

function chooseOwner(owner) {
  state.selectedChoice = owner;
  save();
  render();
}

function submitDecision() {
  const data = currentCase();
  const sorted = placedCount();
  if (sorted < data.items.length || !state.selectedChoice) return;
  const correctItems = Object.values(state.placed).filter((item) => item.correct).length;
  const solved = state.selectedChoice === data.owner && correctItems >= 3;
  el.resultTitle.textContent = solved ? "归还成功" : "归还偏离";
  el.resultText.textContent = solved ? data.success : data.fail;
  if (state.caseIndex < cases.length - 1) {
    el.submitBtn.textContent = "接待下一箱遗物";
    el.submitBtn.disabled = false;
    el.submitBtn.onclick = () => startCase(state.caseIndex + 1);
  } else {
    el.submitBtn.textContent = "重新整理档案室";
    el.submitBtn.disabled = false;
    el.submitBtn.onclick = reset;
  }
}

function render() {
  const data = currentCase();
  const total = data.items.length;
  const sorted = placedCount();
  const percent = Math.round((sorted / total) * 100);

  el.caseIndex.textContent = `${state.caseIndex + 1}/${cases.length}`;
  el.caseTag.textContent = data.tag;
  el.caseTitle.textContent = data.title;
  el.caseIntro.textContent = data.intro;
  el.meterFill.style.width = `${percent}%`;
  el.meterText.textContent = `整理 ${sorted}/${total} 件遗物`;

  el.itemsGrid.innerHTML = data.items
    .map((item, index) => {
      const placed = state.placed[item.name];
      const selected = state.selectedItem === index;
      return `
        <button class="item-card ${placed ? "done" : ""}" type="button" data-item="${index}" aria-pressed="${selected}">
          <span class="item-icon">${item.icon}</span>
          <strong>${item.name}</strong>
          <small>${placed ? `已放入：${zoneNames[placed.zone]}` : "等待整理"}</small>
        </button>
      `;
    })
    .join("");

  el.itemsGrid.querySelectorAll("[data-item]").forEach((button) => {
    button.addEventListener("click", () => selectItem(Number(button.dataset.item)));
  });

  for (const zone of Object.keys(zoneNames)) {
    el.counts[zone].textContent = Object.values(state.placed).filter((item) => item.zone === zone).length;
  }

  document.querySelectorAll(".drop-zone").forEach((zone) => {
    zone.classList.toggle("ready", state.selectedItem !== null);
    zone.onclick = () => placeSelected(zone.dataset.zone);
  });

  el.selectedHint.textContent =
    state.selectedItem === null ? "尚未选择遗物" : `已选择：${data.items[state.selectedItem].name}`;

  el.clueLog.innerHTML = state.log.length
    ? state.log.map((entry) => `<div class="clue">${entry.text}</div>`).join("")
    : `<div class="clue">档案桌空着。先从遗物箱里选一件东西。</div>`;

  el.choices.innerHTML = data.choices
    .map((choice) => `<button class="choice" type="button" data-choice="${choice}" aria-pressed="${state.selectedChoice === choice}">${choice}</button>`)
    .join("");
  el.choices.querySelectorAll("[data-choice]").forEach((button) => {
    button.addEventListener("click", () => chooseOwner(button.dataset.choice));
  });

  el.submitBtn.textContent = "提交归还决定";
  el.submitBtn.onclick = submitDecision;
  el.submitBtn.disabled = sorted < total || !state.selectedChoice;

  if (sorted < total) {
    el.resultTitle.textContent = "整理进行中";
    el.resultText.textContent = `还剩 ${total - sorted} 件遗物。先把东西放进合适的区域，再判断该归还给谁。`;
  } else if (!state.selectedChoice) {
    el.resultTitle.textContent = "等待归还对象";
    el.resultText.textContent = "线索已经摆上桌面。现在决定它们应该回到谁手里。";
  } else {
    el.resultTitle.textContent = "可以结案";
    el.resultText.textContent = `你选择归还给「${state.selectedChoice}」。提交后这箱遗物会被封档。`;
  }
}

el.resetBtn.addEventListener("click", reset);
load();
