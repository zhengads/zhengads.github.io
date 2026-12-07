# 郑铭梁 · Zheng Mingliang

[打开个人网站](https://zhengads.github.io/)

首页介绍教育背景、研究兴趣和代表项目。编辑 [个人简介、研究兴趣和项目](content/_index.md) 即可同步更新首页和独立栏目。点击顶部导航可跳到首页的相应章节。每个章节内也有链接通往独立栏目或具体作品。

## 写一篇文章

1. 登录 GitHub，选择[写阅读笔记](https://github.com/zhengads/zhengads.github.io/new/main/content/reading?filename=my-reading-note.md&value=---%0Atitle%3A%20%22%E7%AC%94%E8%AE%B0%E6%A0%87%E9%A2%98%22%0Adate%3A%20YYYY-MM-DD%0Asource_title%3A%20%22%E5%8E%9F%E6%96%87%E6%A0%87%E9%A2%98%22%0Asource_url%3A%20%22%22%0A---%0A%0A)或[写日常博客](https://github.com/zhengads/zhengads.github.io/new/main/content/blog?filename=my-blog-post.md&value=---%0Atitle%3A%20%22%E5%8D%9A%E5%AE%A2%E6%A0%87%E9%A2%98%22%0Adate%3A%20YYYY-MM-DD%0A---%0A%0A)。两个入口都已填好 Markdown 开头。
2. 给文件取一个简短、独有的名字，例如 `on-rereading.md`。它会成为文章网址的一部分。
3. 填好标题和发布日期，把 `YYYY-MM-DD` 换为实际日期，例如 `2026-11-28`。阅读笔记还可以填写原文标题和链接。在第二个 `---` 之后写正文。
4. 用 **Commit changes** 提交到 `main`。如果选择新分支，合并回 `main` 后会发布。部署完成后，文章会自动出现在首页、相应栏目和 RSS 里。[查看发布进度](https://github.com/zhengads/zhengads.github.io/actions/workflows/pages.yml)

可以在开头加一行 `description: "一句话摘要"`，显示在文章列表中。已发表文章可以在 [阅读笔记目录](content/reading) 或 [博客目录](content/blog) 找到并编辑。

给文章加上 `tags: ["RSI"]`，网站就会将它列在 [RSI 标签页](https://zhengads.github.io/tags/rsi/)。同一篇文章可以填写多个标签，新标签会自动出现在[标签索引](https://zhengads.github.io/tags/)中。

## 本地写作

### 力扣热题 100

打开[百题目录](https://zhengads.github.io/leetcode/)，展开一道题即可查看简短思路及原题。点击该题的「在 GitHub 写笔记」会预填文件名、标题和题意。先写初稿的思路，再说明题解改了哪一步，用一个例子检验两种写法，最后附上可直接提交的完整代码。在 `recall` 中写一个下次想先自己回答的问题。提交到 `main` 后，部署会自动将这题加入「已写笔记」，并把写作入口替换为笔记链接。

也可以直接在 [content/leetcode](content/leetcode) 下按力扣题目网址的末段命名 Markdown 文件。例如[三数之和](content/leetcode/3sum.md)对应 `3sum.md`。题单及各题的第一遍提示集中在 [data/hot100.yaml](data/hot100.yaml)。

### 本地预览

安装标准版 Hugo 0.170.1，在仓库根目录运行：

```sh
hugo new content reading/on-rereading.md
hugo server -D
```

博客文章用 `hugo new content blog/my-entry.md`。新建文章默认带有 `draft: true`，本地预览满意后改成 `false` 并提交。如果希望草稿内容保持私密，请先存放在本地，公开仓库里的 Markdown 源文件对访客可见。

## 站点素材

首屏是用 ImageGen 为个人主页生成的《蜡笔小新》同人插画，画中小新和小白正看着一本摊开的研究笔记。本科毕业设计的配图取自[答辩幻灯片第 12 页](https://zhengads.github.io/projects/furanone-coupling/#slide-12)，展示高通量实验工作流。

MoodCut 方法图截自[项目团队演示](https://github.com/zhengads/MoodCut-dsa4213/releases/tag/Moodcut_presentation)。Comparing SLMs 的困惑度图依据[已公开的测试集结果](https://github.com/zhengads/Comparing-SLMs/blob/2eb6e2df580cb2f4762938373ed6cc508fc7a0a5/reference_results/language_models.csv)绘制。

Blog 栏目的木版画为 Ryūryūkyo Shinsai 的《Books》，19 世纪，大都会艺术博物馆藏，馆方以 CC0 提供图像。[馆藏记录](https://www.metmuseum.org/art/collection/search/54838) · [开放获取政策](https://www.metmuseum.org/hubs/open-access)

标题使用 Noto Serif SC 的字形子集，授权随字体附在 [OFL.txt](static/fonts/OFL.txt)。
