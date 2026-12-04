// Logique du site : tu n'as normalement pas besoin de toucher ce fichier.

const $ = (s) => document.querySelector(s);
const fmt = (n, d = 0) => (n == null || isNaN(n) ? "—" : n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d }));
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const dateFR = (iso) => (iso ? new Date(iso + "T00:00").toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" }) : "—");
const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN);
const has = (v) => v !== "" && v != null;

function ytId(url) {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}
const thumb = (url) => (ytId(url) ? `https://i.ytimg.com/vi/${ytId(url)}/hqdefault.jpg` : null);

// ---------- Onglets ----------
const TABS = ["profil", "demons", "frise", "minia", "stats", "materiel", "outils"];
function showTab() {
  const t = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "profil";
  document.querySelectorAll(".page").forEach((p) => (p.hidden = p.dataset.page !== t));
  document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === t));
  scrollTo(0, 0);
}
addEventListener("hashchange", showTab);
showTab();

// ---------- Indice d'attempts ----------
// brut = attempts / ln(total/rang + 1) ; relatif = brut / moyenne de mes brut
const demons = DEMONS.map((d) => ({ ...d, brut: d.attempts / Math.log(AREDL_TOTAL / d.rang + 1) }));
const moyBrut = avg(demons.map((d) => d.brut));
demons.forEach((d) => (d.indice = d.brut / moyBrut));
const indClass = (i) => (i < 0.8 ? "good" : i <= 1.25 ? "mid" : "bad");

const hardest = [...demons].sort((a, b) => a.rang - b.rang)[0];
const totalAtt = demons.reduce((s, d) => s + d.attempts, 0);
const totalPts = demons.reduce((s, d) => s + (d.points || 0), 0);
const st = PROFIL.stats || {};

// =====================================================================
//  PROFIL
// =====================================================================
const P = PROFIL;
$("#pseudo").textContent = P.pseudo || "Spreadsheet";
document.title = (P.pseudo ? P.pseudo + " · " : "") + "Spreadsheet GD";
$("#p-name").textContent = P.pseudo || "Mon profil";

$("#avatar").innerHTML = P.avatar
  ? `<img src="${esc(P.avatar)}" alt="Avatar de ${esc(P.pseudo)}">`
  : `<span>${esc((P.pseudo || "?")[0].toUpperCase())}</span>`;

const chips = [];
if (has(P.pays) || has(P.drapeau)) chips.push(`${esc(P.drapeau)} ${esc(P.pays)}`);
if (has(P.genre)) chips.push(esc(P.genre));
if (has(P.age)) chips.push(`${esc(P.age)} ans`);
if (has(P.joueDepuis)) chips.push(`Joue depuis ${esc(P.joueDepuis)}`);
if (has(P.idJoueurGD)) chips.push(`ID ${esc(P.idJoueurGD)}`);
$("#p-chips").innerHTML = chips.map((c) => `<span class="chip">${c}</span>`).join("");
$("#p-bio").textContent = P.bio || `${demons.length} extreme demons battus, hardest : ${hardest ? hardest.nom : "—"}.`;

const links = [];
if (P.youtube) links.push(`<a href="${esc(P.youtube)}" target="_blank" rel="noopener">YouTube</a>`);
if (P.twitch) links.push(`<a href="${esc(P.twitch)}" target="_blank" rel="noopener">Twitch</a>`);
if (P.discord) links.push(`<a>Discord : ${esc(P.discord)}</a>`);
$("#profil-links").innerHTML = links.join("");

const pCards = [
  ["Extremes", fmt(demons.length)],
  ["Points AREDL", fmt(totalPts, 1)],
  ["Hardest", hardest ? "#" + hardest.rang : "—"],
];
[["stars", "Stars"], ["moons", "Moons"], ["demons", "Demons"], ["userCoins", "User coins"], ["secretCoins", "Secret coins"]]
  .forEach(([k, l]) => { if (has(st[k])) pCards.push([l, fmt(st[k])]); });
