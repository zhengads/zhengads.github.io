---
display_name: 郑铭梁
aliases:
  - /about/
research:
  - title: 智能体与工具的共同演化
    summary: 解一道题时，智能体怎样发现缺了哪种工具？我关心它能否自己写出或改进工具，以及它在后续任务中会怎样使用这些工具。
    full: 一个我反复追问的问题是，如果智能体改完工具后做对了原题，怎样知道它学到了可以复用的东西？我想在没见过的分子上观察它何时调用这个工具，以及调用后究竟解决了什么问题。
  - title: 分子生成中的上下文学习
    summary: 给模型一段分子描述时，什么样的例子能帮它写出正确的结构？我最近在探索让模型按题目选择和排列示例的方法。
    full: 两个例子可能共享同一个分子骨架，却在取代位置或立体构型上有关键差异。我对这种差异如何影响选例很感兴趣，也想了解换一批分子后，同一种选例策略是否仍然有效。
  - title: 化学信息学与立体化学
    summary: 从药学和有机化学出发，我也对分子结构如何影响反应结果感兴趣，尤其是手性催化剂与反应选择性的关系。
    full: 读反应数据时，我想知道，哪些结构差异可能解释产率或对映选择性的变化，哪些变化又来自反应条件。这样的化学问题也是我学习分子表示和机器学习的出发点。
projects:
  - name: α-卤代呋喃酮的偶联反应研究
    context: 武汉大学药学院 · 本科毕业设计
    image: work/furanone-workflow.webp
    image_url: /projects/furanone-coupling/#slide-12
    alt: 高通量实验工作流，依次展示实验设计、实验开展、实验处理和分析检测。
    url: /projects/furanone-coupling/
    description: 我用高通量实验筛选了 4 种镍催化剂与 24 种配体的组合，比较了温度和还原剂对偶联反应的影响，并用氢核磁共振谱表征了目标产物。
    links:
      - { label: 在线翻阅答辩幻灯片, url: "/projects/furanone-coupling/" }
  - name: MoodCut
    context: 多智能体协作 · 团队课程项目
    image: work/moodcut.webp
    alt: MoodCut 将同一份初稿送入三种对白审读流程，再交给相同的视频生成流程。
    url: https://zhengads.github.io/MoodCut-dsa4213/
    description: 我们用同一个故事比较三种对白审读方式。我设计了模块间共享的数据格式，并把审读环节的改动限制在对白上。演示页可以并排观看同一故事的三个版本。
    links:
      - { label: 观看样片, url: "https://zhengads.github.io/MoodCut-dsa4213/" }
      - { label: 项目代码, url: "https://github.com/zhengads/MoodCut-dsa4213" }
  - name: Comparing SLMs
    context: 小型语言模型 · 课程实验
    image: work/model-study.svg
    alt: 四种模型的 IMDb 测试集困惑度。Trigram 为 415.4，RNN 为 147.6，LSTM 为 182.2，Transformer 为 133.2。
    url: https://github.com/zhengads/Comparing-SLMs
    description: 我用 IMDb 影评比较了四种语言模型预测下一个词元的表现，也测试了预训练表示能否用于情感分类。仓库中保留了数据划分、训练代码和各项结果。
    links:
      - { label: 实验代码, url: "https://github.com/zhengads/Comparing-SLMs" }
      - { label: 查看结果, url: "https://github.com/zhengads/Comparing-SLMs/tree/main/reference_results" }
---

我在**新加坡国立大学**攻读 AI for Science 硕士，本科在**武汉大学**学习药学。

我研究化学任务中的**智能体与工具共同演化**。我想弄清楚，智能体在处理一个分子时积累的经验，怎样才能在遇到下一个分子时派上用场。
