---
name: commit-message
description: 依照本 repo 的 conventional commit 規範產生 commit message。當使用者要 commit 程式碼、或要求撰寫 commit 訊息時使用。
---

# Commit Message 產生器

依照以下步驟為目前的變更產生並執行 commit:

1. 執行 `git status` 與 `git diff` 了解本次變更內容。
2. 依照本 repo 的 commit 規範撰寫訊息,格式為 `<type>: <描述>`:
   - `feat:` 新功能或新頁面
   - `fix:` 修正錯誤
   - `style:` 版面、樣式調整(不影響邏輯)
   - `refactor:` 重構(不改變行為)
   - `docs:` 文件、註解
3. 描述使用英文、祈使句、不超過 50 字元,例如 `feat: add profile picture to resume page`。
4. 先把擬好的 commit message 給使用者確認,確認後才執行 `git add` 與 `git commit`。
