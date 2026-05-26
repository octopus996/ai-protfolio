import React, { useState, useEffect, useRef, useCallback, createContext, useContext, useMemo } from 'react';

// ============================================================
// Context: Theme & Toast
// ============================================================

const ThemeContext = createContext();
const ToastContext = createContext();

function useTheme() { return useContext(ThemeContext); }
function useToast() { return useContext(ToastContext); }

// ============================================================
// Data
// ============================================================

const projects = [
  {
    id: 1, title: "智能代码审查系统", subtitle: "AI-Powered Code Review Pipeline",
    icon: "🔍", color: "from-blue-500 to-cyan-500", accent: "blue", status: "completed",
    timeline: "2024.09 - 2024.12", teamSize: 3,
    techStack: ["LangChain", "GPT-4", "GitHub API", "PostgreSQL", "React"],
    category: "开发工具",
    challenge: "团队每周花费20+小时进行人工代码审查，质量参差不齐，成为发布瓶颈。审查标准因人而异，新成员上手慢，关键安全问题时有遗漏。",
    solution: "构建多Agent协作的代码审查流水线，Scanner负责变更检测，Analyzer进行深度语义分析，Reviewer生成结构化意见，人类Lead做最终决策。",
    agents: [
      { name: "Scanner Agent", role: "代码扫描", icon: "🤖", desc: "自动监听PR事件，扫描代码变更，识别影响范围，预分类问题类型", tech: "GitHub Webhook + AST Parser" },
      { name: "Analyzer Agent", role: "深度分析", icon: "🧠", desc: "基于代码上下文进行语义分析，检查架构合规性、安全漏洞、性能隐患", tech: "GPT-4 + Custom Rules Engine" },
      { name: "Reviewer Agent", role: "审查决策", icon: "✍️", desc: "整合分析结果，生成结构化审查意见，按严重程度分级标注", tech: "LangChain Chain-of-Thought" },
      { name: "Human Lead", role: "最终审批", icon: "👨‍💻", desc: "审核Agent建议，处理边界情况，最终决定是否通过", tech: "Custom Dashboard" },
    ],
    connections: [
      { from: 0, to: 1, label: "变更文件" }, { from: 1, to: 2, label: "分析结果" },
      { from: 2, to: 3, label: "审查意见" }, { from: 0, to: 2, label: "快速标记" },
    ],
    results: [
      { metric: "审查效率", before: 20, after: 4.5, unit: "小时/周", direction: "down" },
      { metric: "Bug检出率", before: 45, after: 75, unit: "%", direction: "up" },
      { metric: "发布周期", before: 14, after: 7.7, unit: "天", direction: "down" },
      { metric: "审查一致性", before: 60, after: 92, unit: "%", direction: "up" },
    ],
    reflection: "最大的收获不是效率提升，而是Agent帮助团队建立了一致的代码标准。人类工程师从重复劳动中解放，专注于架构设计和创新。初期Agent误报率较高，通过持续反馈循环，3个月后准确率提升至92%。",
    lessons: ["Agent需要明确的边界定义，模糊的审查标准会导致大量误报", "人类反馈循环是关键，每次人工修正都是Agent的学习机会", "渐进式部署策略很重要，先在非关键PR上验证，再逐步扩大范围"],
  },
  {
    id: 2, title: "数据洞察自动化平台", subtitle: "Natural Language to Insights Pipeline",
    icon: "📊", color: "from-purple-500 to-pink-500", accent: "purple", status: "completed",
    timeline: "2025.01 - 2025.04", teamSize: 4,
    techStack: ["Python", "LangChain", "ClickHouse", "Metabase", "FastAPI"],
    category: "数据分析",
    challenge: "业务团队需要等待数据团队排期，一个简单的分析请求平均响应时间5天。数据团队80%时间在处理重复性查询，无暇投入高价值分析。",
    solution: "构建自然语言驱动的数据分析流水线，业务人员直接用中文描述需求，Agent自动完成查询构建、数据处理、洞察发现和报告生成。",
    agents: [
      { name: "Query Agent", role: "需求理解", icon: "💬", desc: "解析自然语言意图，识别指标、维度、过滤条件，生成结构化查询", tech: "GPT-4 + SQL Few-Shot" },
      { name: "Data Agent", role: "数据处理", icon: "📦", desc: "执行查询、数据清洗、异常检测、聚合计算，确保数据质量", tech: "ClickHouse + Pandas" },
      { name: "Insight Agent", role: "洞察生成", icon: "💡", desc: "发现数据中的模式、趋势、异常，生成可解释的分析结论", tech: "Statistical Analysis + LLM" },
      { name: "Report Agent", role: "报告输出", icon: "📄", desc: "将洞察组织为结构化报告，包含可视化图表和行动建议", tech: "Matplotlib + Markdown" },
    ],
    connections: [
      { from: 0, to: 1, label: "SQL查询" }, { from: 1, to: 2, label: "清洗数据" }, { from: 2, to: 3, label: "分析洞察" },
    ],
    results: [
      { metric: "响应时间", before: 120, after: 2, unit: "小时", direction: "down" },
      { metric: "分析覆盖", before: 30, after: 114, unit: "场景", direction: "up" },
      { metric: "数据民主化", before: 15, after: 85, unit: "%", direction: "up" },
      { metric: "数据团队负载", before: 100, after: 35, unit: "%", direction: "down" },
    ],
    reflection: "Agent不是替代数据分析师，而是让每个人都拥有了'数据直觉'。分析师转向更复杂的建模工作，业务团队获得了即时响应能力。最意外的收获是，业务人员开始提出更高质量的数据问题。",
    lessons: ["自然语言到SQL的转换需要大量的业务术语映射表", "数据质量校验必须在Agent链路中内置，不能依赖上游", "让用户看到Agent的推理过程比只给结果更重要"],
  },
  {
    id: 3, title: "端到端测试编排引擎", subtitle: "Self-Healing Test Orchestration",
    icon: "🧪", color: "from-green-500 to-emerald-500", accent: "green", status: "completed",
    timeline: "2025.03 - 2025.06", teamSize: 2,
    techStack: ["Playwright", "LangChain", "Docker", "Grafana", "Node.js"],
    category: "质量保障",
    challenge: "回归测试覆盖不足，手动编写测试用例耗时，关键路径经常遗漏。脆弱测试(flaky tests)消耗大量维护时间，团队对测试失去信心。",
    solution: "构建自愈式测试编排引擎，Explorer自动发现影响范围，Generator生成测试用例，Executor并行执行，Healer自动修复脆弱测试。",
    agents: [
      { name: "Explorer Agent", role: "路径发现", icon: "🗺️", desc: "分析代码变更的AST和调用图，识别受影响的功能路径和边界条件", tech: "AST Analysis + Call Graph" },
      { name: "Generator Agent", role: "用例生成", icon: "⚡", desc: "基于变更影响分析，自动生成测试用例、测试数据和断言", tech: "GPT-4 + Playwright Codegen" },
      { name: "Executor Agent", role: "执行监控", icon: "🔄", desc: "并行执行测试套件，实时监控结果，识别失败模式", tech: "Docker + Parallel Runner" },
      { name: "Healer Agent", role: "自愈修复", icon: "🩹", desc: "分析失败原因，区分真实bug和脆弱测试，自动修复后者", tech: "Failure Pattern Recognition" },
    ],
    connections: [
      { from: 0, to: 1, label: "影响范围" }, { from: 1, to: 2, label: "测试用例" },
      { from: 2, to: 3, label: "失败报告" }, { from: 3, to: 1, label: "修复反馈" },
    ],
    results: [
      { metric: "测试覆盖率", before: 32, after: 82, unit: "%", direction: "up" },
      { metric: "维护成本", before: 40, after: 12, unit: "小时/月", direction: "down" },
      { metric: "线上事故", before: 18, after: 3, unit: "次/季度", direction: "down" },
      { metric: "测试编写速度", before: 2, after: 15, unit: "用例/天", direction: "up" },
    ],
    reflection: "Healer Agent的自愈能力是最惊喜的发现。它不仅修复测试，还反馈了代码中的设计问题，形成了质量提升的正循环。测试从'必要的负担'变成了'有价值的资产'。",
    lessons: ["自愈修复必须有明确的边界，不能修改业务逻辑相关的断言", "测试生成的质量取决于输入的上下文丰富度", "可视化测试执行结果对建立团队信心至关重要"],
  },
  {
    id: 4, title: "智能文档知识库", subtitle: "RAG-Powered Knowledge Base",
    icon: "📚", color: "from-amber-500 to-orange-500", accent: "amber", status: "in_progress",
    timeline: "2025.05 - 进行中", teamSize: 3,
    techStack: ["LangChain", "Pinecone", "Next.js", "OpenAI Embeddings", "Supabase"],
    category: "知识管理",
    challenge: "企业内部文档分散在多个系统，员工查找信息平均耗时30分钟/次。新员工入职培训周期长达2个月，大量重复性问题占用专家时间。",
    solution: "构建基于RAG的智能知识库，自动索引企业文档，支持自然语言问答，Agent负责理解意图、检索相关文档、生成精准回答。",
    agents: [
      { name: "Indexer Agent", role: "文档索引", icon: "📥", desc: "自动抓取、解析、分块企业文档，生成向量嵌入并存储", tech: "Unstructured + Pinecone" },
      { name: "Retriever Agent", role: "语义检索", icon: "🔎", desc: "理解用户问题意图，执行混合检索（语义+关键词）", tech: "Hybrid Search + Reranking" },
      { name: "Generator Agent", role: "答案生成", icon: "✍️", desc: "基于检索结果生成准确回答，标注信息来源", tech: "GPT-4 + Citation Chain" },
    ],
    connections: [
      { from: 0, to: 1, label: "向量索引" }, { from: 1, to: 2, label: "相关文档" },
    ],
    results: [
      { metric: "信息检索时间", before: 30, after: 1, unit: "分钟", direction: "down" },
      { metric: "入职培训周期", before: 60, after: 25, unit: "天", direction: "down" },
      { metric: "专家重复咨询", before: 100, after: 20, unit: "%", direction: "down" },
      { metric: "知识覆盖率", before: 40, after: 88, unit: "%", direction: "up" },
    ],
    reflection: "RAG的准确率高度依赖文档质量。垃圾进垃圾出——我们花了大量时间清洗和结构化源文档。但一旦基础设施建好，新增知识的边际成本趋近于零。",
    lessons: ["文档预处理是RAG成功的关键，比模型选择更重要", "需要建立文档更新的自动化流水线，否则知识库会快速过时", "引用来源对建立用户信任至关重要"],
  },
];

