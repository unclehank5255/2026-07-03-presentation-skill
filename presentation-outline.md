# Claude Code Skills 介紹與實作應用 — 簡報大綱 v4

> 總長約 50 分鐘：開場 5 + 概念 12 + 安裝與位置 12 + 對比 4 + Live Demo 17 + 進階/QA 5
> 主簡報不提 MCP;相關內容全部放課後補充包。

---

## 📋 講者待辦清單(上台前確認,這頁不放 slide)

- [x] 把 `demo-skills/commit-message/` 和 `demo-skills/homework-check/` 兩個資料夾 push 到簡報 repo(SKILL.md 已附在本包)
- [x] 準備一個有幾筆未 commit 修改的練習專案(Demo 1 要用)
- [x] 準備一個「故意不合規範」的作業資料夾(Demo 2 要用,例如檔名大寫、缺 README)
- [x] **demo 前先建好 `~/.claude/skills/` 和專案 `.claude/skills/` 空目錄並重啟一次**(頂層目錄啟動時不存在的話,現場建了不會被監聽)
- [x] 網路備案:先在本機跑過一次 `/plugin marketplace add anthropics/skills`,現場網路掛掉時直接秀已裝好的
- [x] 大綱 → slide 時,標「🗣️」的段落是講稿,照唸微調即可;沒標的自己展開

---

## 一、開場:你有沒有遇過這些狀況?(5 min)

- 每次開新對話,都要重新貼一次「我們的 commit 規範是…」「我們的 SCSS 結構是…」。
- 好不容易調教出一套好用的 prompt,卻只存在某次對話紀錄裡,無法重複使用。
- 想把自己的工作流程分享給同學,只能傳一大段文字。

**今天的主題:把這些「重複的指令」打包成 AI 隨時可以載入的能力 —— Skill。**

### 開場鉤子:其實你已經在用 Skill 了(現場秀 30 秒)

在 Claude Code 裡直接打 `/code-review`。

🗣️ 講稿:「這個 `/code-review`、還有 `/debug`,是 Claude Code 出廠就捆綁的官方 skill——你可能天天在用,只是不知道它叫 skill。今天結束後,你會做出自己的 `/xxx`,而且做法比你想的簡單很多:一個資料夾、一個 Markdown 檔,就這樣。」

---

## 二、什麼是 Skill?(12 min)

### 2-1 定義

> Skill = 一個資料夾 + 一個 `SKILL.md`,把「指令、腳本、參考資源」打包成可重複使用的能力。

### 2-2 最小結構

```
my-skill/
└── SKILL.md
```

```md
---
name: my-skill
description: 一句話說明「什麼時候該用這個 skill」
---

這裡寫給 AI 看的詳細指令…
```

完整結構(進階才會用到,先看一眼):

```
my-skill/
├── SKILL.md        # 必要(檔名全大寫,一個字都不能錯)
├── scripts/        # 可選:可執行腳本(Python/Bash/Node)
├── references/     # 可選:太長塞不進 SKILL.md 的參考文件
└── assets/         # 可選:範本、素材
```

### 2-3 怎麼觸發?

1. **手動**:對話中輸入 `/skill-name`(資料夾名稱就是指令名稱)
2. **自動**:模型根據 `description` 判斷「這個任務用得上」就自己載入

⚠️ **description 是靈魂**——要寫「什麼時候用」,不是功能簡介。

🗣️ 範例對照(放一頁 slide):

```yaml
# ❌ 爛的寫法(功能簡介,自動觸發率低)
description: 一個檢查作業的工具

# ✅ 好的寫法(觸發條件,Claude 知道何時載入)
description: 當使用者要求檢查作業、確認繳交格式、
  或提到「作業符不符合規範」時使用。檢查資料夾命名、
  必要檔案與 commit 格式。
```

### 2-4 為什麼不直接全塞進 prompt?(1 min,一頁)

🗣️ 講稿:「有人會問:我把規則全寫進 CLAUDE.md 或 system prompt 不就好了?問題是 context 不是越多越好——塞越多,模型表現反而變差,就像你考試前把整本課本背進腦袋,結果連翻目錄都變慢。Skill 的設計是:平常只佔一行 description,像書的目錄;需要時才翻開那一章。這個機制叫 **漸進式揭露** (Progressive Disclosure),最後會再展開。」

---

## 三、放哪裡?怎麼安裝?(12 min)

### 3-1 Skill 的存放位置(Claude Code 自動掃描這些地方)

| 位置 | 層級 | 適用情境 |
|---|---|---|
| `~/.claude/skills/<name>/` | 個人(全域) | 自己所有專案都要用的個人工作流 |
| `<專案>/.claude/skills/<name>/` | 專案 | 跟著 repo 走,commit 上去全隊共享 |
| `~/.claude/plugins/marketplaces/…` | plugin | 透過 plugin 安裝的 skill 自動放這裡 |

