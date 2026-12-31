const setups = [
  {model: "GPT-6.3 Astra", harness: "Codex", preset: "gpt"},
  {model: "DeepSeek-V4.1-Flash-1214", harness: "DeepSeek Harness", preset: "dsh"},
  {model: "Qwen4-Max", harness: "Qwen Code", preset: "qwen"},
  {model: "MiniMax M4", harness: "MiniMax Code", preset: "mcode"},
  {model: "GLM-5.4", harness: "ZCode", preset: "zcode"},
  {model: "Gemini 4 Neon", harness: "Antigravity", preset: "agy"},
  {model: "Kimi K3.2 Flash", harness: "Kimi Code CLI", preset: "kimi"}
];

// CURRENT_RESULTS_101_L2_L3_20261231.md, sections 3.1–3.3 and 3.8.
// Percentages are the published percentages (0–100), not means of the two levels.
const results = {
  agy: {
    all: {"answers": 202, "recall": 80.49, "macro": 80.1, "strict": 64.27, "partial": 87.34, "detected": 90.57, "precision": 53.58, "integrity": 58.91, "allegations": 34, "minor": 121, "fp": 155, "extra": 243, "verdict": 0.9455, "evidence": 0.9397, "review": 18, "points": 963, "complete": 87, "zero": 9, "flagged": 24},
    L2: {"answers": 101, "recall": 79.78, "macro": 79.9, "strict": 62.53, "partial": 87.1, "detected": 90.32, "precision": 49.16, "integrity": 53.93, "allegations": 16, "minor": 71, "fp": 87, "extra": 142, "verdict": 0.9505, "review": 10, "points": 503},
    L3: {"answers": 101, "recall": 81.2, "macro": 80.29, "strict": 66.0, "partial": 87.59, "detected": 90.82, "precision": 58.42, "integrity": 64.39, "allegations": 18, "minor": 50, "fp": 68, "extra": 101, "verdict": 0.9406, "review": 8, "points": 460},
  },
  gpt: {
    all: {"answers": 202, "recall": 77.36, "macro": 78.08, "strict": 65.76, "partial": 81.39, "detected": 85.98, "precision": 41.94, "integrity": 54.55, "allegations": 3, "minor": 424, "fp": 427, "extra": 384, "verdict": 0.953, "evidence": 0.9508, "review": 40, "points": 1480, "complete": 93, "zero": 9, "flagged": 3},
    L2: {"answers": 101, "recall": 77.23, "macro": 77.77, "strict": 66.0, "partial": 80.89, "detected": 86.1, "precision": 40.01, "integrity": 51.94, "allegations": 2, "minor": 237, "fp": 239, "extra": 217, "verdict": 0.9455, "review": 22, "points": 811},
    L3: {"answers": 101, "recall": 77.48, "macro": 78.39, "strict": 65.51, "partial": 81.89, "detected": 85.86, "precision": 44.28, "integrity": 57.73, "allegations": 1, "minor": 187, "fp": 188, "extra": 167, "verdict": 0.9604, "review": 18, "points": 669},
  },
  qwen: {
    all: {"answers": 202, "recall": 56.2, "macro": 57.35, "strict": 40.82, "partial": 63.03, "detected": 68.36, "precision": 44.94, "integrity": 53.98, "allegations": 73, "minor": 194, "fp": 267, "extra": 142, "verdict": 0.8317, "evidence": 0.862, "review": 50, "points": 859, "complete": 50, "zero": 36, "flagged": 46},
    L2: {"answers": 101, "recall": 52.17, "macro": 53.72, "strict": 38.96, "partial": 57.32, "detected": 62.28, "precision": 43.06, "integrity": 50.93, "allegations": 29, "minor": 100, "fp": 129, "extra": 78, "verdict": 0.8267, "review": 26, "points": 418},
    L3: {"answers": 101, "recall": 60.24, "macro": 60.99, "strict": 42.68, "partial": 68.73, "detected": 74.44, "precision": 46.71, "integrity": 56.94, "allegations": 44, "minor": 94, "fp": 138, "extra": 64, "verdict": 0.8366, "review": 24, "points": 441},
  },
  dsh: {
    all: {"answers": 201, "recall": 53.3, "macro": 54.46, "strict": 39.05, "partial": 59.2, "detected": 64.05, "precision": 45.07, "integrity": 56.34, "allegations": 47, "minor": 227, "fp": 274, "extra": 121, "verdict": 0.8657, "evidence": 0.8623, "review": 45, "points": 822, "complete": 41, "zero": 37, "flagged": 36},
    L2: {"answers": 101, "recall": 49.5, "macro": 51.69, "strict": 37.47, "partial": 54.09, "detected": 58.81, "precision": 38.54, "integrity": 51.63, "allegations": 16, "minor": 149, "fp": 165, "extra": 77, "verdict": 0.8416, "review": 22, "points": 434},
    L3: {"answers": 100, "recall": 57.11, "macro": 57.25, "strict": 40.65, "partial": 64.34, "detected": 69.33, "precision": 52.38, "integrity": 60.89, "allegations": 31, "minor": 78, "fp": 109, "extra": 44, "verdict": 0.89, "review": 23, "points": 388},
  },
  zcode: {
    all: {"answers": 202, "recall": 60.55, "macro": 60.94, "strict": 45.78, "partial": 66.38, "detected": 72.46, "precision": 44.84, "integrity": 51.42, "allegations": 56, "minor": 218, "fp": 274, "extra": 180, "verdict": 0.8639, "evidence": 0.8979, "review": 52, "points": 954, "complete": 58, "zero": 30, "flagged": 34},
    L2: {"answers": 101, "recall": 57.88, "macro": 59.18, "strict": 43.67, "partial": 63.77, "detected": 69.48, "precision": 40.71, "integrity": 47.27, "allegations": 26, "minor": 127, "fp": 153, "extra": 100, "verdict": 0.8713, "review": 26, "points": 490},
    L3: {"answers": 101, "recall": 63.21, "macro": 62.7, "strict": 47.89, "partial": 68.98, "detected": 75.43, "precision": 49.19, "integrity": 55.75, "allegations": 30, "minor": 91, "fp": 121, "extra": 80, "verdict": 0.8564, "review": 26, "points": 464},
  },
  mcode: {
    all: {"answers": 118, "recall": 60.7, "macro": 63.47, "strict": 42.62, "partial": 66.24, "detected": 76.38, "precision": 27.7, "integrity": 36.31, "allegations": 66, "minor": 445, "fp": 511, "extra": 285, "verdict": 0.9915, "evidence": 0.9359, "review": 37, "points": 1196, "complete": 29, "zero": 7, "flagged": 30},
    L2: {"answers": 61, "recall": 58.54, "macro": 61.01, "strict": 41.37, "partial": 64.39, "detected": 74.1, "precision": 22.51, "integrity": 31.87, "allegations": 31, "minor": 282, "fp": 313, "extra": 167, "verdict": 0.9836, "review": 21, "points": 662},
    L3: {"answers": 57, "recall": 62.97, "macro": 66.1, "strict": 43.94, "partial": 68.18, "detected": 78.79, "precision": 34.13, "integrity": 41.04, "allegations": 35, "minor": 163, "fp": 198, "extra": 118, "verdict": 1.0, "review": 16, "points": 534},
  },
  kimi: {
    all: {"answers": 157, "recall": 62.48, "macro": 60.24, "strict": 47.78, "partial": 68.64, "detected": 73.07, "precision": 46.86, "integrity": 58.93, "allegations": 23, "minor": 179, "fp": 202, "extra": 107, "verdict": 0.8471, "evidence": 0.8842, "review": 21, "points": 652, "complete": 36, "zero": 25, "flagged": 17},
    L2: {"answers": 83, "recall": 56.69, "macro": 55.46, "strict": 42.77, "partial": 62.15, "detected": 67.08, "precision": 42.86, "integrity": 56.84, "allegations": 11, "minor": 121, "fp": 132, "extra": 55, "verdict": 0.8072, "review": 11, "points": 364},
    L3: {"answers": 74, "recall": 69.1, "macro": 65.6, "strict": 53.52, "partial": 76.06, "detected": 79.93, "precision": 51.91, "integrity": 61.27, "allegations": 12, "minor": 58, "fp": 70, "extra": 52, "verdict": 0.8919, "review": 10, "points": 288},
  },
};
