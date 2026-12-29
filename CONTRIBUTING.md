# Contributing to BUGBASH STUDIOS LLP Web

Thank you for contributing! Follow this concise workflow to keep visual consistency and TypeScript strictness intact.

## Local Setup

```bash
npm install
npm run dev
```

## Engineering Standards
- Preserve the exact color tokens in `src/index.css` (`#090909`, `#191919`, `#D6B46A`, `#A88A4A`, `#D8D8D8`, `#F5F0E6`, `#A6A6A6`).
- Keep Three.js scenes GPU-conscious (`dpr` capped, procedural `Lightformer` lighting, `prefers-reduced-motion` respected).
- Run `npm run build` (`tsc -b && vite build`) before opening a pull request.
