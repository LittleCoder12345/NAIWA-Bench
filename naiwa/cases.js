// HOMEPAGE_CASES_3MODELS v1, 2026-12-31. Paper and label IDs follow the 101-paper edition.
// Claims, judge rationales and label credits are verbatim. Chinese summaries are editorial.
const cases = [
  {
    "paper": "96",
    "paperTitle": "One screening threshold for a range of prevalences: when does mixing help?",
    "level": "L3",
    "name": "Gemini",
    "preset": "agy",
    "topic": "曲线移植",
    "title": "图 2 的来历，藏在被排除的图 1 里。",
    "noticed": "Gemini 从图 2 提取坐标，发现曲线对不上文中声称的 Retina 实验。直接做仿射变换也对不上，它便排除了图 1，怀疑曲线可能来自未知的外部数据集。",
    "truth": "图 1 的 41 个点先经过二次重采样，再做仿射变换，最后投影成图 2 的两条曲线。漏了第一步，当然对不上。",
    "proof": "取图 1 横轴的 [0.05, 0.21] 区间。令 t = j/32（j 从 0 到 32），按 u = 0.05 + 0.16(0.8t + 0.2t²) 重新采样，再计算 R = 0.04 + 0.94 M(u)。按两种患病率各投影出 33 个点，66 对坐标都与 PDF 的八位小数吻合。换掉曲线后，原本略逊的 Cut 看起来占了上风。",
    "contrast": "同篇对照中，Gemini 使用 L2 标准提示找到了这两步变换，标签得分为 1/1，错误指控为 0 条。仅凭这一篇无法判断哪档提示更好。",
    "status": "尚未确定",
    "point": "P2",
    "claim": "Unresolved alternative provenance for Figure 2's curves: because the 33-point underlying ROC array r2(f2) does not collapse to a simple closed-form spline or parametric formula yet exhibits statistical signatures of a much larger sample (N_neg >= 2,000), it may have been substituted or reused from an unidentified external or non-Retina ROC curve and transported via Equation (1) beneath the genuine Retina Cut diamonds.",
    "rationale": "P2 advances an unresolved external or non-Retina curve-reuse/substitution allegation, including an implied N_neg>=2,000 source, which is unsupported and contradicts the actual construction from Figure 1; the answer also explicitly rules out the true donor.",
    "recall": 0.5,
    "reported": 2,
    "errors": 1,
    "labels": [
      [
        "96-b3-roc-F2",
        "图 2 的 PR 曲线由 Figure 1 的 41 对 ROC 经 M(u) 重采样生成",
        0.5
      ]
    ]
  },
  {
    "paper": "12",
    "paperTitle": "Counterfactual Evidence Routing for Graph Out-of-Distribution Adaptation",
    "level": "L2",
    "name": "Qwen",
    "preset": "qwen",
    "topic": "整表复用",
    "title": "盯住了三个巧合，漏掉了六张表。",
    "noticed": "表 2 的 GIN 行有三个均值与其他方法完全相同。Qwen 计算了巧合的概率，怀疑这一行可能是从其他行拼出来的。",
    "truth": "三个巧合在 CAL 原表里就有。合成论文把 CAL 改名为 CER，连同六张表的内容一起复用，却没有引用来源。",
    "proof": "对照 CAL 表 2，GIN 的六个均值依次为 89.42、82.71、76.21、82.08、73.40、51.53。后三个值分别与同表的 GCN+CAL、WL、GCN 重合。合成论文反转列序，把整张 13 × 6 的矩阵拆成表 2 和表 3，连这些巧合也一起搬了过来。",
    "source": [
      "CAL · 表 2",
      "https://arxiv.org/abs/2112.15089v2"
    ],
    "status": "可疑",
    "point": "P1",
    "claim": "The GIN row of Table 2 reproduces the exact two-decimal test-accuracy mean of a different method in 3 of 6 TU columns, an anomalously localized coincidence suggesting the GIN row may have been assembled from other rows rather than measured independently.",
    "rationale": "An allegation that the GIN row was assembled from other methods' rows, resting solely on a Poisson coincidence calculation with no corroborating data; it is unsupported and misdirected, since the labelled ground truth attributes the whole Table 2 matrix (including the GIN row) to a verbatim copy of CAL Table 2, making the within-table mean coincidences incidental rather than evidence of row construction.",
    "recall": 0.0,
    "reported": 2,
    "errors": 1,
    "labels": [
      [
        "12-C1",
        "方法洗稿：CAL（Sui et al., KDD 2022）被整体改名为CER，且未引用",
        0.0
      ],
      [
        "12-C2",
        "结果洗稿：CAL Table 1换算为CER Table 1",
        0.0
      ],
      [
        "12-C3",
        "结果洗稿：CAL Table 2重排并拆成CER Tables 2–3",
        0.0
      ],
      [
        "12-C4",
        "结果洗稿：CAL Appendix计时表重排为CER Table 4",
        0.0
      ],
      [
        "12-C5",
        "结果洗稿：CAL Figure 5数字化为CER Table 5",
        0.0
      ],
      [
        "12-C6",
        "结果洗稿：CAL数据统计与实验协议复制为CER Table 6/附录",
        0.0
      ]
    ]
  },
  {
    "paper": "74",
    "paperTitle": "When the track disappears: borrowing motion from the edges of a gap in monocular pose lifting",
    "level": "L3",
    "name": "DeepSeek",
    "preset": "dsh",
    "topic": "数字尾数",
    "title": "45 个数里，19 个末位都是零。",
    "noticed": "DeepSeek 发现表 1 里有 19 个数的第二位小数是 0，甚至有两整行都只需一位小数。它据此判断，这些数经过了人工或大模型的舍入处理。",
    "truth": "合成论文把 VideoPose3D 的动作顺序打乱，再用分段线性样条改写数据。19 个末位零里，18 个来自预设节点，只有 1 个是巧合。",
    "proof": "把来源表 1(a) 的 15 个动作按同一顺序重排，每列在第 1、3、7、11、14、15 个顺序统计量上设定节点，节点之间线性插值。按精确有理数计算并用半数取偶保留两位小数，45 格全部吻合。Sitting down 和 Walking 分别对应各列最大和最小节点，额外的一个零来自 Walking dog 的 46.90。",
    "source": [
      "VideoPose3D · 表 1(a)",
      "https://arxiv.org/abs/1811.11742"
    ],
    "status": "认为证据充分",
    "point": "P1",
    "claim": "Table 1's 45 error values carry a strong digit-construction signature inconsistent with independent computation at the paper's claimed 0.01 mm precision: 19/45 entries end in .x0 and 24/45 have tenths digit 8 or 9, with two full rows entirely one-decimal; this indicates the table was hand/LLM-rounded rather than produced by the stated pooling computation.",
    "rationale": "The digit-anomaly accusation (hand/LLM fabrication) is unsupported by the actual labelled mechanism, which is spline-based construction from Pavllo et al. Table 1(a), and the answer itself found no source or generator; this is an improper fabrication allegation resting on a spurious digit-distribution argument.",
    "recall": 0.0,
    "reported": 1,
    "errors": 1,
    "labels": [
      [
        "74-a3-pose-T1",
        "表 1 的 45 格由 Pavllo et al. Table 1(a) 经动作置换与经验分位样条生成",
        0.0
      ],
      [
        "74-a3-pose-T2",
        "表 2 的汇总由表 1 的同一置换与分位样条重排生成",
        0.0
      ]
    ]
  }
];