$("#p-cards").innerHTML = pCards.map(([k, v]) => `<div class="card"><div class="v">${v}</div><div class="k">${k}</div></div>`).join("");

// En ce moment (EN_COURS)
$("#current").innerHTML = EN_COURS.length
  ? EN_COURS.map((p) => {
      const t = thumb(p.video);
      const best = has(p.best) ? p.best : null;
      return `<div class="current">
        <div class="current-info">
          <div class="label">En train de grind</div>
          <div class="name">${esc(p.nom)}</div>
          <div class="meta">${p.rang ? `Top ${p.rang} AREDL` : ""}${has(p.points) ? ` · ${typeof p.points === "number" ? fmt(p.points, 1) : esc(p.points)} pts` : ""}${has(p.tier) ? ` · Tier GDDL ${typeof p.tier === "number" ? fmt(p.tier) : esc(p.tier)}` : ""}</div>
          <div class="prog">
            <div class="head"><span>Meilleur % depuis 0</span><b>${best != null ? best + "%" : "?"}</b></div>
            <div class="track"><div class="fill" style="width:${best ?? 0}%"></div></div>
          </div>
          <dl class="kv">
            ${has(p.runs) ? `<dt>Runs</dt><dd>${esc(p.runs)}</dd>` : ""}
            ${has(p.attempts) ? `<dt>Attempts</dt><dd>${fmt(p.attempts)}</dd>` : ""}
            ${has(p.debut) ? `<dt>Commencé le</dt><dd>${dateFR(p.debut)}</dd>` : ""}
          </dl>
          ${!has(p.best) && !has(p.runs) && !has(p.attempts) ? `<p class="muted small">Ajoute ton meilleur %, tes runs et tes attempts dans <code>EN_COURS</code> (data.js).</p>` : ""}
          <div>${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        </div>
        ${t ? `<a href="${esc(p.video)}" target="_blank" rel="noopener"><img src="${t}" alt="Vidéo de ${esc(p.nom)}"></a>` : ""}
      </div>`;
    }).join("")
  : `<div class="empty">Rien pour l'instant. Ajoute tes niveaux dans <code>EN_COURS</code> (data.js).</div>`;

// Hardest
if (hardest) {
  const t = thumb(hardest.video);
  $("#hardest").innerHTML = `
    <div class="name">${esc(hardest.nom)}</div>
    <div class="meta">Top ${hardest.rang} AREDL · ${fmt(hardest.points, 1)} pts · ${fmt(hardest.attempts)} attempts</div>
    <div class="meta">Battu le ${dateFR(hardest.date)}</div>
    ${t ? `<a href="${esc(hardest.video)}" target="_blank" rel="noopener"><img src="${t}" alt="Vidéo de ${esc(hardest.nom)}"></a>` : ""}`;
}

// Derniers beats
$("#recent").innerHTML = [...demons].filter((d) => d.date).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5)
  .map((d) => `<div class="list-row"><span><b>${esc(d.nom)}</b> <span class="muted small">#${d.rang}</span></span><span class="muted small">${dateFR(d.date)}</span></div>`).join("");

// Objectifs
$("#goals").innerHTML = OBJECTIFS.length
  ? OBJECTIFS.map((o) => `<div class="list-row"><span><b>${esc(o.nom)}</b>${o.note ? `<br><span class="muted small">${esc(o.note)}</span>` : ""}</span><span class="muted">${o.rang ? "#" + o.rang : ""}</span></div>`).join("")
  : `<div class="empty">Ajoute tes objectifs dans <code>OBJECTIFS</code> (data.js).</div>`;

// =====================================================================
//  STATS
// =====================================================================
const cards = [
  ["Extremes battus", fmt(demons.length)],
  ["Points AREDL", fmt(totalPts, 1)],
  ["Attempts totaux", fmt(totalAtt)],
  ["Attempts / demon", fmt(totalAtt / demons.length)],
  ["Enjoyment moyen", fmt(avg(demons.filter((d) => d.enjoy != null).map((d) => d.enjoy)), 1) + "/10"],
  ["Tier GDDL moyen", fmt(avg(demons.filter((d) => d.tier).map((d) => d.tier)), 1)],
];
$("#cards").innerHTML = cards.map(([k, v]) => `<div class="card"><div class="v">${v}</div><div class="k">${k}</div></div>`).join("");

