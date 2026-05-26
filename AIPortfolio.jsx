import React, { useState, useEffect, useRef } from 'react';

// ============================================================
// AI-Driven Collective Achievements Portfolio
// Combines: Narrative Chronicle + Visual Agent Battle Map
// ============================================================

// --- Data: Your AI Agent Projects ---
const projects = [
  {
    id: 1,
    title: "智能代码审查系统",
    icon: "🔍",
    color: "from-blue-500 to-cyan-500",
    challenge: "团队每周花费20+小时进行人工代码审查，质量参差不齐，成为发布瓶颈。",
    agents: [
      { name: "Scanner Agent", role: "代码扫描", icon: "🤖", desc: "自动扫描代码变更，识别潜在问题" },
      { name: "Analyzer Agent", role: "深度分析", icon: "🧠", desc: "分析代码逻辑、架构合规性" },
      { name: "Reviewer Agent", role: "审查决策", icon: "✍️", desc: "生成审查意见，标注优先级" },
      { name: "Human Lead", role: "最终审批", icon: "👨‍💻", desc: "关键决策点保留人工判断" },
    ],
    connections: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 0, to: 2 },
    ],
    results: [
      { metric: "审查效率", value: "↑ 340%", desc: "从20小时降至4.5小时/周" },
      { metric: "Bug检出率", value: "↑ 67%", desc: "更多潜在问题被提前发现" },
      { metric: "发布周期", value: "↓ 45%", desc: "从2周缩短至7天" },
    ],
    reflection: "最大的收获不是效率提升，而是Agent帮助团队建立了一致的代码标准。人类工程师从重复劳动中解放，专注于架构设计和创新。",
  },
  {
    id: 2,
    title: "数据洞察自动化平台",
    icon: "📊",
    color: "from-purple-500 to-pink-500",
    challenge: "业务团队需要等待数据团队排期，一个简单的分析请求平均响应时间5天。",
    agents: [
      { name: "Query Agent", role: "需求理解", icon: "💬", desc: "将自然语言转化为数据查询" },
      { name: "Data Agent", role: "数据处理", icon: "📦", desc: "执行查询、清洗、聚合" },
      { name: "Insight Agent", role: "洞察生成", icon: "💡", desc: "发现模式、生成可视化" },
      { name: "Report Agent", role: "报告输出", icon: "📄", desc: "生成结构化分析报告" },
    ],
    connections: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
    ],
    results: [
      { metric: "响应时间", value: "↓ 95%", desc: "从5天降至2小时内" },
      { metric: "分析覆盖", value: "↑ 280%", desc: "支持的分析场景大幅扩展" },
      { metric: "数据民主化", value: "85%", desc: "业务团队自助完成分析的比例" },
    ],
    reflection: "Agent不是替代数据分析师，而是让每个人都拥有了'数据直觉'。分析师转向更复杂的建模工作，业务团队获得了即时响应能力。",
  },
  {
    id: 3,
    title: "端到端测试编排引擎",
    icon: "🧪",
    color: "from-green-500 to-emerald-500",
    challenge: "回归测试覆盖不足，手动编写测试用例耗时，关键路径经常遗漏。",
    agents: [
      { name: "Explorer Agent", role: "路径发现", icon: "🗺️", desc: "分析代码变更，识别影响范围" },
      { name: "Generator Agent", role: "用例生成", icon: "⚡", desc: "自动生成测试用例和数据" },
      { name: "Executor Agent", role: "执行监控", icon: "🔄", desc: "并行执行测试，实时监控" },
      { name: "Healer Agent", role: "自愈修复", icon: "🩹", desc: "分析失败原因，自动修复脆弱测试" },
    ],
    connections: [
      { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 1 },
    ],
    results: [
      { metric: "测试覆盖率", value: "↑ 156%", desc: "从32%提升至82%" },
      { metric: "维护成本", value: "↓ 70%", desc: "自动化修复减少人工维护" },
      { metric: "线上事故", value: "↓ 83%", desc: "生产环境缺陷大幅减少" },
    ],
    reflection: "Healer Agent的自愈能力是最惊喜的发现。它不仅修复测试，还反馈了代码中的设计问题，形成了质量提升的正循环。",
  },
];