const globalStats = [
  { label: "Agent协作项目", value: 12, suffix: "+", icon: "🚀" },
  { label: "累计节省工时", value: 2400, suffix: "h+", icon: "⏱️" },
  { label: "自动化流程", value: 35, suffix: "", icon: "⚙️" },
  { label: "效率平均提升", value: 3.2, suffix: "x", icon: "📈", decimals: 1 },
];

const techCategories = [
  { name: "AI/LLM", icon: "🧠", items: ["LangChain", "GPT-4", "Claude", "LangGraph", "RAG Pipeline", "OpenAI Embeddings"] },
  { name: "后端", icon: "⚙️", items: ["Python", "FastAPI", "Node.js", "PostgreSQL", "ClickHouse", "Redis"] },
  { name: "前端", icon: "🎨", items: ["React", "Next.js", "Tailwind CSS", "D3.js", "ECharts"] },
  { name: "DevOps", icon: "🚀", items: ["Docker", "K8s", "GitHub Actions", "Grafana", "Prometheus", "Terraform"] },
];

// ============================================================
// Hooks
// ============================================================

function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsIntersecting(true); },
      { threshold: 0.1, ...options }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, isIntersecting];
}

function useAnimatedCounter(end, duration = 2000) {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useIntersectionObserver();
  const hasAnimated = useRef(false);
  useEffect(() => {
    if (!isVisible || hasAnimated.current) return;
    hasAnimated.current = true;
    const start = performance.now();
    const animate = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount((1 - Math.pow(1 - progress, 3)) * end);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);
  return [ref, count];
}

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : initial; }
    catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue];
}

