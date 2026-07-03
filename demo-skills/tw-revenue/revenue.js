#!/usr/bin/env node
// 台股月營收查詢:node revenue.js <股票代號> [月數,預設12]
// 資料來源:公開資訊觀測站 t21sc03 月營收 CSV(UTF-8,內含去年同月增減%)

const CODE = process.argv[2];
const MONTHS = parseInt(process.argv[3] || "12", 10);
if (!/^\d{4,6}$/.test(CODE || "")) {
  console.error("用法:node revenue.js <股票代號> [月數]");
  process.exit(1);
}

const HOSTS = ["https://mopsov.twse.com.tw", "https://mops.twse.com.tw"];
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 抓某一年月的月營收 CSV(market: sii=上市, otc=上櫃)
async function fetchCsv(rocYear, month, market) {
  const body = new URLSearchParams({
    step: "9",
    functionName: "show_file2",
    filePath: `/t21/${market}/`,
    fileName: `t21sc03_${rocYear}_${month}.csv`,
  });
  for (const host of HOSTS) {
    try {
      const res = await fetch(`${host}/server-java/FileDownLoad`, {
        method: "POST",
        headers: { ...UA, "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      const text = await res.text();
      if (res.ok && text.includes("公司代號")) return text;
    } catch (_) {} // 換下一個 host
  }
  return null;
}

// 極簡 CSV 解析(處理引號內逗號)
function parseCsvLine(line) {
  const out = [];
  let cur = "", inQ = false;
  for (const ch of line) {
    if (ch === '"') inQ = !inQ;
    else if (ch === "," && !inQ) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

// 從 CSV 找出該股票的一列,回傳 {rev, lastYearRev, mom, yoy, cumYoy, name}
function extractRow(csv, code) {
  const lines = csv.split(/\r?\n/).filter((l) => l.trim());
  const header = parseCsvLine(lines[0]);
  const idx = (kw) => header.findIndex((h) => h.includes(kw));
  const col = {
    code: idx("公司代號"), name: idx("公司名稱"),
    rev: header.findIndex((h) => h.includes("當月營收") && !h.includes("去年") && !h.includes("累計")),
    yoy: idx("去年同月增減"), mom: idx("上月比較增減"), cumYoy: idx("前期比較增減"),
  };
  for (const line of lines.slice(1)) {
    const cells = parseCsvLine(line);
    if (cells[col.code] === code) {
      const num = (i) => parseFloat((cells[i] || "").replace(/,/g, ""));
      return { name: cells[col.name], rev: num(col.rev), mom: num(col.mom), yoy: num(col.yoy), cumYoy: num(col.cumYoy) };
    }
  }
  return null;
}

(async () => {
  // 從上個月開始往回抓(當月 10 號才公布上月營收)
  const now = new Date();
  let y = now.getFullYear(), m = now.getMonth(); // getMonth() 是 0-based,剛好等於「上個月」
  if (m === 0) { y -= 1; m = 12; }
  let market = null;
  const rows = [];

  for (let i = 0; i < MONTHS + 2 && rows.length < MONTHS; i++) {
    const roc = y - 1911;
    const markets = market ? [market] : ["sii", "otc"];
    let hit = null;
    for (const mk of markets) {
      const csv = await fetchCsv(roc, m, mk);
      const row = csv && extractRow(csv, CODE);
      if (row) { hit = row; market = mk; break; }
    }
    if (hit) rows.push({ label: `${roc}/${String(m).padStart(2, "0")}`, ...hit });
    else if (rows.length > 0) break; // 已有資料卻抓不到更早的 → 停
    m -= 1; if (m === 0) { y -= 1; m = 12; }
    await sleep(1200); // 溫柔一點,避免被 MOPS 擋
  }

  if (rows.length === 0) {
    console.error(`找不到 ${CODE} 的月營收資料(上市/上櫃都查過了)`);
    process.exit(1);
  }

  console.log(`\n${CODE} ${rows[0].name}(${market === "sii" ? "上市" : "上櫃"})月營收\n`);
  console.log("年月     營收(千元)      MoM%     YoY%   累計YoY%");
  for (const r of rows) {
    console.log(
      `${r.label}  ${String(r.rev.toLocaleString()).padStart(13)}  ${String(r.mom.toFixed(1)).padStart(7)}  ${String(r.yoy.toFixed(1)).padStart(7)}  ${String(r.cumYoy.toFixed(1)).padStart(8)}`
    );
  }

  // 動能判讀:最近三個月 YoY 是否逐月走高
  const [a, b, c] = rows.slice(0, 3).map((r) => r.yoy);
  if (rows.length >= 3) {
    const trend = a > b && b > c ? "YoY 連續加速 ↑" : a < b && b < c ? "YoY 連續減速 ↓" : "YoY 波動,無明確趨勢";
    console.log(`\n動能:${trend}(近三月 YoY:${c.toFixed(1)}% → ${b.toFixed(1)}% → ${a.toFixed(1)}%)`);
  }
})();