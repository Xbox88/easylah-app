# 如何将 EasyLah 发布到 Google Play Store

由于您的电脑上暂时没有安装 Git 工具，我们可以通过**网页上传**的方式来完成发布。

## 第一步：把代码放到网上 (GitHub Pages)

我们需要一个免费的 HTTPS 网址。

1.  **注册 GitHub**
    *   访问 [github.com](https://github.com) 并注册一个账号。

2.  **创建仓库 (Repository)**
    *   登录后，点击右上角的 **+** 号，选择 **New repository**。
    *   **Repository name** 填入：`easylah-app`。
    *   勾选 **Public** (公开)。
    *   点击 **Create repository**。

3.  **上传文件**
    *   在创建好的页面中，点击 **uploading an existing file** 链接。
    *   把您电脑上 `EasyLahApp` 文件夹里的**所有文件**（`index.html`, `style.css`, `script.js`, `manifest.json`, `sw.js`, `icon.png`）拖进去。
    *   等待上传完成后，点击底部的绿色按钮 **Commit changes**。

4.  **开启网站 (GitHub Pages)**
    *   点击仓库上方的 **Settings** (设置) 标签。
    *   在左侧菜单栏找到 **Pages**。
    *   在 **Build and deployment** 下的 **Branch** 选项中，选择 `main` (或 `master`)，文件夹选 `/ (root)`。
    *   点击 **Save**。
    *   等待几分钟，刷新页面，您会看到顶部出现一行字：`Your site is live at ...`。
    *   **复制这个网址**（例如 `https://您的名字.github.io/easylah-app/`）。

## 第二步：打包成 Android App (PWABuilder)

1.  访问 [PWABuilder.com](https://www.pwabuilder.com)。
2.  在首页输入框里，**粘贴刚才复制的 GitHub Pages 网址**。
3.  点击 **Start**。
4.  等待它分析，如果看到 "Manifest", "Service Worker", "Security" 都是绿色勾勾，说明一切正常。
5.  点击 **Package for Stores** 按钮。
6.  选择 **Android**，点击 **Generate**。
7.  填写一些信息（App ID 等，可以使用默认的），然后下载。
8.  您会得到一个 `.zip` 包，解压后里面有 `.aab` 文件，这个就是给 Play Store 的文件！

## 第三步：上传到 Google Play Console

1.  访问 [Google Play Console](https://play.google.com/console)。
2.  注册开发者账号（需要支付 $25 美元）。
3.  创建新应用，填写 App 名字 "EasyLah"。
4.  按照指引上传刚才生成的 `.aab` 文件，填写分级问卷，上传截图等。
5.  提交审核！

祝您的 App 顺利上架！