// ============================================================
// Components: Toast
// ============================================================

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
        {toasts.map(t => (
          <div key={t.id} className={`px-4 py-3 rounded-xl shadow-lg text-sm font-medium animate-slide-up border ${
            t.type === 'success' ? 'bg-green-900/90 text-green-200 border-green-700/50' :
            t.type === 'error' ? 'bg-red-900/90 text-red-200 border-red-700/50' :
            'bg-gray-800/90 text-gray-200 border-gray-700/50'
          } backdrop-blur-sm`}>
            {t.msg}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ============================================================
// Components: Loading Skeleton
// ============================================================

function SkeletonLoader() {
  return (
    <div className="min-h-screen bg-gray-950 p-6 space-y-8">
      {/* Nav skeleton */}
      <div className="flex items-center justify-between h-16 px-6">
        <div className="w-32 h-8 bg-gray-800 rounded-lg animate-pulse" />
        <div className="flex gap-3">
          {[1,2,3,4].map(i => <div key={i} className="w-16 h-8 bg-gray-800 rounded-lg animate-pulse" />)}
        </div>
      </div>
      {/* Hero skeleton */}
      <div className="max-w-5xl mx-auto space-y-6 pt-20">
        <div className="w-48 h-8 bg-gray-800 rounded-full mx-auto animate-pulse" />
        <div className="w-96 h-16 bg-gray-800 rounded-xl mx-auto animate-pulse" />
        <div className="w-80 h-6 bg-gray-800 rounded-lg mx-auto animate-pulse" />
        <div className="flex justify-center gap-6 mt-12">
          {[1,2,3,4].map(i => <div key={i} className="w-36 h-24 bg-gray-800 rounded-2xl animate-pulse" />)}
        </div>
      </div>
      {/* Cards skeleton */}
      <div className="max-w-5xl mx-auto space-y-6 pt-12">
        {[1,2].map(i => (
          <div key={i} className="bg-gray-900 rounded-3xl overflow-hidden">
            <div className="h-24 bg-gray-800 animate-pulse" />
            <div className="p-8 space-y-4">
              <div className="flex gap-2">{[1,2,3].map(j => <div key={j} className="w-20 h-6 bg-gray-800 rounded-lg animate-pulse" />)}</div>
              <div className="w-full h-4 bg-gray-800 rounded animate-pulse" />
              <div className="w-3/4 h-4 bg-gray-800 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// Components: Navigation (Top bar + Sidebar)
// ============================================================

function TopNav({ sidebarOpen, setSidebarOpen, activeSection }) {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 h-14 flex items-center px-4 gap-4 transition-all duration-300 ${
      scrolled ? 'bg-gray-950/95 backdrop-blur-md border-b border-gray-800/60 shadow-lg shadow-black/20' : 'bg-transparent'
    }`}>
      <button onClick={() => setSidebarOpen(!sidebarOpen)} className="w-9 h-9 rounded-lg bg-gray-800/50 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors lg:hidden">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>

      <button onClick={() => scrollTo('hero')} className="text-base font-bold text-white hover:text-indigo-400 transition-colors mr-auto">
        AI<span className="text-indigo-400">Portfolio</span>
      </button>

      <div className="hidden md:flex items-center gap-1">
        {['hero','projects','methodology','tech'].map(id => (
          <button key={id} onClick={() => scrollTo(id)} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            activeSection === id ? 'text-indigo-400 bg-indigo-500/10' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
          }`}>
            {{hero:'首页',projects:'项目',methodology:'方法论',tech:'技术栈'}[id]}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => { toggleTheme(); }} className="w-9 h-9 rounded-lg bg-gray-800/50 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors" title="切换主题">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button onClick={() => window.print()} className="w-9 h-9 rounded-lg bg-gray-800/50 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors" title="打印/导出">
          🖨️
        </button>
        <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-800/30 text-[10px] text-gray-600">
          <kbd className="px-1 py-0.5 bg-gray-700/50 rounded text-gray-400">⌘</kbd>
          <kbd className="px-1 py-0.5 bg-gray-700/50 rounded text-gray-400">K</kbd>
        </div>
      </div>
    </nav>
  );
}

function Sidebar({ open, setOpen, activeSection }) {
  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };

  const sections = [
    { id: 'hero', icon: '🏠', label: '概览' },
    { id: 'projects', icon: '📁', label: '项目', badge: projects.length },
    { id: 'methodology', icon: '📐', label: '方法论' },
    { id: 'tech', icon: '🔧', label: '技术栈' },
    { id: 'comparison', icon: '⚖️', label: '项目对比' },
    { id: 'timeline', icon: '📅', label: '时间线' },
  ];

  const projectList = projects.map(p => ({ id: `project-${p.id}`, icon: p.icon, label: p.title }));

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed top-14 left-0 bottom-0 w-64 bg-gray-950 border-r border-gray-800/60 z-40 transform transition-transform duration-300 overflow-y-auto ${
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:hidden'
      }`}>
        <div className="p-4 space-y-6">
          {/* Main nav */}
          <div>
            <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider px-3 mb-2">导航</div>
            {sections.map(s => (
              <button key={s.id} onClick={() => scrollTo(s.id)} className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all ${
                activeSection === s.id ? 'bg-indigo-500/10 text-indigo-400' : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
              }`}>
                <span className="text-base">{s.icon}</span>
                <span>{s.label}</span>
                {s.badge && <span className="ml-auto text-[10px] px-1.5 py-0.5 bg-gray-800 rounded-full text-gray-500">{s.badge}</span>}
              </button>
            ))}
          </div>

          {/* Project list */}
          <div>
            <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider px-3 mb-2">项目列表</div>
            {projectList.map(p => (
              <button key={p.id} onClick={() => scrollTo('projects')} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all">
                <span className="text-base">{p.icon}</span>
                <span className="truncate">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Quick stats */}
          <div className="bg-gray-900/50 rounded-xl p-4 space-y-3">
            <div className="text-[10px] font-semibold text-gray-600 uppercase tracking-wider">快速统计</div>
            {globalStats.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{s.label}</span>
                <span className="text-white font-medium">{s.value}{s.suffix}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

// ============================================================
// Components: Hero
// ============================================================

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let id, particles = [], mouse = { x: -999, y: -999 };
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

    class P {
      constructor() { this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height; this.r = Math.random() * 1.5 + 0.5; this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3; this.o = Math.random() * 0.4 + 0.1; }
      update() { this.x += this.vx; this.y += this.vy; if (this.x < 0 || this.x > canvas.width) this.vx *= -1; if (this.y < 0 || this.y > canvas.height) this.vy *= -1; const dx = this.x - mouse.x, dy = this.y - mouse.y, d = Math.sqrt(dx*dx+dy*dy); if (d < 100) { this.x += dx/d*1.5; this.y += dy/d*1.5; } }
      draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2); ctx.fillStyle = `rgba(99,102,241,${this.o})`; ctx.fill(); }
    }
    for (let i = 0; i < 70; i++) particles.push(new P());
    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      for (let i = 0; i < particles.length; i++) for (let j = i+1; j < particles.length; j++) {
        const dx = particles[i].x-particles[j].x, dy = particles[i].y-particles[j].y, d = Math.sqrt(dx*dx+dy*dy);
        if (d < 130) { ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y); ctx.strokeStyle = `rgba(99,102,241,${0.06*(1-d/130)})`; ctx.stroke(); }
      }
      id = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(id); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

function StatCard({ stat }) {
  const [ref, count] = useAnimatedCounter(stat.value, 2000);
  return (
    <div ref={ref} className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl px-5 py-4 min-w-[130px] hover:border-indigo-500/50 transition-all hover:-translate-y-1 group cursor-default">
      <div className="text-xl mb-1 group-hover:scale-110 transition-transform">{stat.icon}</div>
      <div className="text-xl font-bold text-white tabular-nums">{stat.decimals ? count.toFixed(stat.decimals) : Math.round(count)}{stat.suffix}</div>
      <div className="text-xs text-gray-500">{stat.label}</div>
    </div>
  );
}

function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      <ParticleCanvas />
      <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <span className="inline-block px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-medium tracking-wider mb-6">AI-DRIVEN DEVELOPMENT</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          人机协作的<br /><span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">集体成果</span>
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          通过多Agent协作，将复杂工程挑战转化为可量化的突破性成果。
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {globalStats.map((s, i) => <StatCard key={i} stat={s} />)}
        </div>
        <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="animate-bounce text-gray-600 hover:text-indigo-400 transition-colors">
          <svg className="w-5 h-5 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
        </button>
      </div>
    </section>
  );
}

