# SONDER 專屬網站 — GitHub Pages 上線包

這是 SONDER 展覽網站的純靜態版本。把這個資料夾裡的檔案上傳到 GitHub，就能得到一個不用登入、拿到網址就能打開的公開網站。

- 妳的 GitHub 帳號：**PinkCoffinBoard**
- 預計的公開網址：**https://pinkcoffinboard.github.io/sonder/**

---

## 資料夾裡有什麼

| 檔案 | 是什麼 |
| --- | --- |
| `index.html` | 網站首頁（整個網站的入口） |
| `tour.html` | 展覽導覽頁（點首頁的「開始探索」會打開它） |
| `assets/` | 所有的圖片、音樂和程式檔案，**整個資料夾都要一起上傳，不要打開它、不要改裡面的檔名** |
| `site-config.js` | 網站設定檔。之後接留言區時，只需要改這一個檔案的一行字（見下方「留言區設定」） |
| `.nojekyll` | 一個讓 GitHub Pages 正確讀取網站的小檔案，照常上傳就好，不用管它 |
| `README.md` | 就是妳正在看的這份說明 |

---

## 上線步驟

### 步驟一：登入 GitHub

1. 打開 [https://github.com](https://github.com)，用妳的帳號 **PinkCoffinBoard** 登入。

### 步驟二：建立一個新倉庫（repository）

1. 點右上角的「＋」號，選 **New repository**。
2. 在 **Repository name** 欄位輸入：`sonder`（要一字不差，這個名字會決定網址）。
3. 下面的 **Public** 保持勾選（公開，任何人都能看）。
4. 其他選項都不用動，拉到最下面點綠色的 **Create repository**。

### 步驟三：上傳網站檔案

1. 在剛建好的倉庫頁面，點 **uploading an existing file**（在頁面中間附近，藍色字）。
   如果沒看到這行字：點右上方的 **Add file** 按鈕 → 選 **Upload files**，效果一樣。
2. 打開電腦裡的 `sonder` 資料夾，**把裡面的檔案和 `assets` 資料夾全部選起來**，拖進 GitHub 的上傳框。
   ⚠️ 注意：是上傳資料夾「裡面」的東西，**不要把 `sonder` 資料夾本身拖進去**，不然網址會多出一層、網站會打不開。
   ⚠️ `.nojekyll` 是隱藏檔案，如果在資料夾裡沒看到它也沒關係，網站還是能運作；有看到就一起上傳。
3. 等所有檔案都上傳完（進度條跑完），拉到下面點綠色的 **Commit changes**。

### 步驟四：開啟 GitHub Pages

1. 在倉庫頁面上方點 **Settings**（齒輪圖示）。
2. 在左邊的選單點 **Pages**。
3. 在 **Build and deployment** 區塊，**Source** 選 **Deploy from a branch**。
4. 下面的 **Branch** 選 **main**，後面的資料夾選 **/ (root)**，點 **Save**。

### 步驟五：打開妳的網站 🎉

1. 等大約 1～3 分鐘（GitHub 需要一點時間把網站放上線）。
2. 打開這個網址：**https://pinkcoffinboard.github.io/sonder/**
3. 看到 SONDER 的載入動畫，就代表出道成功了！

> 如果打開是 404 錯誤，先等 5 分鐘再重新整理一次；還是 404 的話，回到步驟四確認 Pages 的設定有存好。

---

## 留言區設定（Cusdis）

網站其他部分上線後就能直接用，**只有留言區需要多做這一段**：留言區使用免費的 Cusdis 留言小工具（訪客不用註冊、不用登入就能留言）。在完成下面的設定之前，留言區會先顯示「正在準備中」，不會出錯。

### 1. 註冊 Cusdis 並取得 app id

1. 打開 [https://cusdis.com](https://cusdis.com)，點 **Sign in**（或 Get Started），用妳的 GitHub 帳號登入（Cusdis 支援用 GitHub 登入，不用再記一組密碼）。
2. 登入後在後台點 **New App**（新增應用），名字隨意取，例如 `SONDER`，建立。
3. 點進這個 App，在它的頁面裡找到 **app id**（一串英文字母和數字組成的編號，通常在 Embed／嵌入碼或設定頁面裡可以看到）。先把這串 app id 複製起來。

### 2. 把 app id 填回網站

1. 在電腦裡打開這個資料夾中的 **`site-config.js`**（用記事本或任何文字編輯器都可以）。
2. 找到 **第 7 行**：

   ```
   window.SONDER_CUSDIS_APP_ID = "在這裡貼上你的 Cusdis app id";
   ```

3. 把引號裡面的 `在這裡貼上你的 Cusdis app id` 這幾個字**整段換成**妳剛剛複製的 app id（引號要留著，不要刪掉），存檔。
4. 回到 GitHub 的 `sonder` 倉庫，點開 `site-config.js` 這個檔案，點右上角的**鉛筆圖示**（Edit），把內容換成妳改好的版本；或是用步驟三的方法重新上傳這個檔案覆蓋舊的。
5. 等 1～3 分鐘後重新整理網站，點進「留言區」——留言框出現了，就設定完成！

### 3. 留言管理小提醒

- 訪客的留言**不會馬上公開**：要先到 Cusdis 後台按核准（Approve），留言才會出現在網站上。這樣可以擋掉廣告和奇怪的留言。
- 之後想看留言、核准或刪除留言，都是到 Cusdis 後台操作，不用動網站檔案。
- Muse 版網站（在 Muse 裡打開的那個）的留言區和這個 GitHub 版是**分開的兩套**，留言不會互通，這是正常的。

---

## 之後要更新網站時

如果網站有新版本（例如換了新圖、新 prompt），把新版的檔案用步驟三的方法重新上傳、覆蓋同名檔案就好，Pages 會自動更新，不用重新設定。

唯一例外：`site-config.js` 如果妳已經填好 Cusdis app id，之後上傳新版時**不要覆蓋它**（新版包裡的 `site-config.js` 是還沒填的版本）。如果不小心覆蓋了，照上面「留言區設定」的第 2 步再填一次就好。
