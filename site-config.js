// SONDER 網站設定檔（GitHub Pages 靜態版）
//
// 留言區使用 giscus（架在 GitHub 的 Discussions 上）。
// 要啟用留言區，只需要改這個檔案裡的兩個欄位：
//   第 15 行的 repoId、第 19 行的 categoryId
// （分類名稱在第 17 行，已先填好預設值，通常不用改。）
// 到 giscus.app 產生代碼、把值複製回來填上，存檔後重新整理網站就會生效，
// 不需要重新上傳其他檔案。完整步驟請看 README.md 的「留言區設定（giscus）」。
window.SONDER_STATIC = true;
window.SONDER_GISCUS = {
  // GitHub 倉庫（已填好，不用改）
  repo: "PinkCoffinBoard/sonder",
  // ↓↓↓ 下面兩個 Id 欄位是唯一需要妳填的地方 ↓↓↓
  // 倉庫 Id：giscus.app 代碼裡的 data-repo-id
  repoId: "R_kgDOWpcLDQ",
  // 分類名稱：giscus.app 代碼裡的 data-category（在 giscus.app 選了哪個分類就填哪個）
  category: "Announcements",
  // 分類 Id：giscus.app 代碼裡的 data-category-id
  categoryId: "DIC_kwDOWpcLDc4DO3pk",
};
