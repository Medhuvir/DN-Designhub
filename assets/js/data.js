/**
 * DN Design Hub — data source
 * ================================================
 * The single source of truth for every resource on the hub. The Eleventy
 * build (src/_data/hub.js) reads this file and generates the home page,
 * one page per resource (/r/<id>/) and one per topic (/topics/<key>/).
 * Edit this file, not the templates. The build checks it and fails on a
 * typo (unknown tag or type, duplicate id, bad date) rather than shipping it.
 *
 * HOW TO ADD A NEW RESOURCE
 * -------------------------
 * Copy an existing object in ARTIFACTS, give it a new unique `id`, and
 * fill in the fields:
 *   - id: lowercase-kebab-case. It becomes the page URL (/r/<id>/), so
 *     don't rename it once it's live.
 *   - type: exactly one of "link" | "download" | "explainer" | "video"
 *     (the format of the thing itself — see TYPE_COPY below)
 *   - tags: array of one or more keys from TAGS below (the topic).
 *     A resource can carry more than one tag.
 *   - pinned: true features it at the top of the hub. Up to 5 at a time,
 *     in the order they appear in this array.
 *   - dateAdded: "YYYY-MM-DD", used for newest-first order, the feed and
 *     the sitemap.
 *   - thumbnail: optional. A URL or local path (e.g. `assets/img/...`) to
 *     a 16:9 image. Omit the field entirely if there's no image yet.
 *
 * HOW TO ADD A NEW TAG
 * ---------------------
 * Add a key to TAGS with a `label` and one-line `desc`. Topics are derived
 * from what the resources actually contain — see CLAUDE.md §4 for the
 * discipline (merge before you multiply). A tag with no resources gets no
 * filter chip and no topic page until something is tagged with it.
 *
 * See /CLAUDE.md at the project root for full context.
 */

// `icon` is a key into the line-icon set in assets/js/icons.js (no emoji:
// they bring colours outside the brand palette)
const TYPE_COPY = {
  link:      { icon: "link",      label: "Link" },
  download:  { icon: "download",  label: "Download" },
  explainer: { icon: "explainer", label: "Explainer" },
  video:     { icon: "video",     label: "Video" },
};

const TAGS = {
  // desc is shown to visitors as the tag pill's tooltip: keep it public-facing
  // (taxonomy decisions and internal notes belong in CLAUDE.md §4, not here).
  // Topics are derived from what the resources actually contain. A topic with
  // no resources is hidden from the filters until something is tagged with it.
  // icon: a key from lib/icons.js. Each topic's colour lives in hub.css
  // (.t-<key>); a new topic without one falls back to neutral.
  "claude-skills":      { label: "Claude Skills", icon: "puzzle", desc: "Skills and plugins you install into Claude or Claude Code." },
  "ux-research":        { label: "UX & Research", icon: "eye", desc: "UX process, research methods, audits and critique." },
  "design-systems":     { label: "Design Systems & UI", icon: "grid", desc: "Tokens, components, extracting a design system, building UI." },
  "agent-architecture": { label: "Agent Architecture", icon: "nodes", desc: "How AI agents are structured, orchestrated and run." },
  "local-ai":           { label: "Local AI", icon: "chip", desc: "Running models and agents on your own machine." },
  "inspiration":        { label: "Inspiration + Cool Shit", icon: "bulb", desc: "Things worth looking at just because they're great." },
};

