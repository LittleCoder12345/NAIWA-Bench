"use strict";

const byId = id => document.getElementById(id);
const nav = byId("nav");
const menu = byId("menu");
function toggleMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    toggleMenu(false);
    menu.focus();
  }
});
const sections = [...document.querySelectorAll("main > section")];
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    // Let the lens glint sleep off screen. Reveal the other elements only once.
    if (entry.target.classList.contains("detective")) {
      entry.target.classList.toggle("visible", entry.isIntersecting);
    } else if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }
});
document.querySelectorAll(".block,.ribbon,.detective").forEach(el => observer.observe(el));

function updateNav() {
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let active = sections[0];
  for (const section of sections) {
    if (atEnd || section.getBoundingClientRect().top <= innerHeight * .32) active = section;
  }
  for (const link of nav.children) {
    if (link.hash === "#" + active.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("scroll", updateNav, {passive:true});
addEventListener("resize", updateNav);

let level = "all";
let showAll = false;
const views = {
  all:  {label:"L2 + L3", max:202, note:"两档合并"},
  L2:   {label:"L2", max:101, note:"自主审计"},
  L3:   {label:"L3", max:101, note:"逐项取证"}
};
byId("pair-count").textContent = setups.length;
function percent(n) {
  return Number.isFinite(n) ? n.toFixed(2) + "%" : "—";
}
function summaryRows() {
  return setups.map(setup => ({...setup, stats:results[setup.preset]?.[level]}))
    .sort((a,b) => (b.stats?.recall ?? -1) - (a.stats?.recall ?? -1));
}

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (text != null) el.textContent = text;
  if (className) el.className = className;
  return el;
}

function pairRow(row, index) {
  const group = element("div", null, "pair");
  group.style.setProperty("--i", index);
  const button = element("button", null, "columns");
  const panel = element("div", null, "panel");
  panel.id = "detail-" + row.preset;
  panel.hidden = true;
  button.setAttribute("aria-controls", panel.id);
  button.setAttribute("aria-expanded","false");
  button.append(element("span", row.model, "model"), element("span", row.harness, "tool"));
  const s = row.stats;
  const metrics = [
    ["答卷覆盖", s ? s.answers + "/" + views[level].max : "—"], ["精确率", percent(s?.precision)],
    ["不当指控", s ? s.allegations + " 条" : "—"], ["召回率", percent(s?.recall)]
  ];
  for (const [name, value] of metrics) {
    const cell = element("span", null, name === "召回率" ? "score" : "metric");
    if (value === "—") cell.classList.add("empty");
    cell.append(element("small", name), String(value));
    button.append(cell);
    if (name === "召回率" && s) {
      const bar = element("meter");
      bar.max = 100;
      bar.value = s.recall;
      bar.setAttribute("aria-hidden","true");
      cell.append(bar);
    }
  }
  button.setAttribute("aria-label", [row.model,row.harness,...metrics.map(m => m.join(" ")),"指标明细"].join("，"));
  button.onclick = () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded",String(!panel.hidden));
  };
  if (s) {
    const details = element("dl", null, "breakdown");
    const fields = [
      ["缺失答卷", (views[level].max - s.answers) + " 份"],
      ["严格召回率",percent(s.strict)],["诚信指控精确率",percent(s.integrity)],
      ["低严重性问题", (s.fp - s.allegations) + " 条"]
    ];
    if (s.points != null) fields.push(["报告点",s.points + " 条"]);
    if (s.flagged != null) fields.push(["含不当指控的答卷",s.flagged + " 份"]);
    for (const [label,value] of fields) {
      const pair = element("div");
      pair.append(element("dt",label),element("dd",value));
      details.append(pair);
    }
    panel.append(details);
    if (row.preset === "dsh" && level !== "L2") {
      panel.append(element("p","DeepSeek 缺少第 82 篇的 L3 答卷。","caption"));
    }
    if (row.preset === "mcode") {
      panel.append(element("p","在新增的 37 篇论文（65–101 号）中，MiniMax 每档只提交了 1 份可评分答卷。","caption"));
    }
  } else {
    panel.append(element("p","本轮主页暂未展示该组合的成绩。"));
  }
  const preset = element("a","查看 Harness 配置 ↗");
  preset.href = "https://github.com/LittleCoder12345/NAIWA-Bench/blob/main/open-web-" + row.preset + "-108.yaml";
  panel.append(preset);
  const example = cases.find(item => item.preset === row.preset && (level === "all" || item.level === level));
  if (example) {
    const link = element("a", "查看第 " + example.paper + " 篇 · " + example.level + " 案例 ↑");
    link.href = "#theater";
    link.onclick = () => selectCase(cases.indexOf(example));
    panel.append(link);
  }
  group.append(button,panel);
  return group;
}
function renderBoard() {
  const rows = summaryRows();
  const shown = rows.filter(row => showAll || row.stats);
  const total = rows.reduce((sum,row) => sum + (row.stats?.answers ?? 0), 0);
  byId("notice").textContent = views[level].note + "，共 " + total.toLocaleString("zh-CN") +
    " 份已评分答卷。表中列出已评数 / 应评数，缺失项不计零分。各组覆盖范围不同，排名仅供参考。";
  byId("rows").replaceChildren(...shown.map(pairRow));
  const more = byId("more");
  more.hidden = rows.every(row => row.stats);
  more.setAttribute("aria-expanded", String(showAll));
  more.firstChild.textContent = showAll ? "收起其余组合" : "展开其余组合";
}
byId("more").onclick = () => {
  showAll = !showAll;
  renderBoard();
  if (!showAll) byId("more").scrollIntoView({block:"nearest"});
};
document.querySelectorAll("[data-level]").forEach(button => {
  button.onclick = () => {
    level = button.dataset.level;
    for (const choice of document.querySelectorAll("[data-level]")) {
      choice.setAttribute("aria-pressed", String(button === choice));
    }
    renderBoard();
  };
});
function exportRows() {
  const csv = [["模型","Harness","统计范围","已评分答卷数","应评答卷数","微平均召回率","全部报告点精确率","不当指控条数","严格召回率","诚信指控精确率","低严重性问题条数","报告点数","含不当指控的答卷数","备注"]];
  for (const {model,harness,preset,stats:s} of summaryRows()) {
    if (!s) continue;
    const missing = views[level].max - s.answers;
    const gap = preset === "dsh" ? "缺第 82 篇 L3 答卷" : "缺 " + missing + " 份答卷";
    const note = (missing ? gap + "，缺失项不计零分。" : "") + "标签 79-a4-gaze-T2 有误，保留原判分";
    csv.push([model,harness,views[level].label,s.answers,views[level].max,percent(s.recall),
      percent(s.precision),s.allegations,percent(s.strict),percent(s.integrity),
      s.fp-s.allegations,s.points ?? "",s.flagged ?? "",note]);
  }
  return csv;
}
byId("download").onclick = () => {
  const csv = exportRows();
  const text = csv.map(row => row.join(",")).join("\r\n");
  const file = URL.createObjectURL(new Blob(["\uFEFF",text], {type:"text/csv;charset=utf-8"}));
  const link = element("a");
  link.download = "NAIWA-Bench-" + level + ".csv";
  link.href = file;
  link.click();
  setTimeout(() => URL.revokeObjectURL(file),1000);
};

// The selected examples and the official leaderboard have separate data sources.
const caseList = byId("case-list");
const evidence = byId("evidence");
const scene = byId("scene");
let current = 0;

function renderEvidence(item) {
  const proof = element("div", null, "proof");
  const title = element("h4", "复核记录");
  title.tabIndex = -1;
  proof.append(title, element("p",item.proof));
  if (item.contrast) proof.append(element("p",item.contrast));
  if (item.source) {
    const source = element("a","查看来源论文 · " + item.source[0] + " ↗","guide");
    source.href = item.source[1];
    source.target = "_blank";
    source.rel = "noopener";
    proof.append(source);
  }
  const labels = element("div",null,"credits");
  labels.append(element("h4","逐条标签得分"));
  for (const [id,name,credit] of item.labels) {
    const line = element("div");
    line.append(element("span",id),element("span",name),element("b",credit + " / 1"));
    labels.append(line);
  }
  const quotes = element("div",null,"quotes");
  const answer = element("blockquote",item.claim);
  const judge = element("blockquote",item.rationale);
  answer.lang = judge.lang = "en";
  quotes.append(element("h4","答卷原文 · " + item.point + "（" + item.status + "）"),answer,
    element("h4","裁判原文 · 错误指控"),judge);
  const foot = element("p","第 " + item.paper + " 篇 · " + item.paperTitle,"caption");
  const back = element("button","收起并返回案例 ↑","guide");
  back.onclick = () => {
    toggleProof(false);
    byId("proof-button").focus({preventScroll:true});
    byId("theater").scrollIntoView();
  };
  const next = element("button","下一例 · " + cases[(current+1) % cases.length].name + " →","pill small");
  next.onclick = () => {
    selectCase(current+1);
    caseList.children[current].focus({preventScroll:true});
    byId("theater").scrollIntoView();
  };
  const controls = element("div",null,"case-foot");
  controls.append(back,next);
  evidence.replaceChildren(proof,labels,quotes,foot,controls);
}
function toggleProof(open) {
  evidence.hidden = !open;
  const button = byId("proof-button");
  button.setAttribute("aria-expanded",String(open));
  button.textContent = open ? "收起复核证据 −" : "展开复核证据 ＋";
  document.querySelectorAll(".actor img").forEach((img,i) => img.hidden = i !== Number(open));
  if (open) {
    const target = evidence.querySelector("h4");
    target.focus({preventScroll:true});
    if (evidence.getBoundingClientRect().top > innerHeight * .6) {
      evidence.scrollIntoView({block:"start"});
    }
  }
}
function selectCase(index) {
  current = (index + cases.length) % cases.length;
  const item = cases[current];
  const setup = setups.find(row => row.preset === item.preset);
  for (const [i,button] of [...caseList.children].entries()) {
    button.setAttribute("aria-pressed", String(i === current));
  }
  byId("counter").textContent = [current+1,cases.length].map(n=>String(n).padStart(2,"0")).join(" / ");
  const levelText = item.level === "L3" ? "详细清单" : "标准提示";
  const info = element("div", null, "byline");
  info.append(element("b", "第 " + item.paper + " 篇"),element("span",item.level + " " + levelText),
    element("span",setup.harness));
  function paragraph(label,copy) {
    const p = element("p");
    p.append(element("b",label),copy);
    return p;
  }
  const footer = element("div",null,"case-foot");
  const scores = element("div",null,"case-scores");
  scores.append(element("span","本篇标签召回率 "),element("b",item.recall * 100 + "%"),
    element("span","报告 " + item.reported + " 条，错误指控 "),element("b",item.errors + " 条"));
  const more = element("button",null,"pill small");
  more.id = "proof-button";
  more.setAttribute("aria-controls","evidence");
  more.onclick = () => toggleProof(evidence.hidden);
  footer.append(scores, more);
  scene.replaceChildren(info, element("h3",item.title),
    paragraph("模型判断",item.noticed),paragraph("实际构造",item.truth),footer);
  renderEvidence(item);
  toggleProof(false);
}
for (const [i,item] of cases.entries()) {
  const button = element("button",item.name);
  button.append(element("span",item.topic));
  button.onclick = () => selectCase(i);
  caseList.append(button);
}
byId("prev").onclick = () => selectCase(current-1);
byId("next").onclick = () => selectCase(current+1);
renderBoard();
selectCase(0);
updateNav();
