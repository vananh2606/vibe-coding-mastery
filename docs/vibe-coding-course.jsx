import { useState } from "react";

const courseData = {
  title: "VIBE CODING MASTERY",
  subtitle: "Khóa học toàn diện về Vibe Coding với Claude — Từ cơ bản đến Agentic Engineering",
  duration: "12 tuần · 36 buổi · 72+ giờ thực hành",
  modules: [
    {
      id: 0,
      phase: "PHASE 0",
      phaseTitle: "Nền tảng",
      title: "Vibe Coding là gì? Tư duy mới cho Developer",
      weeks: "Tuần 1",
      sessions: 3,
      color: "gray",
      icon: "◈",
      objectives: [
        "Hiểu bản chất Vibe Coding: từ viết code → điều phối AI viết code",
        "Phân biệt Vibe Coding vs No-Code vs Low-Code vs Traditional Coding",
        "Nắm AI Coding Spectrum: Autocomplete → Copilot → Agent → Autonomous",
        "Hiểu khi nào nên và KHÔNG nên dùng Vibe Coding",
      ],
      lessons: [
        {
          name: "Buổi 1: Lịch sử & Triết lý Vibe Coding",
          details: "Andrej Karpathy và 'fully give in to the vibes' (Feb 2025). Sự tiến hóa từ StackOverflow → GitHub Copilot → Cursor → Claude Code. Developer-as-Architect mindset.",
        },
        {
          name: "Buổi 2: Landscape công cụ Vibe Coding 2026",
          details: "So sánh Claude Code vs Cursor vs Replit Agent vs Bolt.new vs Lovable vs v0. Khi nào dùng IDE-based vs CLI-based vs Browser-based. Demo thực tế với từng tool.",
        },
        {
          name: "Buổi 3: Mindset Shift — Từ Coder thành Orchestrator",
          details: "Kỹ năng mới: specification writing, architectural review, code judgment. 90% coding skills commoditized, 10% trở nên quý giá gấp 1000x. Thực hành: build một landing page chỉ bằng mô tả.",
        },
      ],
      project: "Mini Project: Dùng Claude.ai chat để build 1 static website hoàn chỉnh chỉ bằng ngôn ngữ tự nhiên",
    },
    {
      id: 1,
      phase: "PHASE 1",
      phaseTitle: "Claude.ai Mastery",
      title: "Prompt Engineering cho Code Generation",
      weeks: "Tuần 2–3",
      sessions: 6,
      color: "purple",
      icon: "⬡",
      objectives: [
        "Master nghệ thuật viết prompt sinh code chất lượng cao",
        "Hiểu cách Claude 'suy nghĩ' và tận dụng extended thinking",
        "Sử dụng Artifacts để tạo React components, HTML apps trực tiếp",
        "Nắm vững iterative refinement workflow",
      ],
      lessons: [
        {
          name: "Buổi 4: Anatomy of a Perfect Code Prompt",
          details: "Cấu trúc: Context → Constraint → Example → Output Format. Nguyên tắc CLEAR: Concise, Layered, Explicit, Accurate, Refined. So sánh prompt vague vs specific.",
        },
        {
          name: "Buổi 5: Từ Ý tưởng → Specification → Code",
          details: "Viết spec bằng natural language. Sử dụng XML tags để cấu trúc prompt. Chain-of-thought prompting cho logic phức tạp. Kỹ thuật 'Ask me questions before you start'.",
        },
        {
          name: "Buổi 6: Artifacts — Build Apps Ngay Trong Chat",
          details: "Tạo React components với Tailwind. HTML/CSS/JS interactive widgets. SVG diagrams và data visualizations. Sử dụng persistent storage API cho stateful apps.",
        },
        {
          name: "Buổi 7: Iterative Refinement Mastery",
          details: "Kỹ thuật 'Peel the Onion': refine từng layer. Debug bằng conversation. Khi nào nên start fresh vs continue. Quản lý context window hiệu quả.",
        },
        {
          name: "Buổi 8: Multi-file Projects trong Claude.ai",
          details: "Upload file và context management. Project feature cho persistent instructions. Combine multiple artifacts. Từ prototype → production-ready code.",
        },
        {
          name: "Buổi 9: Claude API — Claudeception",
          details: "Build AI-powered apps bên trong Artifacts. Gọi Anthropic API từ React components. Structured outputs, tool use, web search integration. Tạo chatbot-in-chatbot.",
        },
      ],
      project: "Project 1: Xây dựng một AI-powered dashboard hoàn chỉnh chỉ trong Claude.ai — bao gồm charts, data filtering, và Claude API integration",
    },
    {
      id: 2,
      phase: "PHASE 2",
      phaseTitle: "Claude Code Foundation",
      title: "Claude Code CLI — Setup & Core Workflows",
      weeks: "Tuần 4–5",
      sessions: 6,
      color: "teal",
      icon: "⬢",
      objectives: [
        "Cài đặt và cấu hình Claude Code environment",
        "Thành thạo terminal-based agentic coding workflow",
        "Hiểu cách Claude Code đọc, sửa, tạo file và chạy commands",
        "Nắm vững permission system và safety practices",
      ],
      lessons: [
        {
          name: "Buổi 10: Setup & First Session",
          details: "Cài đặt Claude Code (npm/binary). VS Code extension integration. Cấu hình model (Opus vs Sonnet). /clear, /compact, /permissions. Dangerously-skip-permissions: khi nào an toàn.",
        },
        {
          name: "Buổi 11: Core Interaction Patterns",
          details: "Natural language → code changes. @-mention files. Bang commands (!git status). Pipe data (cat log | claude). Escape vs Ctrl+C. Up arrow history navigation.",
        },
        {
          name: "Buổi 12: File Operations & Codebase Navigation",
          details: "Claude đọc toàn bộ codebase. Multi-file editing trong một session. Grep, Glob, Read tools. Khi nào Claude tự tìm context vs bạn cung cấp.",
        },
        {
          name: "Buổi 13: Git Integration Workflow",
          details: "Commit, branch, PR tự động. /install-github-app cho PR review. Claude Code viết commit messages. Branching strategy khi pair-program với AI.",
        },
        {
          name: "Buổi 14: Debugging & Testing với Claude Code",
          details: "Paste error → Claude traces root cause. Test-driven vibe coding: describe test → Claude implements. Lint, format, test trong pipeline. 'Prove to me this works' technique.",
        },
        {
          name: "Buổi 15: Python & FastAPI Workflows",
          details: "Tối ưu Claude Code cho Python ecosystem. FastAPI project scaffolding. Database migrations. Virtual environments. Jupyter notebook integration.",
        },
      ],
      project: "Project 2: Build một FastAPI REST API hoàn chỉnh (CRUD + auth + tests) chỉ bằng Claude Code — zero manual coding",
    },
    {
      id: 3,
      phase: "PHASE 3",
      phaseTitle: "Context Engineering",
      title: "CLAUDE.md, Memory & Project Context",
      weeks: "Tuần 6–7",
      sessions: 6,
      color: "blue",
      icon: "◇",
      objectives: [
        "Master CLAUDE.md — 'bộ nhớ dài hạn' của Claude Code",
        "Thiết kế context hierarchy cho dự án phức tạp",
        "Tận dụng auto-memory và session continuity",
        "Viết development guidelines hiệu quả",
      ],
      lessons: [
        {
          name: "Buổi 16: CLAUDE.md Deep Dive",
          details: "Cấu trúc CLAUDE.md tối ưu: project overview, tech stack, coding conventions, build commands, architecture decisions. /init để generate starter file. Hierarchy: ~/.claude/ → project root → subdirectories.",
        },
        {
          name: "Buổi 17: Context Engineering cho Dự án Lớn",
          details: "Monorepo context strategy. Khi nào split vs merge context. memory.md cho project state tracking. Minimalist governance: 'instructions are technical debt'.",
        },
        {
          name: "Buổi 18: Auto-Memory & Learning",
          details: "Claude Code tự học từ codebase. Build commands, debug patterns, team conventions. Khi nào nên /clear vs giữ context. Compaction strategy và token management.",
        },
        {
          name: "Buổi 19: Development Guidelines Design",
          details: "Viết rules cho code style, testing, error handling. 'Ten Commandments' approach. Khi nào enforce via CLAUDE.md vs rely on model capability. Review và prune guidelines định kỳ.",
        },
        {
          name: "Buổi 20: Multi-session Project Management",
          details: "Task-based execution model. Fresh conversation per task. State persistence qua memory files. Handoff giữa sessions mà không mất context.",
        },
        {
          name: "Buổi 21: Team Collaboration Patterns",
          details: "Shared CLAUDE.md conventions. Git-tracked commands và configs. Code review quy trình cho AI-generated code. PR templates cho AI-assisted development.",
        },
      ],
      project: "Project 3: Thiết kế CLAUDE.md system hoàn chỉnh cho PoseAI project — bao gồm monorepo config, per-service guidelines, và team conventions",
    },
    {
      id: 4,
      phase: "PHASE 4",
      phaseTitle: "Advanced Claude Code",
      title: "Plan Mode, Explore Agent & Advanced Features",
      weeks: "Tuần 8–9",
      sessions: 6,
      color: "coral",
      icon: "⬠",
      objectives: [
        "Sử dụng Plan Mode cho architectural planning trước khi code",
        "Tận dụng Explore Agent để nghiên cứu codebase",
        "Thành thạo thinking levels: think → think hard → ultrathink",
        "Master task lists và background processes",
      ],
      lessons: [
        {
          name: "Buổi 22: Plan Mode — Think Before You Build",
          details: "Kích hoạt Plan Mode (Shift+Tab). Claude explores → plans → builds. Review, approve, modify plans. File structure, dependencies, trade-offs analysis. Khi nào Plan vs Direct execution.",
        },
        {
          name: "Buổi 23: Thinking Levels & Reasoning Budget",
          details: "Hierarchy: think < think hard < think harder < ultrathink. Token cost vs quality tradeoff. ultrathink cho legacy integration, complex algorithms. Default 'think' cho simple tasks.",
        },
        {
          name: "Buổi 24: Explore Agent & Codebase Discovery",
          details: "Dùng Explore Agent khám phá unfamiliar codebases. Architecture discovery. Dependency mapping. 'Read the docs before coding' pattern.",
        },
        {
          name: "Buổi 25: Task Lists & Structured Execution",
          details: "Break complex features thành task lists. Sequential vs parallel execution. Progress tracking. Checkpoint và rollback strategy.",
        },
        {
          name: "Buổi 26: Background Processes & Automation",
          details: "/schedule cho cloud-based recurring tasks. /loop cho local scheduled prompts. CI/CD integration. Automated code review pipeline.",
        },
        {
          name: "Buổi 27: Custom Slash Commands",
          details: "Tạo commands trong .claude/commands/. /review-pr, /deploy-staging, /run-tests. Reusable workflow templates. Team-shared command libraries.",
        },
      ],
      project: "Project 4: Dùng Plan Mode để architect và build một full-stack feature (React + FastAPI + PostgreSQL) — từ planning → implementation → testing → deployment",
    },
    {
      id: 5,
      phase: "PHASE 5",
      phaseTitle: "MCP & Integrations",
      title: "Model Context Protocol — Kết nối Claude với Mọi thứ",
      weeks: "Tuần 10",
      sessions: 3,
      color: "amber",
      icon: "◆",
      objectives: [
        "Hiểu MCP architecture và vai trò trong agentic workflows",
        "Cài đặt và sử dụng MCP servers phổ biến",
        "Kết nối Claude Code với external tools: DB, Slack, GitHub, Figma",
        "Build custom MCP server cho nhu cầu riêng",
      ],
      lessons: [
        {
          name: "Buổi 28: MCP Fundamentals",
          details: "MCP là gì: open standard kết nối AI với external data. Server vs Client architecture. Tool definitions, resource access, prompts. Tại sao MCP game-changing cho Vibe Coding.",
        },
        {
          name: "Buổi 29: Essential MCP Servers",
          details: "Playwright (browser testing). PostgreSQL/MySQL (direct queries). Slack (context from conversations). GitHub (PR management). Figma (design-to-code). Dynamic tool loading.",
        },
        {
          name: "Buổi 30: Build Custom MCP Server",
          details: "Python MCP server với FastAPI. Expose project-specific tools. Database queries, API wrappers, file processors. Testing và deployment. Kết nối với Claude Code.",
        },
      ],
      project: "Project 5: Build MCP server kết nối Claude Code với PostgreSQL database của PoseAI — cho phép Claude truy vấn data, generate migrations, và seed test data trực tiếp",
    },
    {
      id: 6,
      phase: "PHASE 6",
      phaseTitle: "Multi-Agent & Production",
      title: "Skills, Subagents & Agentic Engineering",
      weeks: "Tuần 11",
      sessions: 3,
      color: "pink",
      icon: "⬡",
      objectives: [
        "Tạo và sử dụng Skills — reusable instruction sets",
        "Thiết kế subagent system cho specialized tasks",
        "Multi-agent orchestration: Mama Claude pattern",
        "Production-grade agentic workflows",
      ],
      lessons: [
        {
          name: "Buổi 31: Skills System",
          details: "skill.md format và auto-invocation. Lazy-loaded context. Progressive disclosure. Built-in skills: /simplify, /batch. Community skills marketplace (/plugin).",
        },
        {
          name: "Buổi 32: Subagents & Delegation",
          details: "Tạo specialized agents: security-reviewer, test-writer, refactoring-specialist. .claude/agents/ config. Isolated context windows. Model routing: Opus orchestrates, Sonnet executes.",
        },
        {
          name: "Buổi 33: Multi-Agent Orchestration",
          details: "Parallel subagents với tmux + git worktrees. 'Mama Claude' pattern: fresh uncorrelated contexts. Agent teams cho large refactors. Read-parallel vs write-sequential patterns.",
        },
      ],
      project: "Project 6: Thiết kế multi-agent system cho PoseAI development — code-reviewer agent, test-writer agent, security-auditor agent, và orchestrator workflow",
    },
    {
      id: 7,
      phase: "PHASE 7",
      phaseTitle: "Capstone",
      title: "Full-Stack Vibe Coding — Capstone Project",
      weeks: "Tuần 12",
      sessions: 3,
      color: "green",
      icon: "★",
      objectives: [
        "Áp dụng toàn bộ kỹ năng vào một dự án thực tế end-to-end",
        "Từ idea → spec → architecture → implementation → deployment",
        "Code review discipline cho AI-generated code",
        "Portfolio-ready project showcase",
      ],
      lessons: [
        {
          name: "Buổi 34: Specification & Architecture Sprint",
          details: "Chọn dự án thực tế. Viết PRD bằng natural language. Plan Mode cho system design. CLAUDE.md setup. MCP server connections. Task breakdown.",
        },
        {
          name: "Buổi 35: Implementation Sprint",
          details: "Full-stack build với Claude Code. Parallel subagents cho frontend/backend. Automated testing. Git workflow. Real-time iteration và refinement.",
        },
        {
          name: "Buổi 36: Review, Deploy & Retrospective",
          details: "Security review agent. Performance audit. Deployment automation. Code quality assessment. Lessons learned. Tương lai Vibe Coding: ASL4 và beyond.",
        },
      ],
      project: "Capstone: Build một production-ready full-stack application hoàn chỉnh — từ zero đến deployed — sử dụng 100% Vibe Coding workflow với Claude",
    },
  ],
};