const ARTIFACTS = [
  {
    id: "ux-skills-toolkit",
    title: "UX / AI Workflow Skill Toolkit",
    description: "11 Claude skills for UX, product, and service design practice, organized along the Double Diamond — research-method selection, persona synthesis, cognitive-load/conversion audits, persuasive-ux, plus a full AI-feature set (tuners, inputs, governors, trust-builders, identifiers). Built for scoping, auditing, and assessing work across the UX/service-design workflow.",
    url: "downloads/ux-skills-toolkit.zip",
    type: "download",
    tags: ["claude-skills", "ux-research"],
    pinned: true,
    dateAdded: "2026-08-11",
    source: "Dan Nemirovsky",
    thumbnail: "assets/img/thumbs/ux-skills-toolkit.jpg",
  },
  {
    id: "figma-claude-skills-for-design",
    title: "10 Claude Skills for Design To Improve Workflows",
    description: "Figma's official resource-library roundup of 10 Claude Skills built for design work — reusable instruction sets Claude carries into every conversation to stay consistent with a team's design system. Covers Figma-built skills (e.g. /figma-generate-design, which builds from an approved component library) alongside community favorites like /audit-design-system and /contrast-auditor for WCAG contrast scoring.",
    url: "https://www.figma.com/resource-library/claude-skills-for-design/",
    type: "link",
    tags: ["claude-skills", "design-systems"],
    pinned: true,
    dateAdded: "2026-08-11",
    source: "Figma",
    thumbnail: "assets/img/thumbs/figma-claude-skills-for-design.png",
  },
  {
    id: "awesome-ux-skills",
    title: "Awesome UX Skills — 30+ Claude Skills for UX & AI Product Design",
    description: "A GitHub collection of 30+ Claude Code skills spanning UX Research & Strategy (personas, empathy/journey mapping, double-diamond), UI Analysis & Improvement (heuristics, accessibility, cognitive load, persuasive UX), and AI Product Design (governors, identifiers, inputs, trust-builders, tuning). Clone the repo and run install.sh to drop the skills into ~/.claude/skills/, or invoke them by name.",
    url: "https://github.com/tommyjepsen/awesome-ux-skills",
    type: "link",
    tags: ["claude-skills", "ux-research"],
    pinned: true,
    dateAdded: "2026-08-12",
    source: "Tommy Jepsen",
    thumbnail: "assets/img/thumbs/awesome-ux-skills.jpg",
  },
  {
    id: "ui-ux-pro-max-skill",
    title: "UI/UX Pro Max — Claude Skill for Design Systems & Frontend Implementation",
    description: "A single, dense Claude skill (SKILL.md) that works as a searchable design-intelligence database — 84 design styles, 192 color palettes, 74 font pairings, 98 UX guidelines, 104 icon entries, 16 GSAP animation presets, and 25 chart-type recommendations — plus implementation guidance across 22 frameworks (React, Next.js, Vue, Svelte, Flutter, SwiftUI, Tailwind, shadcn/ui, and more). Four-step workflow: analyze requirements, generate a design system, deep-dive searches as needed, then apply stack-specific guidelines.",
    url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/main/.claude/skills/ui-ux-pro-max/SKILL.md",
    type: "link",
    tags: ["claude-skills", "design-systems"],
    pinned: true,
    dateAdded: "2026-08-12",
    source: "nextlevelbuilder",
    thumbnail: "assets/img/thumbs/ui-ux-pro-max-skill.jpg",
  },
  {
    id: "anatomy-of-agentic-system",
    title: "The Anatomy of an Agentic System",
    description: "Matthew Kruczek's Context Engineering essay on what actually turns a raw LLM into a working agent — the harness layers (agent loop, tool definitions, context management) plus the rules, hooks, skills, and memory that compose into a deterministic layer scaling automation beyond the model itself. Part of his ongoing series on agentic and multi-agent system architecture.",
    url: "https://matthewkruczek.substack.com/p/the-anatomy-of-an-agentic-system",
    type: "explainer",
    tags: ["agent-architecture"],
    pinned: true,
    dateAdded: "2026-08-12",
    source: "Matthew Kruczek",
    thumbnail: "assets/img/thumbs/anatomy-of-agentic-system.jpg",
  },
  {
    id: "ux-skills-tony-moura",
    title: "UX Skills — Agent Skills Built to Think Like a UX Designer",
    description: "Tony Moura's open-source collection of 14 Claude/agent skills (user-grounding, frame, challenge, blindspots, state-sweep, critique, accessibility, content, system-fit, ripple, decision, handoff, pr, clear) built to augment AI agents working alongside UX designers, not replace them — helping catch what's missed, work with the real design system, and carry UX intent into engineering.",
    url: "https://github.com/Tranz007/ux-skills",
    type: "link",
    tags: ["claude-skills", "ux-research"],
    pinned: false,
    dateAdded: "2026-08-20",
    source: "Tony Moura",
    thumbnail: "assets/img/thumbs/ux-skills-tony-moura.jpg",
  },
  {
    id: "hermes-agent-local-setup-video",
    title: "Hermes Agent — FULLY LOCAL AI Setup Guide",
    description: "A video walkthrough of setting up Nous Research's Hermes Agent — a self-improving, model-agnostic AI agent that runs as a local CLI/TUI — entirely on your own machine: running vLLM and integrating with Open WebUI, no cloud API keys required.",
    url: "https://www.youtube.com/watch?v=8jBX3RatIus",
    type: "video",
    tags: ["agent-architecture", "local-ai"],
    pinned: false,
    dateAdded: "2026-08-24",
    source: "YouTube",
    thumbnail: "https://i.ytimg.com/vi/8jBX3RatIus/hqdefault.jpg",
  },
  {
    id: "hermes-agent-local-ollama-guide",
    title: "Run Hermes Agent Locally with Ollama — Zero API Cost",
    description: "Nous Research's official guide to running the Hermes Agent entirely on your own machine with Ollama and open-weight local models (e.g. Gemma) — no cloud API keys or paid subscriptions needed. Covers provider configuration, context-size requirements (64K+ tokens for reliable multi-step tool calling), and connecting to Ollama's local endpoint.",
    url: "https://hermes-agent.nousresearch.com/docs/guides/local-ollama-setup",
    type: "explainer",
    tags: ["agent-architecture", "local-ai"],
    pinned: false,
    dateAdded: "2026-08-24",
    source: "Nous Research",
    thumbnail: "https://raw.githubusercontent.com/NousResearch/hermes-agent/main/website/static/img/hermes-agent-banner.png",
  },
  {
    id: "design-extract",
    title: "designlang — Extract Design Systems from Any Live Website",
    description: "An open-source CLI that reads a live website's DOM and extracts its entire design system — colors, typography, spacing, motion, layout patterns, and accessibility metrics — then emits it as W3C DTCG tokens, Tailwind config, Figma variables, or platform-native code (SwiftUI, Compose, Flutter). Built with Node.js and Playwright, with MCP server integration for Figma, shadcn/ui, VS Code, Cursor, and Claude Code.",
    url: "https://github.com/Manavarya09/design-extract",
    type: "link",
    tags: ["design-systems"],
    pinned: false,
    dateAdded: "2026-08-24",
    source: "Manavarya09",
    thumbnail: "assets/img/thumbs/design-extract.jpg",
  },
  {
    id: "ai-created-ui",
    title: "@ai-created/ui — Open-Source Design System for React",
    description: "The open-source design system behind ai-created.com and every app that ships from the lab — 19 production-ready React components, a dark-first design token system, a Tailwind CSS preset, and Framer Motion utilities, distributed as raw TypeScript via GitHub release tags rather than a compiled package. One repo, one source of truth; consumer apps install it as a dependency instead of copying files. MIT licensed.",
    url: "https://github.com/TheMarco/ai-created-ui",
    type: "link",
    tags: ["design-systems"],
    pinned: false,
    dateAdded: "2026-08-28",
    source: "TheMarco",
    thumbnail: "assets/img/thumbs/ai-created-ui.jpg",
  },
  {
    id: "headcount-agent-org",
    title: "Headcount — An Agent Organization for Claude Code",
    description: "A Claude Code agent framework structured like a company — 16 departments and 172+ skills, each independently installable as a plugin, so a project loads only the functions it needs. Specialists get invoked contextually (asking about landing-page conversion engages the demand-gen department's CRO expert; security questions trigger threat-modeling) with exclusive write surfaces to prevent overlap and prompt bloat.",
    url: "https://github.com/cbrock84/headcount",
    type: "link",
    tags: ["claude-skills", "agent-architecture"],
    pinned: false,
    dateAdded: "2026-09-03",
    source: "cbrock84",
    thumbnail: "assets/img/thumbs/headcount-agent-org.jpg",
  },
  {
    id: "geo-seo-claude",
    title: "GEO-SEO Claude — AI Search Optimization for ChatGPT, Claude, Perplexity",
    description: "A Claude Code skill platform for Generative Engine Optimization (GEO) — auditing how discoverable and citable a site is to AI assistants rather than just traditional search. Five parallel subagents score AI visibility, platform readiness, technical foundations, content quality, and schema markup into a composite 0-100 GEO score, accessible via a slash command like /geo audit [url].",
    url: "https://github.com/zubair-trabzada/geo-seo-claude",
    type: "link",
    tags: ["claude-skills"],
    pinned: false,
    dateAdded: "2026-09-03",
    source: "zubair-trabzada",
    thumbnail: "assets/img/thumbs/geo-seo-claude.jpg",
  },
  // ---- Added Nov 21, 2026 from Dan's Notion Reading List (radar week of Nov 16) ----
  {
    id: "hallmark-design-skill",
    title: "Hallmark — Anti-AI-Slop Design Skill for Claude Code, Cursor and Codex",
    description: "A design skill that builds web pages meant not to look AI-generated. It picks from a catalog of 50 themes, structures each page around its job, then lints the result in a real browser at eight widths before a fresh-context subagent reviews it. It can also redesign or audit an existing page (/hallmark redesign, /hallmark audit). Works in Claude Code, Codex, Cursor and OpenCode; MIT licensed, installs with npx skills add nutlope/hallmark -g.",
    url: "https://github.com/Nutlope/hallmark",
    type: "link",
    tags: ["claude-skills", "design-systems"],
    pinned: false,
    dateAdded: "2026-11-21",
    source: "Nutlope (Together AI)",
    thumbnail: "assets/img/thumbs/hallmark-design-skill.jpg",
  },
  {
    id: "astryx-design-system",
    title: "Astryx — Meta's Open-Source, Agent-Ready Design System",
    description: "The React design system that grew inside Meta, now open source and in beta: 150+ typed components built on StyleX, seven themes, dark mode, templates and a CLI. Its init command writes an Astryx guide into AGENTS.md or CLAUDE.md so AI assistants build with the system instead of around it, a working model for making any design system agent-ready. Styling stays overridable with Tailwind, CSS modules or plain CSS. MIT licensed.",
    url: "https://github.com/meta/astryx",
    type: "link",
    tags: ["design-systems", "agent-architecture"],
    pinned: false,
    dateAdded: "2026-11-21",
    source: "Meta",
    thumbnail: "assets/img/thumbs/astryx-design-system.jpg",
  },
  {
    id: "last30days-research-skill",
    title: "last30days — Research Any Topic Across Reddit, X, YouTube and HN",
    description: "An agent skill that researches a topic across Reddit, X, YouTube, Hacker News, Polymarket and the web in parallel, scores what it finds by engagement, merges duplicate stories and writes one cited brief of the last 30 days. Handy for user and market research, client-call prep and checking what people actually say about a tool. Runs in Claude Code, Codex, Cursor, Gemini CLI and other Agent Skills hosts; MIT licensed.",
    url: "https://github.com/mvanhorn/last30days-skill",
    type: "link",
    tags: ["claude-skills", "ux-research"],
    pinned: false,
    dateAdded: "2026-11-21",
    source: "mvanhorn",
    thumbnail: "assets/img/thumbs/last30days-research-skill.jpg",
  },
  {
    id: "gbrain-agent-brain",
    title: "GBrain — One Self-Hosted Brain for Every Agent You Use",
    description: "Garry Tan's self-hostable knowledge store for AI agents. Notes and docs live as Markdown pages indexed in PGLite (or Postgres with pgvector), with keyword and semantic search, typed links between pages and cited answers. Once connected, Claude Code and Codex sessions check the brain before they answer; it also works with OpenClaw, Hermes and MCP clients such as Cursor and Claude Desktop. MIT licensed; installs with Bun, not npm.",
    url: "https://github.com/garrytan/gbrain",
    type: "link",
    tags: ["agent-architecture", "local-ai"],
    pinned: false,
    dateAdded: "2026-11-21",
    source: "Garry Tan",
    thumbnail: "assets/img/thumbs/gbrain-agent-brain.jpg",
  },
  {
    id: "ai-prototyping-design-system",
    title: "AI Prototyping Inside Your Design System — A Hands-On Guide for Design & Product Teams",
    description: "Christine Vallaure's guide to prototyping in code with your real design system. AI builders with a \"connect your design system\" button read your system and rebuild their own lookalike, so the code a developer receives doesn't use your components. Her fix is two pieces: a manifest, a generated list of every component with its props, allowed values and defaults, and an MCP connection the agent queries instead of answering from memory. She walks through two routes, the Storybook MCP add-on and a custom design system MCP, then how a prototype is handed off from a design branch. Her caveat: it needs a system worth prototyping with. Part 2 of her In-System Design series.",
    url: "https://christinevallaure.substack.com/p/ai-prototyping-inside-your-design",
    type: "explainer",
    tags: ["design-systems", "ux-research"],
    pinned: false,
    dateAdded: "2026-11-21",
    source: "Christine Vallaure",
    thumbnail: "assets/img/thumbs/ai-prototyping-design-system.jpg",
  },
  // ---- Added Dec 23, 2026 from the Notion inbox (Design Hub Resource List) ----
  {
    id: "scrolltide-ai-studio-skill",
    title: "Scrolltide AI Studio — A Claude Skill for Websites That Move When You Scroll",
    description: "A free Claude skill for building pages around one scroll moment: a camera that travels as you scroll, a scene that parts, a route that draws itself. It starts from the full source of twelve real Scrolltide builds instead of a blank page, adapts one to your copy, palette and media, then checks it with screenshots at five scroll depths on desktop and phone. It can also write the build as a prompt for Lovable, Bolt, v0, Cursor or Windsurf. The skill's instructions and scripts are MIT; the builds are free to use on your own and client sites, but not to redistribute as templates.",
    url: "https://github.com/scrolltide/ai-studio-skill",
    type: "link",
    tags: ["claude-skills", "inspiration"],
    pinned: false,
    dateAdded: "2026-12-23",
    source: "Scrolltide",
    thumbnail: "assets/img/thumbs/scrolltide-ai-studio-skill.jpg",
  },
  {
    id: "elephant-goldfish-model",
    title: "Elephant-Goldfish Model — Design With Context, Review With Fresh Eyes",
    description: "Google's open-source plugin for designing and reviewing software with AI agents. The elephant holds your project context and drafts the spec; goldfish reviewers read it in fresh sessions with none of the earlier conversation, which exposes unstated assumptions and gaps; you settle the trade-offs and approve. A drift report compares existing design docs with the current source code and lists where they disagree. Works in Claude Code, Codex, ChatGPT and Antigravity; Apache 2.0 licensed.",
    url: "https://github.com/google/elephant-goldfish-model",
    type: "link",
    tags: ["claude-skills", "agent-architecture"],
    pinned: false,
    dateAdded: "2026-12-23",
    source: "Google",
    thumbnail: "assets/img/thumbs/elephant-goldfish-model.jpg",
  },
  {
    id: "pixelrag-visual-retrieval",
    title: "PixelRAG — Search Documents by How They Look, Not Just Their Text",
    description: "A Python toolkit from Berkeley researchers that renders web pages, PDFs and images as screenshots and retrieves over the images, so the tables, charts and layout that text parsing throws away stay readable. It covers the whole pipeline (render, embed, index, serve) and can index your own documents locally on Apple Silicon or an NVIDIA GPU. The renderer also ships as a Claude Code plugin that lets Claude screenshot a page and read the image instead of raw HTML. Apache 2.0 licensed; installs with pip install pixelrag.",
    url: "https://pypi.org/project/pixelrag/",
    type: "link",
    tags: ["local-ai", "agent-architecture"],
    pinned: false,
    dateAdded: "2026-12-23",
    source: "Berkeley SkyLab",
    thumbnail: "assets/img/thumbs/pixelrag-visual-retrieval.jpg",
  },
  {
    id: "seed-04",
    title: "[Placeholder] A file worth keeping local",
    description: "type: \"download\" — templates, PDFs, kits, anything meant to be grabbed rather than browsed. Point url at the actual file (this repo's /downloads folder, or an external host). Unpinned now that the toolkit and the Figma link fill the download/link pinned slots — demoted rather than deleted, still a valid example.",
    url: "#",
    type: "download",
    tags: ["design-systems"],
    pinned: false,
    dateAdded: "2026-08-11",
    source: "",
    placeholder: true,
  },
  {
    id: "seed-05",
    title: "[Placeholder] Unpinned example — Design",
    description: "Not every artifact needs to be pinned. This one shows up on Resources under Design but not on Home — set pinned:false (or omit it) for anything that isn't top-of-mind right now.",
    url: "#",
    type: "link",
    tags: ["design-systems"],
    pinned: false,
    dateAdded: "2026-08-10",
    source: "",
    placeholder: true,
  },
  {
    id: "seed-06",
    title: "[Placeholder] Unpinned example — Branding (folds into Design)",
    description: "Branding/identity content doesn't get its own tag — it's Design. This slot exists specifically to keep that decision from getting silently reversed later.",
    url: "#",
    type: "link",
    tags: ["design-systems"],
    pinned: false,
    dateAdded: "2026-08-09",
    source: "",
    placeholder: true,
  },
  {
    id: "seed-07",
    title: "[Placeholder] Unpinned example — Engineering",
    description: "Dev/technical resources — code references, tooling, technical implementation notes. The one tag with no craft or research angle, purely build-it material.",
    url: "#",
    type: "explainer",
    tags: ["agent-architecture"],
    pinned: false,
    dateAdded: "2026-08-08",
    source: "",
    placeholder: true,
  },
  {
    id: "seed-08",
    title: "[Placeholder] Unpinned example — Skills & Agents",
    description: "Once real artifacts replace these, delete the placeholder:true flag (or the whole object) — it's only here so the empty state never ships to a visitor.",
    url: "#",
    type: "link",
    tags: ["claude-skills"],
    pinned: false,
    dateAdded: "2026-08-07",
    source: "",
    placeholder: true,
  },
];
