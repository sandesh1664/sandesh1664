# Sandesh Joshi / Selected Software

A public, editorial portfolio for **Sandesh Joshi** — AI software engineer, backend developer and IoT builder. Published as a **Render Static Site** (build command `test -f dist/index.html`, publish directory `dist`). No frameworks, no build step, no runtime API keys.

## Pages

| Route | Purpose |
| --- | --- |
| `/index.html` | Hero, profile, flagship case studies with filters, research archive, capabilities, journey, contact |
| `/work.html` | The full index — nine expanded case studies with discipline filters and deep links (`/work.html#claimdesk`, `#evidenceai`, `#accident-detection`, `#siteproof`, `#applyroute`, `#quoteclear`, `#nepal`, `#smart-farmer`, `#iris-lab`) |
| `/iris.html` | Iris model explorer — a real scikit-learn logistic-regression model doing standardized softmax inference in the browser |
| `/404.html` | Custom not-found page |

## Design system

"Field notes" identity: warm archive paper (`#f3f1ea`), deep ink (`#101613`), electric chartreuse (`#c8f04a`) and burnt sienna (`#b0502e`). Type pairing: **Fraunces** (editorial serif, variable optical size) × **Space Grotesk** (UI) × **IBM Plex Mono** (meta). All fonts are self-hosted in `dist/fonts/` (OFL-licensed, subset to Latin). Motion uses IntersectionObserver reveals, session-once loading curtain, Ajman clock, stat counters, custom cursor and magnetic buttons on fine pointers — everything gated behind `prefers-reduced-motion`, and content never depends on JavaScript.

## Content integrity

- Photographs are Sandesh's originals (`dist/media/*.webp`), each used exactly once with meaningful alt text.
- CV: `dist/media/Sandesh-Joshi-CV.pdf` — the source of truth for experience, education (CGPA 3.00/4.00, final result awaited), credentials and reported outcomes.
- Publication titles and venue types are recorded exactly as supplied; DOI/publisher links are pending confirmation and deliberately not invented.
- Project facts come from each repository's README (ClaimDesk, EvidenceAI, SiteProof-UAE, ApplyRoute-UAE, QuoteClear-UAE, Nepal, accident-detection-system) and the CV (Smart Farmer IoT).
- No fabricated metrics, testimonials, company logos or employment dates.

## Running the Iris lab

`python3 train_iris.py` (with scikit-learn installed) regenerates `dist/data/iris-model.json`. Publish `dist/` as a static website. Browser inference performs standard scaling and a stable softmax over the exported coefficients.