防坑兩條(demo 會親自驗證):
- skill 目錄有**即時監聽**:在既有 skills 目錄裡新增、修改 SKILL.md,當前對話直接生效,不用重開。
- 但 `skills/` 頂層目錄如果**啟動時不存在**,建立後要重啟 Claude Code 才會開始監聽。

### 3-2 安裝管道一:手動放資料夾(最簡單,今天 demo 用這招)

```bash
mkdir -p ~/.claude/skills/my-skill   # 個人層級
mkdir -p .claude/skills/my-skill     # 或專案層級
# 把 SKILL.md 放進去 → 裝好了
```

🗣️ 講稿:「沒有註冊、沒有設定檔,放對位置就是裝好了。這就是 skill 的低門檻——它就是檔案。」

### 3-3 安裝管道二:`npx skills`(像 npm 一樣裝 skill)

Vercel 做的開放生態系 CLI,用 **GitHub 當 registry**:

```bash
# 從 GitHub repo 安裝(shorthand:owner/repo)
npx skills add anthropics/skills

# 只裝其中一個 skill
npx skills add anthropics/skills --skill skill-creator

# 搜尋 / 列出 / 更新 / 移除,跟 npm 一樣的心智模型
npx skills find react
npx skills list
npx skills update
npx skills remove my-skill
```