// --- Global Stats ---
const globalStats = [
  { label: "Agent协作项目", value: "12+", icon: "🚀" },
  { label: "累计节省工时", value: "2,400+h", icon: "⏱️" },
  { label: "自动化流程", value: "35", icon: "⚙️" },
  { label: "效率平均提升", value: "3.2x", icon: "📈" },
];

// ============================================================
// Components
// ============================================================

// --- Animated Background Particles ---
function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => { p.update(); p.draw(); });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - dist / 150)})`;
            ctx.stroke();
          }
        }
      }
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />;
}

// --- Hero Section ---
function HeroSection() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setVisible(true); }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-950">
      <ParticleBackground />
      <div className={`relative z-10 text-center px-6 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="mb-6">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium tracking-wider">
            AI-DRIVEN DEVELOPMENT
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          人机协作的
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            集体成果
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          探索如何通过多Agent协作，将复杂工程挑战转化为可量化的突破性成果。
          <br />每一个项目，都是一次人机协同的深度实践。
        </p>
        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {globalStats.map((stat, i) => (
            <div key={i} className="bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-2xl px-6 py-4 min-w-[140px] hover:border-indigo-500/50 transition-colors">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="animate-bounce text-gray-600">
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}

// --- Agent Collaboration Diagram ---
function AgentDiagram({ agents, connections }) {
  const [hoveredAgent, setHoveredAgent] = useState(null);
  const [animStep, setAnimStep] = useState(-1);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimStep(prev => (prev + 1) % connections.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [connections.length]);

  // Layout agents in a horizontal flow
  const getNodePos = (index) => {
    const total = agents.length;
    const spacing = 100 / (total + 1);
    return { x: spacing * (index + 1), y: 50 };
  };

  return (
    <div className="relative w-full h-48 my-6">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.6" />
          </linearGradient>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#6366f1" opacity="0.7" />
          </marker>
        </defs>
        {connections.map((conn, i) => {
          const from = getNodePos(conn.from);
          const to = getNodePos(conn.to);
          const isActive = i === animStep;
          return (
            <line
              key={i}
              x1={from.x} y1={from.y}
              x2={to.x} y2={to.y}
              stroke={isActive ? '#818cf8' : 'url(#lineGrad)'}
              strokeWidth={isActive ? 0.4 : 0.2}
              strokeDasharray={isActive ? '1 0.5' : 'none'}
              markerEnd="url(#arrowhead)"
              className="transition-all duration-500"
            />
          );
        })}
      </svg>

      {agents.map((agent, i) => {
        const pos = getNodePos(i);
        const isHovered = hoveredAgent === i;
        return (
          <div
            key={i}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onMouseEnter={() => setHoveredAgent(i)}
            onMouseLeave={() => setHoveredAgent(null)}
          >
            <div className={`relative flex flex-col items-center transition-all duration-300 ${isHovered ? 'scale-110' : ''}`}>
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg transition-all duration-300 ${
                isHovered
                  ? 'bg-indigo-600 shadow-indigo-500/40'
                  : 'bg-gray-800 shadow-gray-900/50 border border-gray-700'
              }`}>
                {agent.icon}
              </div>
              <div className={`mt-2 text-xs font-medium text-center whitespace-nowrap transition-colors ${
                isHovered ? 'text-indigo-400' : 'text-gray-500'
              }`}>
                {agent.role}
              </div>

              {/* Tooltip */}
              {isHovered && (
                <div className="absolute bottom-full mb-3 w-48 bg-gray-800 border border-gray-700 rounded-xl p-3 shadow-xl z-10">
                  <div className="text-sm font-semibold text-white mb-1">{agent.name}</div>
                  <div className="text-xs text-gray-400 leading-relaxed">{agent.desc}</div>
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

// --- Results Dashboard ---
function ResultsDashboard({ results }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      {results.map((r, i) => (
        <div key={i} className="bg-gray-900/60 border border-gray-800 rounded-xl p-5 hover:border-indigo-500/30 transition-colors group">
          <div className="text-sm text-gray-500 mb-1">{r.metric}</div>
          <div className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent group-hover:from-indigo-300 group-hover:to-purple-300 transition-all">
            {r.value}
          </div>
          <div className="text-sm text-gray-600 mt-1">{r.desc}</div>
        </div>
      ))}
    </div>
  );
}

// --- Project Card (Narrative) ---
function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-3xl overflow-hidden hover:border-gray-700 transition-colors">
        {/* Header */}
        <div className={`bg-gradient-to-r ${project.color} p-6`}>
          <div className="flex items-center gap-4">
            <span className="text-4xl">{project.icon}</span>
            <div>
              <div className="text-sm text-white/70 font-medium">PROJECT {String(project.id).padStart(2, '0')}</div>
              <h3 className="text-2xl font-bold text-white">{project.title}</h3>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-8">
          {/* Challenge */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                <span className="text-red-400 text-sm">🎯</span>
              </div>
              <h4 className="text-lg font-semibold text-white">挑战</h4>
            </div>
            <p className="text-gray-400 leading-relaxed pl-10">{project.challenge}</p>
          </div>

          {/* Agent Collaboration Diagram */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
                <span className="text-indigo-400 text-sm">🤝</span>
              </div>
              <h4 className="text-lg font-semibold text-white">Agent协作编排</h4>
            </div>
            <div className="pl-10">
              <AgentDiagram agents={project.agents} connections={project.connections} />
              <div className="flex flex-wrap gap-2 mt-4">
                {project.agents.map((agent, i) => (
                  <div key={i} className="flex items-center gap-2 bg-gray-800/80 rounded-lg px-3 py-2 text-sm">
                    <span>{agent.icon}</span>
                    <span className="text-gray-300">{agent.name}</span>
                    <span className="text-gray-600">·</span>
                    <span className="text-gray-500">{agent.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
                <span className="text-green-400 text-sm">📈</span>
              </div>
              <h4 className="text-lg font-semibold text-white">量化成果</h4>
            </div>
            <div className="pl-10">
              <ResultsDashboard results={project.results} />
            </div>
          </div>

          {/* Reflection (collapsible) */}
          <div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                <span className="text-purple-400 text-sm">💭</span>
              </div>
              <h4 className="text-lg font-semibold text-white group-hover:text-indigo-400 transition-colors">
                协作反思
              </h4>
              <svg className={`w-4 h-4 text-gray-500 transition-transform ${expanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {expanded && (
              <div className="pl-10 mt-3 animate-in slide-in-from-top-2 duration-200">
                <p className="text-gray-400 leading-relaxed bg-gray-800/50 rounded-xl p-4 border-l-2 border-purple-500/30">
                  {project.reflection}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Methodology Section ---
function MethodologySection() {
  const steps = [
    { icon: "🧩", title: "需求拆解", desc: "将复杂需求分解为Agent可执行的原子任务", color: "blue" },
    { icon: "🔗", title: "Agent编排", desc: "设计串行/并行/层级协作模式", color: "purple" },
    { icon: "🛡️", title: "质量保障", desc: "交叉审查、自动化测试、人类抽检", color: "green" },
    { icon: "👤", title: "人类决策", desc: "关键节点保留人工判断与最终审批", color: "orange" },
  ];

  return (
    <section className="py-20 px-6 bg-gray-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium tracking-wider mb-4">
            METHODOLOGY
          </span>
          <h2 className="text-4xl font-bold text-white mb-4">AI-Native 工作方法论</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            每个项目背后，都遵循这套经过验证的人机协作框架
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="relative group">
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500/30 transition-all hover:-translate-y-1">
                <div className="text-3xl mb-4">{step.icon}</div>
                <div className="text-xs text-gray-600 mb-2">STEP {i + 1}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 text-gray-700">
                  →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Footer ---
function Footer() {
  return (
    <footer className="py-12 px-6 bg-gray-950 border-t border-gray-900">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-gray-600 text-sm">
          Built with AI Agents · Powered by Human Creativity
        </p>
      </div>
    </footer>
  );
}

// ============================================================
// Main App
// ============================================================
export default function AIPortfolio() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <HeroSection />

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium tracking-wider mb-4">
              PROJECTS
            </span>
            <h2 className="text-4xl font-bold text-white mb-4">Agent协作项目</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              每个项目都是一次完整的人机协作旅程 — 从问题定义到成果交付
            </p>
          </div>

          <div className="space-y-12">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      <MethodologySection />
      <Footer />
    </div>
  );
}
