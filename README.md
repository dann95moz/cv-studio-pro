# CV Studio Pro

[![CI](https://github.com/dann95moz/cv-studio-pro/actions/workflows/ci.yml/badge.svg)](https://github.com/dann95moz/cv-studio-pro/actions/workflows/ci.yml)
[![Live Demo](https://img.shields.io/badge/demo-vercel-0f172a)](https://cv-studio-olive.vercel.app/)
[![React 19](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

Local-first, ATS-compliant resume tailoring and A4 PDF studio built with **React 19**, **TypeScript**, **Vite**, **Zustand**, and **Material UI**.

- **Live Demo:** https://cv-studio-olive.vercel.app/

## Highlights

- **Local-First Privacy:** Master profiles, job applications, and provider keys remain client-side in the browser with no mandatory backend database.
- **Structured Resume Tailoring:** Supports multi-provider LLM adapters (Google Gemini, OpenAI, Groq, Anthropic, Ollama) using the Strategy Pattern, anchored to a strict single source of truth to prevent hallucinated credentials.
- **Live Canvas Editing & A4 PDF Export:** Real-time preview with inline editing, 7 ATS-safe layout templates, curated color palettes, and in-browser PDF generation (`html2canvas` + `jsPDF`) plus native print styling.
- **ATS Gap Audit & Kanban Tracker:** Evaluates keyword alignment, quantifiable bullet structure, and tracks application versions across pipeline stages.
- **5-Language Internationalization:** Instant UI switching across `EN`, `ES`, `DE`, `FR`, and `IT` with on-demand lazy-loaded locale chunks (`-38%` entry JS: `740 kB → 458 kB`) and automated key-parity verification.
- **Automated Quality & Compliance Gates:** `scripts/audit-codebase.mjs` enforces architectural layer boundaries, zero explicit `any`, i18n parity, and UI anti-patterns alongside strict TypeScript, ESLint 9, and Vitest unit tests.
- **Optional Android Wrapper:** Capacitor configuration included for packaging mobile builds.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript 5.7, Vite 6, Material UI, Zustand |
| Parsing & Export | `pdfjs-dist`, `marked`, `DOMPurify`, `html2canvas`, `jsPDF` |
| i18n | `i18next`, `react-i18next` (`en`, `es`, `de`, `fr`, `it`) |
| Quality / CI | Vitest, ESLint 9, TypeScript (`tsc --noEmit`), custom compliance audit, GitHub Actions |
| Hosting | Vercel |

## Local Development

```bash
npm ci
npm run dev               # Start Vite dev server
npm run typecheck         # Strict TypeScript check
npm run lint              # ESLint 9 check
npm test                  # Vitest unit tests
npm run check:compliance  # Architecture, zero-any & i18n parity audit
npm run verify            # Run typecheck, lint, tests & compliance together
npm run build             # Production build
```

## License

[MIT](./LICENSE) © 2026 Daniel Corredor Acosta