// ============================================================
// Components: Agent Diagram
// ============================================================

function AgentDiagram({ agents, connections }) {
  const [hovered, setHovered] = useState(null);
  const [activeConn, setActiveConn] = useState(0);
  const canvasRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setActiveConn(p => (p+1) % connections.length), 2000);
    return () => clearInterval(t);
  }, [connections.length]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const particles = [];
    const pos = i => { const s = 100/(agents.length+1); return { x: s*(i+1), y: 50 }; };

    class FP {
      constructor(c) { this.c = c; this.p = Math.random(); this.sp = 0.003+Math.random()*0.004; }
      update() { this.p += this.sp; if (this.p > 1) this.p = 0; }
      draw() { const f = pos(this.c.from), t = pos(this.c.to); const x = f.x+(t.x-f.x)*this.p, y = f.y+(t.y-f.y)*this.p; ctx.beginPath(); ctx.arc(x, y, 0.7, 0, Math.PI*2); ctx.fillStyle = `rgba(129,140,248,${0.7*Math.sin(this.p*Math.PI)})`; ctx.fill(); }
    }
    connections.forEach(c => { for (let i = 0; i < 3; i++) particles.push(new FP(c)); });

    let id;
    const anim = () => { ctx.clearRect(0,0,canvas.width,canvas.height); particles.forEach(p => { p.update(); p.draw(); }); id = requestAnimationFrame(anim); };
    anim();
    return () => cancelAnimationFrame(id);
  }, [agents, connections]);

  const pos = i => { const s = 100/(agents.length+1); return { x: s*(i+1), y: 50 }; };

  return (
    <div className="relative w-full h-48 my-4">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lg" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" /><stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" /></linearGradient>
          <marker id="ah" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto"><polygon points="0 0,8 3,0 6" fill="#6366f1" opacity="0.5" /></marker>
        </defs>
        {connections.map((c, i) => {
          const f = pos(c.from), t = pos(c.to);
          return (
            <g key={i}>
              <line x1={f.x} y1={f.y} x2={t.x} y2={t.y} stroke={i===activeConn?'#818cf8':'url(#lg)'} strokeWidth={i===activeConn?0.5:0.2} markerEnd="url(#ah)" className="transition-all duration-500" />
              {c.label && <text x={(f.x+t.x)/2} y={(f.y+t.y)/2-3} textAnchor="middle" fill={i===activeConn?'#a5b4fc':'#4b5563'} fontSize="2.2" className="transition-all duration-500">{c.label}</text>}
            </g>
          );
        })}
      </svg>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      {agents.map((a, i) => {
        const p = pos(i), h = hovered === i;
        return (
          <div key={i} className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer" style={{ left: `${p.x}%`, top: `${p.y}%` }} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>
            <div className={`flex flex-col items-center transition-all duration-300 ${h?'scale-110':''}`}>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-lg transition-all duration-300 ${h?'bg-indigo-600 shadow-indigo-500/40 ring-2 ring-indigo-400/30':'bg-gray-800 border border-gray-700'}`}>{a.icon}</div>
              <div className={`mt-1.5 text-[10px] font-medium whitespace-nowrap ${h?'text-indigo-400':'text-gray-500'}`}>{a.role}</div>
              {h && (
                <div className="absolute bottom-full mb-2 w-52 bg-gray-800 border border-gray-700 rounded-xl p-3 shadow-xl z-10">
                  <div className="text-xs font-semibold text-white mb-1">{a.name}</div>
                  <div className="text-[10px] text-gray-400 leading-relaxed mb-2">{a.desc}</div>
                  {a.tech && <div className="text-[10px] text-indigo-400 bg-indigo-500/10 rounded px-2 py-0.5 inline-block">{a.tech}</div>}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 border-r border-b border-gray-700 rotate-45 -mt-1" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// Components: Metric Bar
// ============================================================

function MetricBar({ result }) {
  const [ref, vis] = useIntersectionObserver();
  const [anim, setAnim] = useState(false);
  useEffect(() => { if (vis && !anim) setTimeout(() => setAnim(true), 200); }, [vis, anim]);

  const isDown = result.direction === 'down';
  const imp = isDown ? Math.round((1 - result.after/result.before)*100) : Math.round(((result.after-result.before)/result.before)*100);
  const max = Math.max(result.before, result.after) * 1.2;

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-gray-300">{result.metric}</span>
        <span className="text-xs font-bold text-green-400">{isDown?'↓':'↑'} {imp}%</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 w-8 text-right">前</span>
          <div className="flex-1 h-2.5 bg-gray-800 rounded-full overflow-hidden">
            <div className="h-full bg-gray-600 rounded-full transition-all duration-1000 ease-out" style={{ width: anim ? `${(result.before/max)*100}%` : '0%' }} />
          </div>
          <span className="text-[10px] text-gray-400 w-14">{result.before}{result.unit}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-gray-500 w-8 text-right">后</span>
          <div className="flex-1 h-2.5 bg-gray-800 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ease-out ${isDown?'bg-gradient-to-r from-green-500 to-emerald-500':'bg-gradient-to-r from-indigo-500 to-purple-500'}`} style={{ width: anim ? `${(result.after/max)*100}%` : '0%', transitionDelay: '300ms' }} />
          </div>
          <span className="text-[10px] text-white font-medium w-14">{result.after}{result.unit}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Components: Donut Chart
// ============================================================

function DonutChart({ data, size = 120 }) {
  const canvasRef = useRef(null);
  const [ref, vis] = useIntersectionObserver();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!vis) return;
    const start = performance.now();
    const anim = (now) => {
      const p = Math.min((now - start) / 1000, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }, [vis]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2, cy = size / 2, r = size / 2 - 8, lw = 10;
    const total = data.reduce((s, d) => s + d.value, 0);
    let angle = -Math.PI / 2;

    ctx.clearRect(0, 0, size, size);

    // Background ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#1f2937';
    ctx.lineWidth = lw;
    ctx.stroke();

    // Segments
    data.forEach((d, i) => {
      const segAngle = (d.value / total) * Math.PI * 2 * progress;
      ctx.beginPath();
      ctx.arc(cx, cy, r, angle, angle + segAngle);
      ctx.strokeStyle = d.color;
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      ctx.stroke();
      angle += segAngle;
    });

    // Center text
    ctx.fillStyle = '#fff';
    ctx.font = `bold ${size / 5}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(progress * 100) + '%', cx, cy);
  }, [data, size, progress]);

  return <canvas ref={canvasRef} style={{ width: size, height: size }} />;
}

// ============================================================
// Components: Bar Chart
// ============================================================

function BarChart({ data, height = 160 }) {
  const [ref, vis] = useIntersectionObserver();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!vis) return;
    const start = performance.now();
    const anim = (now) => {
      const p = Math.min((now - start) / 800, 1);
      setProgress(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(anim);
    };
    requestAnimationFrame(anim);
  }, [vis]);

  const max = Math.max(...data.map(d => d.value));

  return (
    <div ref={ref} className="flex items-end gap-2" style={{ height }}>
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-[10px] text-gray-400 tabular-nums">{Math.round(d.value * progress)}</span>
          <div className="w-full rounded-t-lg transition-all duration-700" style={{
            height: `${(d.value / max) * (height - 30) * progress}px`,
            background: `linear-gradient(to top, ${d.color}88, ${d.color})`,
          }} />
          <span className="text-[9px] text-gray-500 text-center leading-tight">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

// ============================================================
// Components: Project Card
// ============================================================

function ProjectCard({ project, index, onOpen }) {
  const [vis, setVis] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const topResults = project.results.slice(0, 3);

  return (
    <div ref={ref} className={`transition-all duration-700 ${vis ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`} style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-700 transition-all group">
        <div className={`bg-gradient-to-r ${project.color} p-5 relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{project.icon}</span>
              <div>
                <div className="text-xs text-white/70 font-medium">PROJECT {String(project.id).padStart(2, '0')}</div>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
                <p className="text-white/50 text-xs mt-0.5">{project.subtitle}</p>
              </div>
            </div>
            <div className="text-right hidden md:block">
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${project.status === 'completed' ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                {project.status === 'completed' ? '已完成' : '进行中'}
              </span>
              <div className="text-white/50 text-[10px] mt-1">{project.timeline}</div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map(t => (
              <span key={t} className="px-2 py-0.5 bg-gray-800 border border-gray-700/50 rounded text-[10px] text-gray-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-colors cursor-default">{t}</span>
            ))}
            <span className="px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded text-[10px] text-indigo-400">{project.category}</span>
          </div>

          <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">{project.challenge}</p>

          <div className="flex items-center gap-1.5 flex-wrap">
            {project.agents.map((a, i) => (
              <React.Fragment key={i}>
                <div className="flex items-center gap-1 bg-gray-800/80 rounded-lg px-2 py-1 text-[10px]"><span>{a.icon}</span><span className="text-gray-300">{a.role}</span></div>
                {i < project.agents.length - 1 && <span className="text-gray-700 text-xs">→</span>}
              </React.Fragment>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2">
            {topResults.map((r, i) => {
              const isDown = r.direction === 'down';
              const imp = isDown ? Math.round((1-r.after/r.before)*100) : Math.round(((r.after-r.before)/r.before)*100);
              return (
                <div key={i} className="text-center bg-gray-800/30 rounded-lg py-2">
                  <div className="text-[10px] text-gray-500">{r.metric}</div>
                  <div className="text-sm font-bold text-green-400">{isDown?'↓':'↑'} {imp}%</div>
                </div>
              );
            })}
          </div>

          <button onClick={() => onOpen(project)} className="w-full py-2.5 bg-gray-800 hover:bg-indigo-600 border border-gray-700 hover:border-indigo-500 rounded-xl text-xs font-medium text-gray-300 hover:text-white transition-all flex items-center justify-center gap-1.5">
            查看详情 <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Components: Project Modal
// ============================================================

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const h = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', h); };
  }, [onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" />
      <div className="relative bg-gray-900 border border-gray-800 rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto shadow-2xl animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className={`bg-gradient-to-r ${project.color} p-5 sticky top-0 z-10`}>
          <button onClick={onClose} className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center text-white text-sm transition-colors">✕</button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.icon}</span>
            <div>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="text-white/60 text-xs">{project.subtitle}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-wrap gap-2">
            <span className="px-2.5 py-1 bg-gray-800 rounded-full text-[10px] text-gray-400">{project.timeline}</span>
            <span className="px-2.5 py-1 bg-gray-800 rounded-full text-[10px] text-gray-400">团队 {project.teamSize} 人</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] ${project.status==='completed'?'bg-green-500/10 text-green-400':'bg-yellow-500/10 text-yellow-400'}`}>{project.status==='completed'?'已完成':'进行中'}</span>
            {project.techStack.map(t => <span key={t} className="px-2.5 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-[10px] text-indigo-400">{t}</span>)}
          </div>

          <div><h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><span className="text-red-400">🎯</span> 挑战</h4><p className="text-gray-400 text-sm leading-relaxed">{project.challenge}</p></div>
          <div><h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><span className="text-blue-400">💡</span> 解决方案</h4><p className="text-gray-400 text-sm leading-relaxed">{project.solution}</p></div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><span className="text-indigo-400">🤝</span> Agent协作详情</h4>
            <AgentDiagram agents={project.agents} connections={project.connections} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-4">
              {project.agents.map((a, i) => (
                <div key={i} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-3 hover:border-indigo-500/30 transition-colors">
                  <div className="flex items-center gap-2 mb-1.5"><span className="text-lg">{a.icon}</span><div><div className="text-xs font-semibold text-white">{a.name}</div><div className="text-[10px] text-gray-500">{a.role}</div></div></div>
                  <p className="text-[10px] text-gray-400 leading-relaxed mb-1.5">{a.desc}</p>
                  {a.tech && <div className="text-[10px] text-indigo-400 bg-indigo-500/10 rounded px-2 py-0.5 inline-block">{a.tech}</div>}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2"><span className="text-green-400">📈</span> 量化成果</h4>
            <div className="space-y-3">{project.results.map((r, i) => <MetricBar key={i} result={r} />)}</div>
          </div>

          <div><h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><span className="text-yellow-400">⚡</span> 关键经验</h4><ul className="space-y-1.5">{project.lessons.map((l, i) => <li key={i} className="flex items-start gap-2 text-gray-400 text-xs leading-relaxed"><span className="text-indigo-400 mt-0.5 shrink-0">→</span>{l}</li>)}</ul></div>

          <div className="bg-purple-500/5 border border-purple-500/10 rounded-xl p-4">
            <h4 className="text-sm font-semibold text-white mb-2 flex items-center gap-2"><span className="text-purple-400">💭</span> 深度反思</h4>
            <p className="text-gray-400 text-xs leading-relaxed">{project.reflection}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Components: Project Comparison
// ============================================================

function ComparisonSection() {
  const [selected, setSelected] = useState([0, 1]);
  const toggle = (i) => {
    setSelected(prev => {
      if (prev.includes(i)) return prev.filter(x => x !== i);
      if (prev.length >= 2) return [prev[1], i];
      return [...prev, i];
    });
  };

  const p1 = projects[selected[0]], p2 = projects[selected[1]];

  return (
    <section id="comparison" className="py-16 px-6 bg-gray-900/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-medium tracking-wider mb-3">COMPARE</span>
          <h2 className="text-3xl font-bold text-white mb-2">项目对比</h2>
          <p className="text-gray-500 text-sm">选择两个项目进行横向对比分析</p>
        </div>

        {/* Selector */}
        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {projects.map((p, i) => (
            <button key={i} onClick={() => toggle(i)} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
              selected.includes(i) ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
            }`}>
              <span>{p.icon}</span>{p.title}
            </button>
          ))}
        </div>

        {p1 && p2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[p1, p2].map((p, idx) => (
              <div key={idx} className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
                <div className={`bg-gradient-to-r ${p.color} p-4`}>
                  <div className="flex items-center gap-2"><span className="text-2xl">{p.icon}</span><div><h3 className="text-lg font-bold text-white">{p.title}</h3><p className="text-white/50 text-xs">{p.subtitle}</p></div></div>
                </div>
                <div className="p-5 space-y-4">
                  <div className="flex flex-wrap gap-1.5">{p.techStack.map(t => <span key={t} className="px-2 py-0.5 bg-gray-800 rounded text-[10px] text-gray-400">{t}</span>)}</div>
                  <div className="flex items-center gap-3 text-xs text-gray-500"><span>{p.timeline}</span><span>·</span><span>团队 {p.teamSize} 人</span><span>·</span><span>{p.agents.length} Agents</span></div>
                  <div className="space-y-2">
                    {p.results.map((r, i) => {
                      const isDown = r.direction === 'down';
                      const imp = isDown ? Math.round((1-r.after/r.before)*100) : Math.round(((r.after-r.before)/r.before)*100);
                      return (
                        <div key={i} className="flex items-center justify-between text-xs">
                          <span className="text-gray-400">{r.metric}</span>
                          <span className="text-green-400 font-medium">{isDown?'↓':'↑'} {imp}%</span>
                        </div>
                      );
                    })}
                  </div>
                  <div className="pt-2 border-t border-gray-800">
                    <div className="text-[10px] text-gray-500 mb-1">Agent协作</div>
                    <div className="flex flex-wrap gap-1">{p.agents.map((a, i) => <span key={i} className="text-xs">{a.icon}</span>)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ============================================================
// Components: Timeline
// ============================================================

function TimelineSection() {
  const sorted = [...projects].sort((a, b) => {
    const dateA = parseInt(a.timeline.split('.')[0]) * 100 + parseInt(a.timeline.split('.')[1] || '01');
    const dateB = parseInt(b.timeline.split('.')[0]) * 100 + parseInt(b.timeline.split('.')[1] || '01');
    return dateA - dateB;
  });

  return (
    <section id="timeline" className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-medium tracking-wider mb-3">TIMELINE</span>
          <h2 className="text-3xl font-bold text-white mb-2">项目时间线</h2>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/50 to-transparent" />
          <div className="space-y-8">
            {sorted.map((p, i) => (
              <div key={p.id} className="relative pl-16 group">
                <div className={`absolute left-4 w-5 h-5 rounded-full border-2 transition-all group-hover:scale-125 ${
                  p.status === 'completed' ? 'bg-green-500 border-green-400' : 'bg-yellow-500 border-yellow-400'
                }`} />
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 hover:border-gray-700 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{p.icon}</span>
                    <h3 className="text-sm font-semibold text-white">{p.title}</h3>
                    <span className={`ml-auto text-[10px] px-2 py-0.5 rounded-full ${p.status==='completed'?'bg-green-500/10 text-green-400':'bg-yellow-500/10 text-yellow-400'}`}>
                      {p.status==='completed'?'已完成':'进行中'}
                    </span>
                  </div>
                  <div className="text-[10px] text-gray-500 mb-2">{p.timeline}</div>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">{p.challenge}</p>
                  <div className="flex items-center gap-2 mt-3">
                    {p.techStack.slice(0, 4).map(t => <span key={t} className="text-[9px] px-1.5 py-0.5 bg-gray-800 rounded text-gray-500">{t}</span>)}
                    {p.techStack.length > 4 && <span className="text-[9px] text-gray-600">+{p.techStack.length - 4}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Components: Methodology
// ============================================================

function MethodologySection() {
  const [active, setActive] = useState(0);
  const steps = [
    { icon: "🧩", title: "需求拆解", sub: "Requirement Decomposition", desc: "将复杂需求分解为Agent可执行的原子任务，明确输入输出和验收标准。", details: ["识别可自动化的子任务", "定义Agent间的接口契约", "设定人类介入的检查点"] },
    { icon: "🔗", title: "Agent编排", sub: "Agent Orchestration", desc: "设计串行/并行/层级协作模式，优化数据流和执行效率。", details: ["选择合适的协作拓扑", "设计错误处理和重试策略", "实现Agent间的状态同步"] },
    { icon: "🛡️", title: "质量保障", sub: "Quality Assurance", desc: "交叉审查、自动化测试、人类抽检，确保Agent输出的可靠性。", details: ["Agent交叉验证机制", "输出质量量化指标", "持续反馈学习循环"] },
    { icon: "👤", title: "人类决策", sub: "Human-in-the-Loop", desc: "关键节点保留人工判断与最终审批，确保安全和合规。", details: ["定义人工审批的触发条件", "设计高效的人机交互界面", "建立决策日志和审计追踪"] },
  ];

  return (
    <section id="methodology" className="py-16 px-6 bg-gray-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-medium tracking-wider mb-3">METHODOLOGY</span>
          <h2 className="text-3xl font-bold text-white mb-2">AI-Native 工作方法论</h2>
          <p className="text-gray-500 text-sm">经过验证的人机协作框架</p>
        </div>

        <div className="flex justify-center gap-2 mb-8 flex-wrap">
          {steps.map((s, i) => (
            <button key={i} onClick={() => setActive(i)} className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
              active === i ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
            }`}>
              <span>{s.icon}</span><span className="hidden sm:inline">{s.title}</span>
            </button>
          ))}
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 transition-all">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-xl bg-indigo-600 flex items-center justify-center text-2xl shrink-0">{steps[active].icon}</div>
            <div className="flex-1">
              <div className="text-xs text-indigo-400 font-medium mb-0.5">STEP {active + 1}</div>
              <h3 className="text-xl font-bold text-white mb-0.5">{steps[active].title}</h3>
              <p className="text-gray-500 text-xs mb-3">{steps[active].sub}</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{steps[active].desc}</p>
              <ul className="space-y-1.5">{steps[active].details.map((d, i) => <li key={i} className="flex items-center gap-2 text-gray-400 text-xs"><div className="w-1 h-1 rounded-full bg-indigo-500 shrink-0" />{d}</li>)}</ul>
            </div>
          </div>
          <div className="flex gap-1.5 mt-6 justify-center">{steps.map((_, i) => <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i===active?'w-6 bg-indigo-500':'w-1.5 bg-gray-700'}`} />)}</div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Components: Tech Stack
// ============================================================

function TechStackSection() {
  return (
    <section id="tech" className="py-16 px-6 bg-gray-900/50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-medium tracking-wider mb-3">TECH STACK</span>
          <h2 className="text-3xl font-bold text-white mb-2">技术栈全景</h2>
          <p className="text-gray-500 text-sm">支撑AI-Agent协作的完整技术体系</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {techCategories.map((cat, i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-indigo-500/20 transition-colors">
              <div className="flex items-center gap-2 mb-4"><span className="text-lg">{cat.icon}</span><h3 className="text-sm font-semibold text-white">{cat.name}</h3></div>
              <div className="space-y-2">{cat.items.map((item, j) => (
                <div key={j} className="flex items-center justify-between py-1.5 border-b border-gray-800/50 last:border-0">
                  <span className="text-xs font-medium text-gray-300">{item}</span>
                  <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden"><div className="h-full bg-indigo-500/60 rounded-full" style={{ width: `${60 + Math.random() * 40}%` }} /></div>
                </div>
              ))}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Components: Back to Top
// ============================================================

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  if (!show) return null;
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-6 left-6 z-50 w-10 h-10 bg-gray-800 hover:bg-indigo-600 border border-gray-700 hover:border-indigo-500 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all shadow-lg">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
    </button>
  );
}

// ============================================================
// Components: Command Palette
// ============================================================

function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) { setQuery(''); setTimeout(() => inputRef.current?.focus(), 100); }
  }, [open]);

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);

  const commands = [
    { icon: '🏠', label: '回到顶部', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { icon: '📁', label: '查看项目', action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
    { icon: '📐', label: '查看方法论', action: () => document.getElementById('methodology')?.scrollIntoView({ behavior: 'smooth' }) },
    { icon: '🔧', label: '查看技术栈', action: () => document.getElementById('tech')?.scrollIntoView({ behavior: 'smooth' }) },
    { icon: '⚖️', label: '项目对比', action: () => document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' }) },
    { icon: '📅', label: '时间线', action: () => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' }) },
    { icon: '🖨️', label: '打印/导出', action: () => window.print() },
    ...projects.map(p => ({ icon: p.icon, label: p.title, action: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) })),
  ];

  const filtered = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-start justify-center pt-[20vh]" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden animate-slide-up" onClick={e => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-800">
          <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input ref={inputRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="搜索命令..." className="flex-1 bg-transparent text-sm text-white outline-none placeholder-gray-500" />
          <kbd className="text-[10px] px-1.5 py-0.5 bg-gray-800 rounded text-gray-500">ESC</kbd>
        </div>
        <div className="max-h-64 overflow-y-auto py-2">
          {filtered.map((c, i) => (
            <button key={i} onClick={() => { c.action(); onClose(); }} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors">
              <span>{c.icon}</span><span>{c.label}</span>
            </button>
          ))}
          {filtered.length === 0 && <div className="px-4 py-6 text-center text-gray-500 text-sm">无匹配结果</div>}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Components: Footer
// ============================================================

function Footer() {
  return (
    <footer className="py-10 px-6 bg-gray-950 border-t border-gray-900">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <div className="text-base font-bold text-white mb-0.5">AI<span className="text-indigo-400">Portfolio</span></div>
          <p className="text-gray-600 text-xs">Built with AI Agents · Powered by Human Creativity</p>
        </div>
        <div className="flex items-center gap-4">
          <a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors text-xs">GitHub</a>
          <a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors text-xs">Blog</a>
          <a href="#" className="text-gray-500 hover:text-indigo-400 transition-colors text-xs">Contact</a>
        </div>
      </div>
    </footer>
  );
}

// ============================================================
// Main App
// ============================================================

export default function AIPortfolio() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useLocalStorage('theme', 'dark');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  // Loading simulation
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1200); return () => clearTimeout(t); }, []);

  // Theme
  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  useEffect(() => { document.documentElement.classList.toggle('dark', theme === 'dark'); }, [theme]);

  // Active section tracking
  useEffect(() => {
    const h = () => {
      const ids = ['timeline','tech','methodology','comparison','projects','hero'];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 200) { setActiveSection(id); break; }
      }
    };
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const h = e => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); setCmdOpen(p => !p); }
      if (e.key === '/' && !e.target.closest('input,textarea')) { e.preventDefault(); setCmdOpen(true); }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      if (filterCategory !== 'all' && p.category !== filterCategory) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return p.title.toLowerCase().includes(q) || p.techStack.some(t => t.toLowerCase().includes(q)) || p.category.toLowerCase().includes(q);
      }
      return true;
    });
  }, [searchQuery, filterCategory]);

  const categories = useMemo(() => ['all', ...new Set(projects.map(p => p.category))], []);

  const addToast = useCallback((msg, type = 'info') => {
    // Simple toast via alert fallback - real implementation in ToastProvider
  }, []);

  if (loading) return <SkeletonLoader />;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ToastProvider>
        <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-950 text-white' : 'bg-gray-50 text-gray-900'}`}>
          <TopNav sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activeSection={activeSection} />
          <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} activeSection={activeSection} />

          <main>
            <HeroSection />

            {/* Projects with search/filter */}
            <section id="projects" className="py-16 px-6">
              <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-[10px] font-medium tracking-wider mb-3">PROJECTS</span>
                  <h2 className="text-3xl font-bold text-white mb-2">Agent协作项目</h2>
                  <p className="text-gray-500 text-sm">从问题定义到成果交付的完整旅程</p>
                </div>

                {/* Search & Filter bar */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                  <div className="relative flex-1">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="搜索项目、技术栈..." className="w-full pl-10 pr-4 py-2.5 bg-gray-900 border border-gray-800 rounded-xl text-sm text-white outline-none focus:border-indigo-500/50 transition-colors placeholder-gray-500" />
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {categories.map(c => (
                      <button key={c} onClick={() => setFilterCategory(c)} className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        filterCategory === c ? 'bg-indigo-600 text-white' : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                      }`}>
                        {c === 'all' ? '全部' : c}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Results count */}
                <div className="text-xs text-gray-500 mb-4">
                  显示 {filteredProjects.length} / {projects.length} 个项目
                  {searchQuery && <span className="ml-2">· 搜索: "{searchQuery}"</span>}
                </div>

                <div className="space-y-6">
                  {filteredProjects.map((p, i) => <ProjectCard key={p.id} project={p} index={i} onOpen={setSelectedProject} />)}
                  {filteredProjects.length === 0 && (
                    <div className="text-center py-16">
                      <div className="text-4xl mb-3">🔍</div>
                      <p className="text-gray-500 text-sm">未找到匹配的项目</p>
                      <button onClick={() => { setSearchQuery(''); setFilterCategory('all'); }} className="mt-3 text-indigo-400 text-xs hover:underline">清除筛选</button>
                    </div>
                  )}
                </div>
              </div>
            </section>

            <ComparisonSection />
            <TimelineSection />
            <MethodologySection />
            <TechStackSection />
            <Footer />
          </main>

          <BackToTop />
          <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />

          {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
        </div>
      </ToastProvider>
    </ThemeContext.Provider>
  );
}