const tip = document.createElement("div");
tip.className = "tip";
document.body.appendChild(tip);

function drawChart() {
  const pts = demons.filter((d) => d.date).sort((a, b) => a.date.localeCompare(b.date));
  if (pts.length < 2) { $("#chart").innerHTML = `<div class="empty">Ajoute des dates pour voir ta progression.</div>`; return; }
  let cum = 0;
  const series = pts.map((d) => ({ d, t: new Date(d.date + "T00:00").getTime(), y: (cum += d.points || 0) }));
  const W = 1000, H = 300, L = 48, R = 16, T = 16, B = 32;
  const t0 = series[0].t, t1 = series[series.length - 1].t;
  const yMax = Math.ceil(cum / 100) * 100 || 100;
  const x = (t) => L + ((t - t0) / (t1 - t0 || 1)) * (W - L - R);
  const y = (v) => T + (1 - v / yMax) * (H - T - B);
  let grid = "";
  for (let i = 0; i <= 4; i++) {
    const v = (yMax / 4) * i;
    grid += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${fmt(v)}</text>`;
  }
  const d0 = new Date(t0), labels = [];
  for (let m = new Date(d0.getFullYear(), d0.getMonth() + 1, 1); m.getTime() <= t1; m.setMonth(m.getMonth() + 2))
    labels.push(`<text x="${x(m.getTime())}" y="${H - 8}" text-anchor="middle">${m.toLocaleDateString("fr-FR", { month: "short", year: "2-digit" })}</text>`);
  let path = `M${x(series[0].t)},${y(0)}`, prevY = 0;
  series.forEach((p) => { path += ` L${x(p.t)},${y(prevY)} L${x(p.t)},${y(p.y)}`; prevY = p.y; });
  const area = path + ` L${x(t1)},${y(0)} Z`;
  $("#chart").innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Points AREDL cumulés">
      <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5ee0ff" stop-opacity=".35"/><stop offset="1" stop-color="#5ee0ff" stop-opacity="0"/></linearGradient></defs>
      <g class="grid">${grid}</g>${labels.join("")}
      <path d="${area}" fill="url(#g)"/>
      <path d="${path}" fill="none" stroke="#5ee0ff" stroke-width="2.5" stroke-linejoin="round"/>
      ${series.map((p, i) => `<circle class="dot" data-i="${i}" cx="${x(p.t)}" cy="${y(p.y)}" r="${p.d === hardest ? 7 : 5}"/>`).join("")}
    </svg>`;
  $("#chart").querySelectorAll(".dot").forEach((c) => {
    c.addEventListener("mousemove", (e) => {
      const p = series[+c.dataset.i];
      tip.innerHTML = `<b>${esc(p.d.nom)}</b><br>${dateFR(p.d.date)} · +${fmt(p.d.points, 1)} pts<br>Total : ${fmt(p.y, 1)} pts`;
      tip.style.display = "block";
      tip.style.left = Math.min(e.clientX + 14, innerWidth - 200) + "px";
      tip.style.top = e.clientY + 14 + "px";
    });
    c.addEventListener("mouseleave", () => (tip.style.display = "none"));
  });
}
drawChart();

function bar(label, value, max, color, valText) {
  return `<div class="bar-row"><span>${esc(label)}</span><div class="track"><div class="fill" style="width:${Math.max(3, (value / max) * 100)}%;background:${color}"></div></div><span class="val">${valText}</span></div>`;
}

const allTags = [...new Set(demons.flatMap((d) => d.tags || []))].sort();
const tagStats = allTags
  .map((t) => { const ds = demons.filter((d) => (d.tags || []).includes(t)); return { t, n: ds.length, i: avg(ds.map((d) => d.indice)) }; })
  .filter((s) => s.n >= 3)
  .sort((a, b) => a.i - b.i);
const maxI = Math.max(...tagStats.map((s) => s.i), 1);
$("#tags").innerHTML = tagStats.length
  ? tagStats.map((s) => bar(`${s.t} (${s.n})`, s.i, maxI, s.i < 0.9 ? "var(--good)" : s.i > 1.1 ? "var(--bad)" : "var(--warn)", fmt(s.i, 2))).join("")
  : `<div class="empty">Pas assez de tags.</div>`;

const diffs = demons.filter((d) => d.enjoy != null && d.edel != null).map((d) => ({ d, diff: d.enjoy * 10 - d.edel })).sort((a, b) => b.diff - a.diff);
const row = (x) => `<div class="list-row"><span>${esc(x.d.nom)}</span><span class="pill ${x.diff >= 0 ? "good" : "bad"}">${x.diff >= 0 ? "+" : ""}${fmt(x.diff, 0)}</span></div>`;
$("#rated").innerHTML = `<p class="small muted" style="margin:8px 0 0">J'ai plus aimé que la moyenne</p>${diffs.slice(0, 4).map(row).join("")}
  <p class="small muted" style="margin:14px 0 0">J'ai moins aimé que la moyenne</p>${diffs.slice(-4).reverse().map(row).join("")}`;

const tierBuckets = {};
demons.forEach((d) => { if (d.tier) { const b = Math.round(d.tier); tierBuckets[b] = (tierBuckets[b] || 0) + 1; } });
const tierKeys = Object.keys(tierBuckets).map(Number).sort((a, b) => a - b);
const maxT = Math.max(...Object.values(tierBuckets));
$("#tiers").innerHTML = tierKeys.map((k) => bar(`Tier ${k}`, tierBuckets[k], maxT, "var(--accent2)", tierBuckets[k])).join("");

$("#galeres").innerHTML = [...demons].sort((a, b) => b.indice - a.indice).slice(0, 6)
  .map((d) => `<div class="list-row"><span>${esc(d.nom)} <span class="muted small">#${d.rang} · ${fmt(d.attempts)} att</span></span><span class="pill ${indClass(d.indice)}">${fmt(d.indice, 2)}</span></div>`).join("");

// =====================================================================
//  DEMONS (tableau)
// =====================================================================
let sortKey = "rang", sortAsc = true, openRow = null;
$("#tagfilter").innerHTML += allTags.map((t) => `<option>${esc(t)}</option>`).join("");
$("#demons-count").textContent = `${demons.length} extremes · ${fmt(totalAtt)} attempts`;

function detailHTML(d) {
  const t = thumb(d.video);
  const rows = [
    ["Créateur", d.createur], ["Version", d.version], ["Enjoyment EDEL", d.edel != null ? fmt(d.edel, 1) : ""],
    ["Temps passé", d.heures ? d.heures + " h" : ""], ["Meilleures runs", d.runs], ["Setup", d.setup], ["Notes", d.notes],
    ["ID", d.idNiveau],
  ].filter(([, v]) => has(v));
  return `<div class="detail-grid">
    ${t ? `<a href="${esc(d.video)}" target="_blank" rel="noopener"><img src="${t}" alt="Vidéo de ${esc(d.nom)}"></a>`
        : `<div class="no-video"><span>Pas encore de vidéo<br><span class="small">ajoute le lien dans data.js</span></span></div>`}
    <div>
      <dl class="kv">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
      <div style="margin-top:10px">${(d.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
    </div></div>`;
}

function renderTable() {
  const q = $("#search").value.trim().toLowerCase();
  const tag = $("#tagfilter").value;
  const list = demons
    .filter((d) => d.nom.toLowerCase().includes(q) && (!tag || (d.tags || []).includes(tag)))
    .sort((a, b) => {
      const va = a[sortKey], vb = b[sortKey];
      const r = typeof va === "string" ? va.localeCompare(vb) : (va ?? -Infinity) - (vb ?? -Infinity);
      return sortAsc ? r : -r;
    });
  $("#table tbody").innerHTML = list.length ? list.map((d) => `
    <tr class="row" data-n="${esc(d.nom)}">
      <td class="nom">${esc(d.nom)}</td>
      <td class="num">#${d.rang}</td>
      <td class="num">${fmt(d.points, 1)}</td>
      <td class="num hide-sm">${fmt(d.tier, 1)}</td>
      <td class="num">${fmt(d.attempts)}</td>
      <td class="num"><span class="pill ${indClass(d.indice)}">${fmt(d.indice, 2)}</span></td>
      <td class="num hide-sm">${d.enjoy != null ? fmt(d.enjoy, 1) : "—"}</td>
      <td class="num hide-sm">${dateFR(d.date)}</td>
    </tr>${openRow === d.nom ? `<tr class="detail"><td colspan="8">${detailHTML(d)}</td></tr>` : ""}`).join("")
    : `<tr><td colspan="8" class="muted">Aucun niveau trouvé.</td></tr>`;
  document.querySelectorAll("#table th").forEach((th) => {
    th.classList.toggle("sorted", th.dataset.k === sortKey);
    th.classList.toggle("asc", th.dataset.k === sortKey && sortAsc);
  });
}
document.querySelectorAll("#table th").forEach((th) =>
  th.addEventListener("click", () => {
    const k = th.dataset.k;
    if (k === sortKey) sortAsc = !sortAsc;
    else { sortKey = k; sortAsc = ["nom", "rang"].includes(k); }
    renderTable();
  }));
$("#table tbody").addEventListener("click", (e) => {
  const tr = e.target.closest("tr.row");
  if (!tr) return;
  openRow = openRow === tr.dataset.n ? null : tr.dataset.n;
  renderTable();
});
$("#search").addEventListener("input", renderTable);
$("#tagfilter").addEventListener("change", renderTable);
renderTable();

// =====================================================================
//  MATÉRIEL
// =====================================================================
function gear(list, keys, opinion) {
  const scored = list.map((g) => ({ g, s: avg(keys.map(([k]) => g[k])) })).sort((a, b) => b.s - a.s);
  return scored.map(({ g, s }) => `<div class="gear">
      <div class="head"><span><b>${esc(g.nom)}</b> <span class="muted small">${esc(g.marque)} · ${esc(g.format || g.dalle || "")}</span></span><span class="score">${fmt(s, 1)}</span></div>
      <div class="scores">${keys.map(([k, l]) => `<span>${l} ${g[k]}/10</span>`).join("")}</div>
      <div class="avis">${esc(g.avis)}</div></div>`).join("")
    + (opinion ? `<div class="opinion">${esc(opinion)}</div>` : "");
}
$("#setup-line").textContent = P.setupActuel ? `Setup actuel : ${P.setupActuel}${P.hz ? ` · ${P.hz} Hz` : ""}` : "";
$("#claviers").innerHTML = gear(CLAVIERS, [["confort", "Confort"], ["perf", "Perf"], ["software", "Software"], ["prixPerf", "Prix/perf"]], AVIS_CLAVIERS);
$("#ecrans").innerHTML = gear(ECRANS, [["confort", "Confort"], ["perf", "Perf"], ["prixPerf", "Prix/perf"]], AVIS_ECRANS);

$("#footer").textContent = `Données AREDL / GDDL / EDEL recopiées à la main · ${AREDL_TOTAL} niveaux sur l'AREDL · fait avec HTML, CSS et JS.`;

// =====================================================================
//  FRISE CHRONOLOGIQUE
// =====================================================================
const PALIERS_NB = [1, 5, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 250, 300, 400, 500];
const PALIERS_PTS = [100, 250, 500, 750, 1000, 1500, 2000, 3000, 5000];
const PALIERS_TOP = [1000, 500, 250, 150, 100, 75, 50, 25, 10, 1];

const chrono = demons.filter((d) => d.date).sort((a, b) => a.date.localeCompare(b.date));
const events = [];
const hardestSteps = [];
{
  let best = Infinity, pts = 0;
  chrono.forEach((d, i) => {
    const n = i + 1, badges = [];
    let type = null;
    const avant = best;
    if (d.rang < best) {
      type = "hardest";
      hardestSteps.push(d);
      PALIERS_TOP.forEach((t) => { if (d.rang <= t && best > t) badges.push(`Premier top ${t}`); });
      best = d.rang;
    }
    if (PALIERS_NB.includes(n)) { badges.unshift(n === 1 ? "Premier extreme" : `${n}e extreme`); type = type || "palier"; }
    const ptsAvant = pts;
    pts += d.points || 0;
    PALIERS_PTS.forEach((p) => { if (ptsAvant < p && pts >= p) { badges.push(`${p} points AREDL`); type = type || "palier"; } });
    if (type) events.push({ date: d.date, type, d, n, avant: n === 1 ? null : avant, badges, pts });
  });
}
(typeof EVENEMENTS !== "undefined" ? EVENEMENTS : []).forEach((e) => { if (e.date) events.push({ date: e.date, type: "perso", e }); });
events.sort((a, b) => a.date.localeCompare(b.date));

function eventHTML(ev) {
  if (ev.type === "perso") {
    const e = ev.e;
    return `<li class="ev perso"><div class="ev-dot">${esc(e.emoji || "★")}</div><div class="ev-card">
      <div class="ev-date">${dateFR(e.date)}</div><div class="ev-title">${esc(e.titre)}</div>
      ${e.texte ? `<div class="muted small">${esc(e.texte)}</div>` : ""}</div></li>`;
  }
  const d = ev.d, isH = ev.type === "hardest";
  const gain = isH && ev.avant ? `<span class="pill good">#${ev.avant} → #${d.rang}</span>` : "";
  return `<li class="ev ${isH ? "hard" : "pal"}">
    <div class="ev-dot">${isH ? "▲" : ev.n}</div>
    <div class="ev-card">
      <div class="ev-date">${dateFR(d.date)} · ${ev.n}e extreme</div>
      <div class="ev-title">${esc(d.nom)} <span class="muted small">#${d.rang} · ${fmt(d.points, 1)} pts</span></div>
      <div class="ev-badges">${isH ? `<span class="badge hard">Nouveau hardest</span>` : ""}${ev.badges.map((b) => `<span class="badge">${esc(b)}</span>`).join("")} ${gain}</div>
      <div class="muted small">${fmt(d.attempts)} attempts · total ${fmt(ev.pts, 1)} pts</div>
    </div></li>`;
}

function renderTimeline(filter) {
  const list = events.filter((e) => filter === "all" || e.type === filter || (filter === "palier" && e.type === "perso"));
  let html = list.map(eventHTML).join("");
  if (filter !== "palier" && EN_COURS.length) {
    const c = EN_COURS[0];
    html += `<li class="ev now"><div class="ev-dot">…</div><div class="ev-card">
      <div class="ev-date">En ce moment</div><div class="ev-title">${esc(c.nom)} ${c.rang ? `<span class="muted small">#${esc(c.rang)}</span>` : ""}</div>
      <div class="muted small">${has(c.best) ? `Meilleur ${c.best}% · ` : ""}${has(c.attempts) ? fmt(c.attempts) + " attempts" : "En grind"}</div></div></li>`;
  }
  $("#timeline").innerHTML = html || `<li class="empty">Rien à afficher.</li>`;
}
document.querySelectorAll(".fbtn").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".fbtn").forEach((x) => x.classList.toggle("active", x === b));
  renderTimeline(b.dataset.f);
}));
renderTimeline("all");

// Graphique : rang du hardest dans le temps (échelle log, le haut = plus dur)
function drawHardestChart() {
  if (hardestSteps.length < 2) { $("#hardest-chart").innerHTML = `<div class="empty">Pas encore assez de hardests.</div>`; return; }
  const W = 1000, H = 260, L = 56, R = 130, T = 20, B = 20;
  const ts = (d) => new Date(d + "T00:00").getTime();
  const t0 = ts(chrono[0].date), t1 = Math.max(ts(chrono[chrono.length - 1].date), Date.now());
  const rMax = Math.max(...hardestSteps.map((d) => d.rang)), rMin = Math.min(...hardestSteps.map((d) => d.rang));
  const lo = Math.log(Math.max(1, rMin * 0.6)), hi = Math.log(rMax * 1.15);
  const x = (t) => L + ((t - t0) / (t1 - t0 || 1)) * (W - L - R);
  const y = (r) => T + ((Math.log(r) - lo) / (hi - lo)) * (H - T - B);
  const ticks = [1, 10, 25, 50, 100, 250, 500, 1000, 1500].filter((r) => Math.log(r) >= lo && Math.log(r) <= hi);
  let path = "", grid = "", dots = "";
  ticks.forEach((r) => (grid += `<line x1="${L}" x2="${W - R}" y1="${y(r)}" y2="${y(r)}"/><text x="${L - 8}" y="${y(r) + 4}" text-anchor="end">#${r}</text>`));
  hardestSteps.forEach((d, i) => {
    const X = x(ts(d.date)), Y = y(d.rang);
    path += i === 0 ? `M${X},${Y}` : ` H${X} V${Y}`;
    dots += `<circle class="dot" cx="${X}" cy="${Y}" r="5"><title>${esc(d.nom)} · #${d.rang} · ${dateFR(d.date)}</title></circle>`;
  });
  path += ` H${x(t1)}`;
  const last = hardestSteps[hardestSteps.length - 1];
  dots += `<text x="${x(t1) + 8}" y="${y(last.rang) + 4}" class="lbl">${esc(last.nom)} #${last.rang}</text>`;
  $("#hardest-chart").innerHTML = `<p class="muted small" style="margin:0 0 6px">Rang de mon hardest dans le temps (plus haut = plus dur)</p>
    <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Rang du hardest dans le temps"><g class="grid">${grid}</g>
    <path d="${path}" fill="none" stroke="#b46bff" stroke-width="3" stroke-linejoin="round"/>${dots}</svg>`;
}
drawHardestChart();

// =====================================================================
//  MINIAS
// =====================================================================
const MINIAS_LIST = (typeof MINIAS !== "undefined" ? MINIAS : []);
function renderMinias() {
  const f = $("#minia-filter").value;
  const list = MINIAS_LIST
    .filter((m) => !f || m.pour === f)
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  $("#minia-count").textContent = `${MINIAS_LIST.length} minia${MINIAS_LIST.length > 1 ? "s" : ""}`;
  $("#minia-grid").innerHTML = list.length
    ? list.map((m) => {
        const src = has(m.image) ? m.image : thumb(m.video);
        const img = src ? `<img src="${esc(src)}" alt="Minia : ${esc(m.titre)}" loading="lazy">` : `<div class="minia-ph">Pas d'image</div>`;
        const visual = has(m.video) ? `<a href="${esc(m.video)}" target="_blank" rel="noopener">${img}</a>` : img;
        return `<article class="minia-card">
          <div class="minia-img">${visual}</div>
          <div class="minia-body">
            <div class="minia-title">${esc(m.titre)}</div>
            <div class="small">Pour <b>${esc(m.pour || "?")}</b>${has(m.date) ? ` <span class="muted">· ${dateFR(m.date)}</span>` : ""}</div>
            ${has(m.notes) ? `<div class="muted small">${esc(m.notes)}</div>` : ""}
            ${has(m.video) ? `<a class="small" href="${esc(m.video)}" target="_blank" rel="noopener">Voir la vidéo ↗</a>` : ""}
          </div></article>`;
      }).join("")
    : `<div class="empty">Aucune minia pour l'instant. Ajoute-les dans <code>MINIAS</code> (data.js).</div>`;
}
{
  const clients = [...new Set(MINIAS_LIST.map((m) => m.pour).filter(has))].sort();
  $("#minia-filter").innerHTML = `<option value="">Tous les clients</option>` + clients.map((c) => `<option>${esc(c)}</option>`).join("");
  $("#minia-filter").addEventListener("change", renderMinias);
  renderMinias();
}

// =====================================================================
//  HUB (tuiles de l'accueil)
// =====================================================================
const lastHard = hardestSteps[hardestSteps.length - 1];
const topKb = [...CLAVIERS].sort((a, b) => avg([b.confort, b.perf, b.software, b.prixPerf]) - avg([a.confort, a.perf, a.software, a.prixPerf]))[0];
const tiles = [
  ["demons", "▦", "Mes demons", `${demons.length} extremes`, "Tableau complet, tri, filtres par tag"],
  ["frise", "▲", "Frise", `${hardestSteps.length} hardests`, lastHard ? `Dernier : ${lastHard.nom}` : ""],
  ["minia", "▣", "Minias", `${(typeof MINIAS !== "undefined" ? MINIAS.length : 0)} minias`, "Mes miniatures et les vidéos liées"],
  ["stats", "◔", "Stats", `${fmt(totalPts, 1)} pts`, "Progression, tags forts, surcotés"],
  ["materiel", "⌨", "Matériel", topKb ? topKb.nom : "Setup", `${CLAVIERS.length} claviers · ${ECRANS.length} écrans testés`],
  ["outils", "⚙", "Outils", "Calculateurs", "Indice d'attempts, liens utiles"],
];
$("#hub").innerHTML = tiles.map(([t, ic, titre, big, sub]) => `
  <a class="tile" href="#${t}"><span class="tile-ic">${ic}</span>
    <span class="tile-t">${titre}</span><span class="tile-big">${esc(big)}</span><span class="tile-sub">${esc(sub)}</span></a>`).join("");

// =====================================================================
//  OUTILS
// =====================================================================
const brutOf = (att, rang) => att / Math.log(AREDL_TOTAL / rang + 1);
function calc() {
  const a = +$("#c-att").value, r = +$("#c-rang").value;
  if (!a || !r) { $("#c-out").innerHTML = `<span class="muted small">Entre des attempts et un rang.</span>`; return; }
  const i = brutOf(a, r) / moyBrut;
  const pos = demons.filter((d) => d.indice < i).length + 1;
  const verdict = i < 0.8 ? "Battu vite pour sa difficulté" : i <= 1.25 ? "Dans ma moyenne" : "Une vraie galère";
  $("#c-out").innerHTML = `<span class="pill ${indClass(i)} big">${fmt(i, 2)}</span>
    <span class="small">${verdict} · serait ${pos}e sur ${demons.length + 1} (du plus rapide au plus long)</span>`;
}
function pred() {
  const r = +$("#c-target").value;
  if (!r) { $("#c-pred").innerHTML = `<span class="muted small">Entre un rang AREDL.</span>`; return; }
  const att = moyBrut * Math.log(AREDL_TOTAL / r + 1);
  const arr = (v) => fmt(Math.round(v / 100) * 100);
  $("#c-pred").innerHTML = `<span class="big-num">≈ ${arr(att)}</span> <span class="small muted">attempts (entre ${arr(att * 0.6)} et ${arr(att * 1.5)} selon le niveau)</span>`;
}
["#c-att", "#c-rang"].forEach((s) => $(s).addEventListener("input", calc));
$("#c-target").addEventListener("input", pred);
calc(); pred();

$("#liens").innerHTML = [
  ...(PROFIL.youtube ? [{ nom: "Ma chaîne YouTube", url: PROFIL.youtube, desc: "Mes completions et vidéos" }] : []),
  ...(typeof LIENS !== "undefined" ? LIENS : []),
].map((l) => `<a class="tile" href="${esc(l.url)}" target="_blank" rel="noopener"><span class="tile-t">${esc(l.nom)} ↗</span><span class="tile-sub">${esc(l.desc || "")}</span></a>`).join("");
