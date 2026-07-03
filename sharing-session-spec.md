# 🧩 任務規格

### 1. 任務名稱

> [Sharing Session] Claude Code Skills 介紹與實作應用

　
### 2. 任務說明

此任務的目的是透過分享會,帶你理解 Claude Code 的 **Skills(技能)** 是什麼、它如何讓 AI 助手具備可重複使用的專業能力,以及如何在自己的開發流程中建立與使用 Skill。

在分享會中,你會:

- 認識 Skill 的核心概念:一個包含 `SKILL.md` 的資料夾,把「指令、腳本、參考資源」打包成 AI 可以隨時載入的能力。
- 了解 Skill 與 CLAUDE.md、Slash Command 的差異與適用時機。
- 看到實際示範:從零建立一個 Skill(撰寫 frontmatter 的 `name` 與 `description`)、放到 `.claude/skills/` 專案層級或 `~/.claude/skills/` 個人層級,並在對話中以 `/skill-name` 呼叫或讓模型自動觸發。
- 了解 Progressive Disclosure(漸進式載入)的設計:為什麼 Skill 不會浪費 context,只在需要時才被讀取。

完成本任務後,你將會:

- 能分辨 Skill、CLAUDE.md、Slash Command 三者的用途與差異。
- 知道如何安裝、呼叫別人寫好的 Skill。
- 能動手建立一個屬於自己的 Skill,應用在日常開發或專題中。

　

### 3. 學習目標

- 能說明什麼是 Claude Code Skill,以及它解決了什麼問題(重複貼指令、context 浪費、能力無法共享)。
- 能以自己的話整理這場分享的 2–3 個關鍵重點。
- 能舉例說明一個可以應用在自己專題/作品中的 Skill(例如:自動產生 commit message 規範、SCSS 編譯檢查、作業繳交格式檢查)。
- 能提出至少 1 個你仍有疑問、或想在未來深入研究的方向(例如:Skill 與 MCP 的搭配、如何讓 Skill 自動觸發)。

　

### 4. 前置條件

- 電腦已安裝 Claude Code(CLI 或 VS Code 擴充皆可)。
- 已具備基本的 Claude Code 使用經驗(至少實際對話操作過一次)。
- 了解 Markdown 基本語法。

　

### 5. 任務步驟/要求

1. **MM/DD HH:MM** 準時參加分享會。
2. 分享會結束後,於截止時間前,在本 Issue 下方使用「9. 學生回覆格式」撰寫學習反思。

　

### 6. 驗收標準

以下條件皆達成時,視為任務完成:

- 已實際參加本次分享會。
- 已於截止時間前,在本 Issue 下方使用「9. 學生回覆格式」提交學習反思。

　

### 7. 參考資源

- [Claude Code Skills 官方文件](https://code.claude.com/docs/en/skills)
- [Agent Skills 介紹(Anthropic Engineering Blog)](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)
- [anthropics/skills — 官方 Skill 範例庫](https://github.com/anthropics/skills)
- [Notion 補充資料](https://app.notion.com/p/MCP-Agent-Skills-39189f95fbbb80ddb10bd2fc9c8994d0)

　

### 8. 任務等級與時間預估

- 難度等級:⭐
- 預估花費時間:`1.5` 小時(分享會 1 小時 + 反思 0.5 小時)
- 截止日期:`YYYY/MM/DD HH:MM`

　

### 9. 學生回覆格式(請完成後依此格式留言)

```md
### 🧠 學習反思
1. 這個任務中,你新學到或釐清了什麼?(例如:Skill 和 CLAUDE.md 的差異、Skill 的資料夾結構)
   - …
2. 分享中哪一個 Skill 示範或使用情境最讓你有感?為什麼?
   - …
3. 你打算為自己的專題/個人作品建立什麼 Skill?它會幫你解決什麼重複性的問題?
   - …

---

### ⏱ 實際花費時間
- 實際花費時間:`__` 小時
- 與預期有沒有落差?原因是什麼?
  - …
- 想感謝的人:
  - …
```
