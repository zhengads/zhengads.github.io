# 页边手记

[打开个人网站](https://zhengads.github.io/)

## 写一篇文章

1. 登录 GitHub，选择[写阅读笔记](https://github.com/zhengads/zhengads.github.io/new/main/content/reading?filename=my-reading-note.md&value=---%0Atitle%3A%20%22%E7%AC%94%E8%AE%B0%E6%A0%87%E9%A2%98%22%0Adate%3A%20YYYY-MM-DD%0Asource_title%3A%20%22%E5%8E%9F%E6%96%87%E6%A0%87%E9%A2%98%22%0Asource_url%3A%20%22%22%0A---%0A%0A)或[写日常博客](https://github.com/zhengads/zhengads.github.io/new/main/content/blog?filename=my-blog-post.md&value=---%0Atitle%3A%20%22%E5%8D%9A%E5%AE%A2%E6%A0%87%E9%A2%98%22%0Adate%3A%20YYYY-MM-DD%0A---%0A%0A)。两个入口都已填好 Markdown 开头。
2. 给文件取一个简短、独有的名字，例如 `on-rereading.md`。它会成为文章网址的一部分。
3. 填好标题和发布日期，把 `YYYY-MM-DD` 换为实际日期，例如 `2026-11-28`。阅读笔记还可以填写原文标题和链接。在第二个 `---` 之后写正文。
4. 用 **Commit changes** 提交到 `main`。如果选择新分支，合并回 `main` 后会发布。部署完成后，文章会自动出现在首页、相应栏目和 RSS 里。[查看发布进度](https://github.com/zhengads/zhengads.github.io/actions/workflows/pages.yml)

可以在开头加一行 `description: "一句话摘要"`，显示在文章列表中。已发表文章可以在 [阅读笔记目录](content/reading) 或 [博客目录](content/blog) 找到并编辑。

## 本地写作

安装标准版 Hugo 0.170.1，在仓库根目录运行：

```sh
hugo new content reading/on-rereading.md
hugo server -D
```

博客文章用 `hugo new content blog/my-entry.md`。新建文章默认带有 `draft: true`，本地预览满意后改成 `false` 并提交。如果希望草稿内容保持私密，请先存放在本地，公开仓库里的 Markdown 源文件对访客可见。

## 站点素材

首页木版画为 Ryūryūkyo Shinsai 的《Books》，19 世纪，大都会艺术博物馆藏，馆方以 CC0 提供图像。[馆藏记录](https://www.metmuseum.org/art/collection/search/54838) · [开放获取政策](https://www.metmuseum.org/hubs/open-access)

标题使用 Noto Serif SC 的字形子集，授权随字体附在 [OFL.txt](static/fonts/OFL.txt)。