const phaseColors = {
  gray: { bg: "#F1EFE8", border: "#B4B2A9", text: "#444441", light: "#D3D1C7" },
  purple: { bg: "#EEEDFE", border: "#AFA9EC", text: "#3C3489", light: "#CECBF6" },
  teal: { bg: "#E1F5EE", border: "#5DCAA5", text: "#085041", light: "#9FE1CB" },
  blue: { bg: "#E6F1FB", border: "#85B7EB", text: "#0C447C", light: "#B5D4F4" },
  coral: { bg: "#FAECE7", border: "#F0997B", text: "#712B13", light: "#F5C4B3" },
  amber: { bg: "#FAEEDA", border: "#EF9F27", text: "#633806", light: "#FAC775" },
  pink: { bg: "#FBEAF0", border: "#ED93B1", text: "#72243E", light: "#F4C0D1" },
  green: { bg: "#EAF3DE", border: "#97C459", text: "#27500A", light: "#C0DD97" },
};

function ModuleCard({ mod, isOpen, onToggle }) {
  const c = phaseColors[mod.color];
  return (
    <div
      style={{
        borderRadius: 12,
        border: `1px solid ${isOpen ? c.border : "var(--color-border-tertiary, #e5e5e5)"}`,
        overflow: "hidden",
        transition: "all 0.3s ease",
        background: isOpen ? c.bg : "var(--color-background-primary, #fff)",
      }}
    >
      <div
        onClick={onToggle}
        style={{
          padding: "16px 20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: 14,
          userSelect: "none",
        }}
      >
        <span
          style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: c.bg,
            border: `1px solid ${c.light}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            color: c.text,
            flexShrink: 0,
            fontWeight: 500,
          }}
        >
          {mod.icon}
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: "0.08em",
                color: c.text,
                textTransform: "uppercase",
                background: c.bg,
                padding: "2px 8px",
                borderRadius: 4,
              }}
            >
              {mod.phase}
            </span>
            <span style={{ fontSize: 12, color: "var(--color-text-secondary, #888)" }}>
              {mod.weeks} · {mod.sessions} buổi
            </span>
          </div>
          <div
            style={{
              fontSize: 15,
              fontWeight: 500,
              color: "var(--color-text-primary, #222)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {mod.title}
          </div>
        </div>
        <span
          style={{
            fontSize: 18,
            color: "var(--color-text-secondary, #888)",
            transition: "transform 0.3s",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            flexShrink: 0,
          }}
        >
          ▾
        </span>
      </div>

      {isOpen && (
        <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${c.light}` }}>
          <div style={{ marginTop: 16 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: c.text,
                marginBottom: 10,
              }}
            >
              Mục tiêu
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {mod.objectives.map((obj, i) => (
                <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, color: "var(--color-text-primary, #333)", lineHeight: 1.5 }}>
                  <span style={{ color: c.border, flexShrink: 0, marginTop: 1 }}>●</span>
                  {obj}
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: c.text,
                marginBottom: 10,
              }}
            >
              Nội dung buổi học
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {mod.lessons.map((lesson, i) => (
                <div
                  key={i}
                  style={{
                    background: "var(--color-background-primary, #fff)",
                    borderRadius: 8,
                    padding: "12px 14px",
                    border: "0.5px solid var(--color-border-tertiary, #e5e5e5)",
                  }}
                >
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary, #222)", marginBottom: 4 }}>
                    {lesson.name}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--color-text-secondary, #666)", lineHeight: 1.6 }}>
                    {lesson.details}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: 16,
              padding: "12px 14px",
              borderRadius: 8,
              background: `linear-gradient(135deg, ${c.bg}, var(--color-background-primary, #fff))`,
              border: `1px solid ${c.light}`,
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: c.text, marginBottom: 4 }}>
              Bài tập lớn
            </div>
            <div style={{ fontSize: 13, color: "var(--color-text-primary, #333)", lineHeight: 1.5 }}>
              {mod.project}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VibeCodingCourse() {
  const [openModules, setOpenModules] = useState(new Set());
  const [expandAll, setExpandAll] = useState(false);

  const toggle = (id) => {
    setOpenModules((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (expandAll) {
      setOpenModules(new Set());
    } else {
      setOpenModules(new Set(courseData.modules.map((m) => m.id)));
    }
    setExpandAll(!expandAll);
  };

  const totalSessions = courseData.modules.reduce((s, m) => s + m.sessions, 0);

  const stats = [
    { label: "Modules", value: courseData.modules.length },
    { label: "Buổi học", value: totalSessions },
    { label: "Tuần", value: 12 },
    { label: "Projects", value: 8 },
  ];

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "0 0 2rem" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div
          style={{
            display: "inline-block",
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: "0.15em",
            color: "#534AB7",
            background: "#EEEDFE",
            padding: "4px 14px",
            borderRadius: 20,
            marginBottom: 12,
            textTransform: "uppercase",
          }}
        >
          Khóa học 2026
        </div>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: "var(--color-text-primary, #111)",
            margin: "0 0 6px",
            letterSpacing: "-0.02em",
          }}
        >
          {courseData.title}
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "var(--color-text-secondary, #666)",
            margin: "0 0 6px",
            lineHeight: 1.6,
            maxWidth: 520,
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {courseData.subtitle}
        </p>
        <p style={{ fontSize: 13, color: "var(--color-text-secondary, #888)", margin: 0 }}>
          {courseData.duration}
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginBottom: 28,
        }}
      >
        {stats.map((s, i) => (
          <div
            key={i}
            style={{
              background: "var(--color-background-secondary, #f5f5f5)",
              borderRadius: 10,
              padding: "14px 12px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 600, color: "var(--color-text-primary, #222)" }}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--color-text-secondary, #888)", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-text-secondary, #888)" }}>
          Chương trình học
        </div>
        <button
          onClick={toggleAll}
          style={{
            fontSize: 12,
            color: "var(--color-text-secondary, #888)",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "4px 8px",
          }}
        >
          {expandAll ? "Thu gọn tất cả" : "Mở rộng tất cả"}
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {courseData.modules.map((mod) => (
          <ModuleCard key={mod.id} mod={mod} isOpen={openModules.has(mod.id)} onToggle={() => toggle(mod.id)} />
        ))}
      </div>

      <div
        style={{
          marginTop: 28,
          padding: 20,
          borderRadius: 12,
          border: "1px solid var(--color-border-tertiary, #e5e5e5)",
          background: "var(--color-background-secondary, #fafafa)",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 500, color: "var(--color-text-primary, #222)", marginBottom: 12 }}>
          Công cụ & tài nguyên cần chuẩn bị
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 13, color: "var(--color-text-primary, #444)" }}>
          {[
            ["Claude Pro/Max", "claude.ai subscription"],
            ["Claude Code", "CLI + VS Code extension"],
            ["Node.js 18+", "Claude Code runtime"],
            ["Python 3.11+", "FastAPI, MCP development"],
            ["Git + GitHub", "Version control & PRs"],
            ["PostgreSQL", "Database cho projects"],
            ["VS Code / Cursor", "IDE (tuỳ chọn)"],
            ["Docker", "Cho deployment (optional)"],
          ].map(([tool, note], i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "baseline" }}>
              <span style={{ color: "#534AB7", fontSize: 8, marginTop: 3 }}>◆</span>
              <div>
                <span style={{ fontWeight: 500 }}>{tool}</span>
                <span style={{ color: "var(--color-text-secondary, #888)", fontSize: 12 }}> — {note}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          marginTop: 16,
          padding: 20,
          borderRadius: 12,
          background: "#EEEDFE",
          border: "1px solid #CECBF6",
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 500, color: "#3C3489", marginBottom: 8 }}>
          Phương pháp học
        </div>
        <div style={{ fontSize: 13, color: "#534AB7", lineHeight: 1.7 }}>
          Mỗi buổi gồm 20% lý thuyết + 80% thực hành. Mỗi Phase kết thúc với một project thực tế, xây dựng lên nhau thành portfolio hoàn chỉnh. 
          Đặc biệt phù hợp cho AI Engineer đã có nền tảng Python — khóa học tập trung vào workflow và tư duy, không dạy lại programming cơ bản.
        </div>
      </div>
    </div>
  );
}