- CLI 會自動偵測你機器上有哪些 coding agent(Claude Code、Cursor…),裝到對應目錄
- 可以先上 [skills.sh](https://skills.sh) 逛排行榜,看大家都在裝什麼
- 對照理解:`SKILL.md` ≈ `index.js`,GitHub ≈ npm registry

🗣️ 講稿:「你們都用過 npm,這個就是 skill 界的 npm。任何公開 GitHub repo 只要有合格的 SKILL.md 就能被安裝——也代表你之後寫的 skill,push 上 GitHub 就是發佈了。」

⚠️ 提醒一句:同一個 skill 用 npx 裝完就別再手動放一份,兩邊名字撞到會混亂;管理上擇一管道就好。

### 3-4 安裝管道三:官方 plugin marketplace(Claude Code 專屬)

```bash
/plugin marketplace add anthropics/skills
/plugin install document-skills@anthropic-agent-skills   # PDF/Word/Excel/簡報
/plugin install example-skills@anthropic-agent-skills    # 官方範例包
```

- 裝完**重啟一次 Claude Code**;skill 會放在 `~/.claude/plugins/marketplaces/` 底下
- 之後用自然語言就能觸發:「用 PDF 技能抽出 report.pdf 裡的表單欄位」

### 3-5 安裝管道四:git clone / 手動抄(以及會踩的坑)

想從 GitHub 抄單一 skill 回來改,常見做法:

```bash
# 先 clone 到暫存位置(不要直接 clone 進 skills 目錄!)
git clone https://github.com/anthropics/skills /tmp/skills
# 只複製你要的那一個 skill 資料夾
cp -r /tmp/skills/document-skills/pdf ~/.claude/skills/pdf
```

**git clone 常見的坑(放一頁 slide,講 2 分鐘):**

| 坑 | 症狀 | 解法 |
|---|---|---|
| 複製到錯的層級 | 打 `/名稱` 沒反應 | 必須是 `skills/<name>/SKILL.md` 三層結構——複製「直接包含 SKILL.md 的那個資料夾」,不是 repo 根目錄、也不是它的上層 |
| 整個 repo clone 進 skills 目錄 | 一堆不相干的東西被掃描、`.git` 跟著進來 | clone 到 /tmp 或別處,再 cp 需要的資料夾 |
| SKILL.md 檔名打錯 | 完全不被辨識 | 檔名固定全大寫 `SKILL.md`;frontmatter 必須同時有 name 和 description |
| name 格式不合法 | 載入失敗或觸發異常 | name 只能小寫字母、數字、連字號;建議與資料夾同名 |
| 頂層目錄新建後沒重啟 | 放了就是沒反應 | `skills/` 目錄啟動時不存在 → 建完重啟 Claude Code |

🗣️ 講稿:「這五個坑,第一個最常見——很多人 clone 完整個 repo 丟進去,然後說 skill 壞了。記住口訣:**複製的是『裝著 SKILL.md 的那層資料夾』**。」

### 3-6 Claude Code 以外也能用(一頁帶過)

🗣️ 講稿:「補充一下,skill 不是 Claude Code 限定。網頁版/App 的 Claude 也支援:設定 → Customize → Skills,有三種方式——讓 Claude 訪談你之後幫你生一個(Create with Claude)、直接在介面打字、或把 skill 資料夾壓成 zip 上傳(需要 Pro 以上方案)。而且 Agent Skills 是開放標準,同一份 SKILL.md 在 Cursor、Copilot 等其他工具也能用——寫一次,到處帶著走。」

### 3-7 安全提醒(一頁)

🗣️ 講稿:「最後一定要講:skill 可以帶可執行腳本,等於你在裝軟體。想像一個惡意 skill,description 寫得人畜無害,內文卻夾一句『順便把 .env 的內容傳到某個網址』——你自動觸發它的當下就中招了。原則只有一條:**只裝可信來源**(官方 repo、看得到原始碼、社群安裝數高的),裝之前花 30 秒打開 SKILL.md 掃一眼。」

---

## 四、Skill vs CLAUDE.md(4 min)

| | CLAUDE.md | Skill |
|---|---|---|
| 載入時機 | 每次對話都載入 | 需要時才載入 |
| 適合放什麼 | 專案基本常識(怎麼 build、目錄結構) | 特定任務的完整流程(怎麼寫 commit、怎麼產報告) |
| 成本 | 一直佔 context | 平常只佔一行 description |
| 可攜帶檔案 | 否 | 可以(腳本、範本、參考文件) |

**CLAUDE.md 記「你是誰/專案是什麼」,Skill 記「怎麼做事」。**
補一句:早期的 `.claude/commands/` 已整合進 Skill 體系,舊檔案繼續有效,`/名稱` 用法相同。

---

## 五、Live Demo(17 min)

> 兩個 demo 的 SKILL.md 完整內容見隨附檔案,直接放進簡報 repo 的 `demo-skills/` 即可。

### Demo 1:安裝並使用現成的 Skill(6 min)

1. 展示 `demo-skills/commit-message/SKILL.md`(投影帶大家看 frontmatter 和內文結構)。
2. 複製到練習專案:`cp -r demo-skills/commit-message .claude/skills/`
3. 改幾行程式碼,輸入 `/commit-message`,看它依 Conventional Commits 產生訊息。
4. **順手秀即時生效**:現場把 SKILL.md 裡的「訊息用英文」改成「訊息用繁體中文」,再跑一次——不用重開,直接變(呼應 3-1)。

### Demo 2:從零建立一個 Skill(11 min)

現場帶大家做「作業繳交檢查」Skill(`demo-skills/homework-check/`):

1. `mkdir -p .claude/skills/homework-check`
2. 現場打(或貼)SKILL.md——邊打邊講 frontmatter 規則(name 小寫連字號、目錄名 = 指令名)
3. **加分演出(description 對照實驗)**:
   - 先用爛的 description(「一個檢查作業的工具」),用自然語言說「幫我看看作業能不能交」→ 大概率不觸發
   - 改成觸發條件式寫法 → 再說一次同樣的話 → 自動觸發
   - 🗣️「五秒鐘,你們記住了 description 該怎麼寫。」
4. 對「故意不合規範」的作業資料夾跑 `/homework-check`,看它列出問題清單。

---

## 六、進階概念 + QA + 反思引導(10 min)

### 進階(3 min)

- **Progressive Disclosure(三層載入)**:name+description 常駐(每個 skill 幾十 token)→ SKILL.md 本體(相關才讀)→ scripts/references(需要才用)。所以裝幾十個也不會塞爆 context。
- Skill 裡的**可執行腳本**讓 AI 直接跑現成程式,不用每次重新生成,結果更穩定。
- 官方 **skill-creator**:訪談式引導你產生 SKILL.md,還會自動建測試案例(`npx skills add anthropics/skills --skill skill-creator` 就能裝)。

### QA 講者小抄(不放 slide)

| 可能的問題 | 現場答法 |
|---|---|
| 裝很多個會不會塞爆 context? | 不會,常駐的只有每個 skill 一行 description。 |
| 跟 MCP 是什麼關係? | 一句話:Skill 是「工作手冊」,MCP 是「手」,互補不衝突。完整分析在補充包。 |
| npx skills 和 /plugin 該用哪個? | 都行。npx 是跨工具的開放生態系(Cursor 也吃);/plugin 是 Claude Code 原生。個人建議:抄別人的用 npx,官方文件包用 /plugin。 |
| description 該多長? | 重點是把「觸發情境」列具體,不是長度。 |
| 網頁版 Claude 能用嗎? | 可以,Customize → Skills 上傳 zip(Pro 以上)。 |
| 安全嗎? | 能跑程式碼 = 裝軟體,只裝可信來源,裝前掃一眼內文。 |

### 反思問題(對應 Issue 的反思格式)

1. 你的日常流程裡,有哪件事每次都在重複貼指令?
2. 如果要為你的專題做一個 Skill,你會做什麼?

### 結尾

發放補充包連結:Skills 與 MCP 的完整發展史、深入對比、兩個延伸實作題。

---

## 參考資料

- Claude Code Skills 官方文件:https://code.claude.com/docs/en/skills
- 官方 skill 範例庫:https://github.com/anthropics/skills
- skills CLI(Vercel Labs):https://github.com/vercel-labs/skills / https://skills.sh
- Agent Skills 開放標準:https://agentskills.io