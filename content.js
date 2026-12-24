/*
 * 网站的全部内容都在这个文件里。改这里就够了，不需要动 HTML / CSS / JS。
 * 留空（"" 或 []）的字段，页面上会自动隐藏对应的部分。
 * 内容来源：英文简历（2026-10）、中文简历（2024-06）、硕士论文摘要、各篇论文摘要。
 */
window.SITE = {
  updated: "2026-12",

  profile: {
    name: "汪庆玉",
    title: "Qingyu Wang · 筑波大学博士生 · 计算机视觉",
    status: "在找研究实习",
    tagline:
      "我在筑波大学读博，主要研究事件视觉，用事件相机记录的亮度变化估计人体姿态、识别动作。另一条研究主线是 RAW 图像目标检测，我以第一作者完成的相关论文已被 WACV 2027 接收。",
    email: "wang.qingyu@image.iit.tsukuba.ac.jp",
    resume: "",
    facts: [
      { label: "所在地", value: "日本 · 筑波" },
      { label: "方向", value: "事件相机 · RAW 目标检测 · 图像恢复" },
      { label: "预计毕业", value: "2028 年 3 月" },
    ],
    links: [
      { label: "GitHub", url: "https://github.com/betrian0928" },
      { label: "ORCID", url: "https://orcid.org/0009-0005-7081-0484" },
      { label: "Google Scholar", url: "" }, // 有的话把链接填在这里
    ],
  },

  about: [
    "相机的图像处理流程越复杂，目标检测就越准吗？在 WACV 2027 这篇论文中，我们固定了 10 个图像处理算子，只改变它们的组合方式。搭配 Faster R-CNN 时，简单的稠密混合在 5 个 RAW 数据集中的 4 个上取得了可学习图像信号处理（ISP）方法中最高或并列最高的 mAP。",
    "事件相机只记录亮度变化，怎样从这些稀疏的信号中看出一个人在做什么？在 EventAction 中，我们先估计人体关节的位置，再从关节的运动轨迹识别动作。为了让采集更方便，我们还开发了 EVpocket，让一部手机就能同步记录事件流、视频和惯性数据。",
    "从硕士阶段起，我就专注于目标检测和图像恢复的算法设计。我在南京航空航天大学研究了如何去除噪声、保留细小目标的边缘，并在硕士论文中用工业 X 射线焊缝图像验证这些算法。",
    "我正在寻找研究实习，预计 2028 年 3 月博士毕业，之后希望继续从事计算机视觉研究与算法开发。",
  ],

  /*
   * 项目与研究。type 为 "project"（项目）或 "research"（研究），用于首页筛选。
   * id 会出现在链接里（#/work/<id>），用英文小写和连字符。
   * sections 是详情页正文：每节可以有 text（段落）和 / 或 list（要点）。
   */
  works: [
    {
      id: "isp-aggregation",
      type: "research",
      title: "RAW 图像目标检测需要复杂的 ISP 聚合吗？",
      period: "WACV 2027 · 已接收",
      role: "第一作者，与 NEC 合作",
      summary:
        "我们在 5 个 RAW 数据集上对比了不同的图像信号处理（ISP）策略。10 个算子的输出高度相关，保留它们共有的图像结构，简单的加权组合就能取得很好的检测精度。",
      tags: ["RAW 图像", "可学习 ISP", "目标检测", "Faster R-CNN"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "问题",
          text: "相机里的 ISP 是给人眼调的，不是给检测器调的，所以大家开始直接在 RAW 上做可学习的 ISP。最近的方法在「怎么选、怎么融合多个 ISP 算子」上越做越复杂，但也有很简单的方法能拿到差不多的结果。我们想知道：聚合这一步做复杂，检测精度真的会变好吗？",
        },
        {
          heading: "做法",
          list: [
            "用同一组算子、同一个参数生成器，分别搭稀疏和稠密两种聚合策略，保证对比是公平的",
            "在 5 个 RAW 检测数据集、2 类检测器上比较",
            "提出一个很透明的稠密混合：逐像素、逐颜色通道的凸组合，不加任何融合模块",
            "回头去看算子库本身：分析 10 个算子输出之间的相关性和梯度",
          ],
        },
        {
          heading: "结果",
          list: [
            "各种聚合方式之间的 mAP 差距都不大",
            "这个最简单的稠密混合，在 Faster R-CNN 下 5 个数据集里有 4 个是可学习 ISP 方法中最好或并列最好",
            "10 个算子的输出高度相关，相关矩阵的有效秩只有 1.16–1.44（满秩是 10）",
            "更大范围的聚合策略对比里，LOD-Dark 上 6 种、PASCALRAW 上 5 种策略的 mAP 分别落在 0.9 和 1.0 的区间内",
            "强行把各算子的输出拉开，检测精度反而下降，mAP75 掉得最多",
          ],
        },
        {
          heading: "结论",
          text: "在这类并行算子库的 ISP 里，把聚合做得更复杂意义不大，更重要的是保住各个 ISP 变换之间共享的图像结构。论文已被 WACV 接收。",
        },
      ],
    },
    {
      id: "evpocket",
      type: "project",
      title: "EVpocket：把事件相机直接接到手机上",
      period: "2026 · ACCV 2026 Workshop",
      role: "第一作者，开源项目",
      summary:
        "我们开发了一个开源 Android 平台，通过 USB 驱动 IMX636 事件相机，同时记录事件流、手机视频和惯性数据。我们还在手机上测量了基于图结构的检测器的推理延迟，发现一半以上的时间花在 GPU 执行之外。",
      tags: ["事件相机", "Android", "端侧推理", "多模态采集", "开源"],
      cover: "",
      links: [{ label: "代码", url: "https://github.com/betrian0928/EVpocket" }],
      sections: [
        {
          heading: "为什么做",
          text: "采事件相机数据一般要靠一台电脑来控制传感器、预览和存储。做移动感知或者具身智能的时候，带着电脑到处采数据很麻烦。",
        },
        {
          heading: "做了什么",
          list: [
            "手机作为 USB 主机直接驱动 IMX636 事件相机",
            "同时录制事件流、手机视频和惯性数据",
            "传感器控制、标定、回放都在手机上完成",
            "每次录制都做校验，细到数据块和传感器时间线两个层面",
          ],
        },
        {
          heading: "移动端推理与多模态对齐",
          list: [
            "在普通手机上，图结构的 RGB–事件检测器省下来的计算量并不决定延迟：平均一次调用有一半以上的时间花在 GPU 执行之外",
            "图会随着场景活动变大，所以状态容量必须提前设上限",
            "真正决定开销的是变长状态、不规则的数据搬运，以及主机和加速器之间的协调；增量复用还会被池化限制住，因为池化会把局部变化扩散出去",
            "在 DSEC 上做了对照实验：RGB 和事件之间残留的错位会拉低融合效果，一个不用训练的全局校正就能找回大部分精度",
          ],
        },
        {
          heading: "发表",
          text: "ACCV 2026 Workshop on Advances in Event-based Computer Vision（AECV），大阪。代码和测量工具都开源了。",
        },
      ],
    },
    {
      id: "eventaction",
      type: "research",
      title: "EventAction：用事件相机和 Vision Mamba 做动作识别",
      period: "2025 – 2026 · VISAPP 2026",
      role: "第一作者",
      summary:
        "我们设计了两阶段模型，先从稀疏事件流中估计人体姿态，再根据骨架序列识别动作。在 CDEHP 上对比的四种模型组合中，EventAction 的整体识别准确率最高。",
      tags: ["事件相机", "Vision Mamba", "人体姿态估计", "动作识别"],
      cover: "",
      links: [{ label: "论文", url: "https://doi.org/10.5220/0014489100004084" }],
      sections: [
        {
          heading: "问题",
          text: "事件相机时间分辨率高、延迟低、动态范围大，在夜间这类 RGB 相机吃力的场景里很有优势。但它输出的是稀疏的亮度变化，现有的人体动作识别方法没法直接处理。",
        },
        {
          heading: "方法",
          list: [
            "第一阶段 EventMambaPose：基于 Vision Mamba 的事件姿态估计器，加了 MamLSTM 模块，从稀疏事件里提取时空依赖",
            "第二阶段 MambaAction：基于骨架的动作识别，用了位置编码和倒置 3D 卷积来做时空建模",
          ],
        },
        {
          heading: "结果",
          list: [
            "在公开数据集 CDEHP 和 DHP19 上，EventMambaPose 的事件姿态估计达到了当时最好的结果",
            "MambaAction 在 CDEHP 上的准确率超过了已有基线",
          ],
        },
        {
          heading: "发表",
          text: "VISAPP 2026，第 2 卷，第 477–484 页。2026 年 3 月在西班牙马贝拉做了报告。",
        },
      ],
    },
    {
      id: "xray-weld",
      type: "research",
      title: "图像恢复与小目标检测算法设计（硕士研究）",
      period: "2021 – 2024",
      role: "硕士课题，导师：王海涛教授",
      summary:
        "我设计了带门控归一化的两阶段图像恢复网络，并改进了 YOLO 检测器，让它能结合浅层纹理和深层语义来定位细小目标。硕士论文将这些方法应用于工业 X 射线焊缝缺陷检测。",
      tags: ["图像恢复", "目标检测", "YOLO", "工业检测", "PyTorch"],
      cover: "",
      links: [{ label: "期刊论文", url: "https://doi.org/10.1007/s10044-024-01393-7" }],
      sections: [
        {
          heading: "背景",
          text: "焊缝有没有缺陷直接影响焊接结构的性能，X 射线检测能看出缺陷的类型和位置，现在也逐渐从人工评片转向算法检测。但焊缝图本身质量差，算法精度又不够，这两件事卡住了实际应用。课题来自承压类设备 DR 缺陷智能识别项目。",
        },
        {
          heading: "数据",
          list: [
            "学了评片的先验知识之后自己标注，建了一个几千张图的焊缝数据集，包含 5 种缺陷类型和焊缝信息",
            "研究了成像过程中噪声的来源和类型",
            "在南京华建检测实习期间收集了一部分缺陷数据，做了初步验证",
          ],
        },
        {
          heading: "图像恢复",
          list: [
            "提出一个双阶段的图像恢复网络",
            "设计了门控实例归一化模块（GIN），引入了全局响应归一化（GRN）",
            "在 GDXray 和自建数据集上，不同噪声等级下 PSNR 最高达到 41.46 dB",
            "这部分工作发表在 Pattern Analysis and Applications（2025）",
          ],
        },
        {
          heading: "缺陷检测",
          list: [
            "改进了一个基于 YOLO 的检测算法：用低阶、高阶特征聚合模块把边缘纹理和语义信息合起来",
            "加了多分支特征提取模块，用更快的自注意力和前馈网络",
            "比基线模型 AP 高 2.1%，AP50 高 1.5%，推理速度 417 FPS",
            "更早的一版基于改进 RetinaNet，发表在 2023 远东无损检测新技术论坛",
          ],
        },
      ],
    },
    {
      id: "robotic-hand",
      type: "project",
      title: "柔性关节机械手和力反馈手套的协同控制",
      period: "2022.05 – 2022.08",
      role: "项目核心成员",
      summary:
        "一只多自由度、刚柔结合的仿生机械手，和力反馈手套无线联动，能做多种手势，也能抓日常生活里不同形状的东西。拿了第四届中国研究生机器人创新设计大赛三等奖。",
      tags: ["机器人", "力反馈", "传感器", "竞赛"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "做了什么",
          list: [
            "参与设计刚柔结合的仿生机械手，把力传感器和姿态传感器布置到手指结构里，让抓握更准、更能自适应",
            "机械手和手套之间用无线通信",
            "手套端做了无线的力反馈装置，实现两端的协同和交互控制",
          ],
        },
        {
          heading: "结果",
          text: "机械手能完成多种手势动作，能抓握不同形状的日常物体。2022 年 8 月获「申昊杯」第四届中国研究生机器人创新设计大赛三等奖。",
        },
      ],
    },
    {
      id: "ultrasonic-stress",
      type: "project",
      title: "钢结构桥梁焊缝残余应力的超声波时差法检测",
      period: "2021.12 – 2022.12",
      role: "项目核心成员",
      summary:
        "用超声波时差法测钢结构桥梁焊缝里的残余应力。我负责设计试块和检测方案，研究检测参数对结果的影响。",
      tags: ["无损检测", "超声波", "实验设计"],
      cover: "",
      links: [],
      sections: [
        {
          heading: "做了什么",
          list: [
            "根据焊缝残余应力的实际结构和可能出现的问题，设计了三种检测试块",
            "针对发射点和接收点的间隔、低应力、工件表面粗糙度这些因素，设计了检测方案",
            "整理实验并撰写报告",
          ],
        },
      ],
    },
  ],

  publications: [
    {
      title: "Why ISP Aggregation Is Fungible: Structure-Preserving Mixing for RAW Object Detection",
      authors: "Qingyu Wang, Feiyu Ge, Yuka Ogino, Takahiro Toizumi, Atsushi Ito, Masato Tsukada",
      venue: "IEEE/CVF Winter Conference on Applications of Computer Vision (WACV)，已接收",
      year: "2027",
      url: "",
    },
    {
      title: "EVpocket: Portable Multimodal Event Capture and On-Phone Processing",
      authors: "Qingyu Wang, Xingzhen Song, Kaihang Zhang, Kaixu Chen, Zihang Xie, Masato Tsukada",
      venue: "ACCV Workshop on Advances in Event-based Computer Vision (AECV)",
      year: "2026",
      url: "",
    },
    {
      title: "EventAction: Vision Mamba-Based Event-Driven Action Recognition",
      authors: "Qingyu Wang, Xingzhen Song, ChungSheng Chang, Feiyu Ge, Eisuke Sato, Masato Tsukada",
      venue: "VISAPP, Vol. 2, pp. 477–484",
      year: "2026",
      url: "https://doi.org/10.5220/0014489100004084",
    },
    {
      title: "Gated normalization unit for image restoration",
      authors: "Qingyu Wang, Haitao Wang, Luyang Zang, Yi Jiang, Xinyao Wang, Qiang Liu, Dehai Huang, Binding Hu",
      venue: "Pattern Analysis and Applications, Vol. 28, Article 16",
      year: "2025",
      url: "https://doi.org/10.1007/s10044-024-01393-7",
    },
    {
      title: "基于改进 RetinaNet 的 X 射线图像焊缝缺陷检测",
      authors: "汪庆玉, 王海涛, 牛焦稼 等",
      venue: "远东无损检测新技术论坛论文集，天津",
      year: "2023",
      url: "",
    },
  ],

  experience: [
    {
      period: "2025.04 – 至今",
      org: "筑波大学",
      role: "博士 · 知能机能系统（Intelligent and Mechanical Interaction Systems）",
      desc: "师从塚田正人（Masato Tsukada）教授，主攻事件视觉中的人体姿态估计与动作识别，同时研究面向目标检测的 RAW 图像处理。获 JST SPRING 博士生资助。",
    },
    {
      period: "2021 – 2024",
      org: "南京航空航天大学",
      role: "硕士 · 电子信息",
      desc: "师从王海涛教授，研究目标检测和图像恢复算法。硕士论文以 X 射线焊缝图像为应用场景，验证了图像去噪与小缺陷检测方法。",
    },
    {
      period: "2022.09 – 2022.12",
      org: "南京华建检测技术有限公司",
      role: "实习 · X 射线检测",
      desc: "学习射线检测和成像原理，分析实验数据，收集焊缝缺陷数据集，为后面的智能缺陷检测做了初步验证。",
    },
    {
      period: "2017.09 – 2021.06",
      org: "南京工程学院",
      role: "本科 · 自动化（数控技术）",
      desc: "",
    },
  ],

  skills: [
    { group: "研究方法", items: ["图像恢复", "目标检测", "事件视觉", "数据集构建与标注", "实验设计"] },
    { group: "编程与工具", items: ["Python", "PyTorch", "TensorFlow", "MATLAB", "LaTeX", "C（基础）"] },
    { group: "语言", items: ["中文（母语）", "英语（TOEFL 80 / TOEIC 800）", "日语（JLPT N2）"] },
    {
      group: "奖项",
      items: [
        "JST SPRING 博士生资助（2025）",
        "中国研究生机器人创新设计大赛三等奖（2022）",
        "南京工程学院科远奖学金（2020）",
        "中国电机工程学会杯全国大学生数学建模竞赛三等奖（2019）",
      ],
    },
  ],
};
