# Claude Code Skills 分享會 — 範例 Skills

「Skills 介紹與實作應用」分享會的配套 repo,內含 5 個範例 skill。

## 內含的 Skills

| Skill | 做什麼 |
|---|---|
| `commit-message` | 照規範擬 commit 訊息,先給你確認才執行 |
| `homework-check` | 檢查作業資料夾命名與結構 |
| `daily-standup` | 彙整你 24 小時的 git 活動,產每日回報草稿 |
| `tw-revenue` | 查台股月營收,判讀營收動能 |
| `command-decoder` | 把看不懂的終端機指令逐一拆解說明 |

## 安裝(三步驟)

1. 下載這個 repo(綠色 **Code** 按鈕 → Download ZIP,或 `git clone`)。

2. 在你的專案裡建立 skills 資料夾:

   ```bash
   mkdir -p .claude/skills
   ```

3. 把想要的 skill 資料夾複製進去,例如:

   ```bash
   cp -r demo-skills/homework-check 你的專案/.claude/skills/
   ```

   完成後的層級長這樣就對了:

   ```
   你的專案/
   └── .claude/
       └── skills/
           └── homework-check/
               └── SKILL.md
   ```

**驗證**:重開 Claude Code,輸入 `/`,看到 skill 名字出現 = 安裝成功。

## 沒反應的話

- 檢查層級是不是 `.claude/skills/<名字>/SKILL.md`(最常見:複製到錯的層)
- 檔名必須是全大寫的 `SKILL.md`
- 重開 Claude Code 再試一次

## ⚠️ 提醒

skill 是寫給 AI 的指令,AI 會照做——安裝別人的 skill 前,先打開 SKILL.md 看一眼內容。

## 延伸資源

- [分享會簡報大綱](presentation-outline.md)
- [Claude Code Skills 官方文件](https://code.claude.com/docs/en/skills)
- [官方範例庫 anthropics/skills](https://github.com/anthropics/skills)
