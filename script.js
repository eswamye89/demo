const rows = [
  {
    name: "LMArena (LMSYS Chatbot Arena)",
    type: "coding",
    category: "Human Votes",
    description: "Crowdsourced Elo ranking from blind human preference voting.",
    primaryUrl: "https://arena.ai/",
    codingUrl: "https://lmarena.ai/"
  },
  {
    name: "Artificial Analysis",
    type: "aggregator",
    category: "Objective Metrics",
    description: "Cross-model quality, speed, cost, coding, and agentic comparisons.",
    primaryUrl: "https://artificialanalysis.ai/",
    codingUrl: ""
  },
  {
    name: "SWE-bench",
    type: "coding",
    category: "Software Engineering",
    description: "Resolves real multi-file GitHub issues in real repos.",
    primaryUrl: "https://www.swebench.com/",
    codingUrl: "https://www.swebench.com/"
  },
  {
    name: "SWE-bench Live",
    type: "coding",
    category: "Software Engineering",
    description: "Live SWE benchmark with continuously tracked model results.",
    primaryUrl: "https://swe-bench-live.github.io/",
    codingUrl: "https://swe-bench-live.github.io/"
  },
  {
    name: "SWE-rebench",
    type: "coding",
    category: "Software Engineering",
    description: "Reproducible SWE-style coding agent evaluation leaderboard.",
    primaryUrl: "https://swe-rebench.com/",
    codingUrl: "https://swe-rebench.com/"
  },
  {
    name: "LiveCodeBench",
    type: "coding",
    category: "Competitive Programming",
    description: "Contamination-resistant coding benchmark with fresh tasks.",
    primaryUrl: "https://livecodebench.github.io/leaderboard.html",
    codingUrl: "https://livecodebench.github.io/leaderboard_v5.html"
  },
  {
    name: "LiveBench",
    type: "general",
    category: "Dynamic Benchmark",
    description: "Frequently updated benchmark with coding and agentic tracks.",
    primaryUrl: "https://livebench.ai/",
    codingUrl: "https://livebench.ai/"
  },
  {
    name: "Aider LLM Leaderboard",
    type: "coding",
    category: "Code Editing",
    description: "Benchmarks how well models edit real codebases autonomously.",
    primaryUrl: "https://aider.chat/docs/leaderboards/",
    codingUrl: "https://aider.chat/docs/leaderboards/"
  },
  {
    name: "BigCodeBench",
    type: "coding",
    category: "Code Generation",
    description: "Complex code generation and tool-usage benchmark.",
    primaryUrl: "https://bigcode-bench.github.io/",
    codingUrl: "https://huggingface.co/spaces/bigcode/bigcodebench-leaderboard"
  },
  {
    name: "EvalPlus",
    type: "coding",
    category: "Code Generation",
    description: "HumanEval+/MBPP+ enhanced pass@k coding evaluations.",
    primaryUrl: "https://evalplus.github.io/leaderboard.html",
    codingUrl: "https://evalplus.github.io/leaderboard.html"
  },
  {
    name: "Hugging Face Open LLM Leaderboard",
    type: "general",
    category: "Open Models",
    description: "Classic open-source leaderboard with broad benchmark filters.",
    primaryUrl: "https://huggingface.co/open-llm-leaderboard",
    codingUrl: "https://huggingface.co/spaces/open-llm-leaderboard/open_llm_leaderboard"
  },
  {
    name: "Vellum LLM Leaderboard",
    type: "aggregator",
    category: "Model Aggregator",
    description: "Combines multiple public evaluations into one ranking view.",
    primaryUrl: "https://www.vellum.ai/llm-leaderboard",
    codingUrl: "https://www.vellum.ai/llm-leaderboard"
  },
  {
    name: "LLM-Stats",
    type: "aggregator",
    category: "Model Aggregator",
    description: "Multi-benchmark aggregator with coding-specific ranks.",
    primaryUrl: "https://llm-stats.com/",
    codingUrl: ""
  },
  {
    name: "Scale SEAL Leaderboard",
    type: "general",
    category: "Expert Evaluation",
    description: "Expert human evaluations over private enterprise-style tasks.",
    primaryUrl: "https://scale.com/leaderboard",
    codingUrl: "https://scale.com/leaderboard"
  },
  {
    name: "Onyx LLM Leaderboard",
    type: "aggregator",
    category: "Model Aggregator",
    description: "Reasoning, coding, math, and agentic ranking dashboard.",
    primaryUrl: "https://www.onyx.app/llm-leaderboard",
    codingUrl: ""
  },
  {
    name: "Sonar Code Quality Leaderboard",
    type: "coding",
    category: "Code Quality/Security",
    description: "Evaluates security and maintainability of generated code.",
    primaryUrl: "https://www.sonarsource.com/",
    codingUrl: "https://www.sonarsource.com/"
  }
];

const tableBody = document.getElementById("tableBody");
const search = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const typeFilter = document.getElementById("typeFilter");
const sortButtons = document.querySelectorAll(".sort");

let sortState = { key: "name", direction: "asc" };

function uniqueCategories(data) {
  return [...new Set(data.map((d) => d.category))].sort();
}

function fillCategoryFilter() {
  uniqueCategories(rows).forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function linkOrDash(url) {
  if (!url) return "-";
  return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>`;
}

function render(data) {
  tableBody.innerHTML = data.map((entry) => `
    <tr>
      <td><strong>${entry.name}</strong></td>
      <td><span class="badge">${entry.type}</span></td>
      <td>${entry.category}</td>
      <td>${entry.description}</td>
      <td>${linkOrDash(entry.primaryUrl)}</td>
      <td>${linkOrDash(entry.codingUrl)}</td>
    </tr>
  `).join("");
}

function applyFiltersAndSort() {
  const q = search.value.trim().toLowerCase();
  const selectedCategory = categoryFilter.value;
  const selectedType = typeFilter.value;

  const filtered = rows.filter((entry) => {
    const matchesQuery =
      entry.name.toLowerCase().includes(q) ||
      entry.description.toLowerCase().includes(q) ||
      entry.category.toLowerCase().includes(q);

    const matchesCategory = selectedCategory === "all" || entry.category === selectedCategory;
    const matchesType = selectedType === "all" || entry.type === selectedType;

    return matchesQuery && matchesCategory && matchesType;
  });

  filtered.sort((a, b) => {
    const left = String(a[sortState.key]).toLowerCase();
    const right = String(b[sortState.key]).toLowerCase();

    if (left < right) return sortState.direction === "asc" ? -1 : 1;
    if (left > right) return sortState.direction === "asc" ? 1 : -1;
    return 0;
  });

  render(filtered);
}

search.addEventListener("input", applyFiltersAndSort);
categoryFilter.addEventListener("change", applyFiltersAndSort);
typeFilter.addEventListener("change", applyFiltersAndSort);

sortButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    if (sortState.key === key) {
      sortState.direction = sortState.direction === "asc" ? "desc" : "asc";
    } else {
      sortState = { key, direction: "asc" };
    }
    applyFiltersAndSort();
  });
});

fillCategoryFilter();
applyFiltersAndSort();
