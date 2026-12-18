# Portfolio Development Report

## 1. Website structure

Responsive React + TypeScript + Vite single-page portfolio. Framer Motion provides reduced-motion-aware hero and scroll reveals, hover transitions, and case-study/lightbox transitions. Existing cream, coral and peach palette, charcoal typography and frosted-glass cards are retained.

## 2. Implemented sections

Hero, About, Technical Skills, Professional Experience, Featured Projects, Education, Achievements and Certificates, Resume, Contact, and footer. Navigation links scroll to sections; the Resume navigation item downloads the PDF, and Let's Talk scrolls to Contact.

## 3. Exact project list

1. Streaming-Live-RAG
2. LandslideAI
3. CivicPriorityAI
4. Job Market Intelligence
5. Plant Health Detection
6. AI-Based Student Attention Detection System

Each project card opens a detailed case-study modal with overview, problem, importance, solution, architecture, workflow, modules, features, technology rationale, engineering decisions, challenges, evaluation, limitations and future improvements. LandslideAI and CivicPriorityAI cards and case studies provide the supplied live demos and GitHub links:

- LandslideAI demo: https://landslide-ai-g39l.vercel.app/ · GitHub: https://github.com/CoolMoon003/LandslideAI
- CivicPriorityAI demo: https://civic-priority-ai.vercel.app/ · GitHub: https://github.com/CoolMoon003/CivicPriorityAi

Other projects have only verified repository links where available; no other demo links are shown.

## 4. Case-study sources and technical stacks

- **Streaming-Live-RAG:** Python, FastAPI, WebSockets, FAISS, BM25, Sentence Transformers and Ollama. Covers partial transcripts, WAIT/SUPPRESS/RETRIEVE control, retrieval-state reuse, delta retrieval, reciprocal-rank fusion, reranking, multi-intent evidence, citation checks and session protection. Its 18-case, 0-invalid-citation, 0.897 groundedness (26/29) result is labeled an internal experiment, not production validation.
- **LandslideAI:** React, FastAPI, scikit-learn, GeoPandas, Rasterio, Leaflet and Recharts. The case study describes Meghalaya historical susceptibility/risk analysis, GSI inventory, DEM, ESA WorldCover, IMD historical rainfall, OpenStreetMap context, terrain features, model comparisons, rainfall triggers and exposure maps. 79.15% accuracy / 80.42% F1 is explicitly described as an experimental geographic-block benchmark, not field validation or a live warning system.
- **CivicPriorityAI:** React, FastAPI, SQLite, Leaflet, pretrained YOLO26s and scikit-learn. Covers D00/D10/D20/D40 damage detection, road/context matching, explainable PriorityEngine, optional RandomForestRegressor, budget-aware 0/1 knapsack selection and review/repair workflow. Prototype boundaries and non-production demo role selection are stated.
- **Job Market Intelligence:** Python, FastAPI, MySQL, React, Vite, Recharts and React Leaflet. The repository README documents company scrapers, job search, analytics, PDF/DOCX resume parsing, keyword skill extraction, categorized match results and per-job skill roadmaps. It describes the core flow as functional end-to-end; no match-quality benchmark is claimed.
- **Plant Health Detection:** Python, Streamlit, PyTorch, Torchvision, MobileNetV3-Small, Pillow and NumPy. The case study includes image verification, four leaf classes and separate optional soil screening. The README's 54/56 candidate checkpoint result is identified as a small held-out experiment; candidate integration into the verifier is unconfirmed and field accuracy is not claimed.
- **AI-Based Student Attention Detection System:** MediaPipe Face Mesh and computer vision, using the architecture supplied in the task. Includes face presence, head direction, smoothed 0–100 estimate, state bands, five-second warning and session graph. No repository URL or quantitative evaluation was supplied; the estimate is explicitly not a definitive measure of attention or mental state.

## 5. Dexian experience

The actual company logo is copied from the supplied root image to `public/images/logos/dexian.png`, shown without stretching in the experience card. The card displays Data Analytics & AI/ML Intern, Dexian India Services Pvt. Ltd., Chennai, India, 18 May–19 June 2026, and the supplied SQL, ETL, Snowflake, SCD Type 2, Power BI, Tableau, Microsoft Fabric, Machine Learning, NLP, LLM and RAG focus areas. No internship report was found, so no additional task-level duties or accomplishments are claimed.

## 6. Portfolio logo and favicon

- `public/images/logos/p_logo.png` is the supplied original mark and source artwork.
- Transparent charcoal/coral variant: `public/images/logos/aishwaraya-logo.png`, used in the navbar and footer.
- Light inverse variant: `public/images/logos/aishwaraya-logo-inverse.png`, prepared for dark/colored overlays.
- `public/favicon.svg` uses the same source-derived mark; `index.html` links it as the favicon.
- The previous generated A monogram asset is removed from use and deleted.

## 7. Resume

The supplied PDF at `public/resume.pdf` is used directly. Hero and Resume section actions separately open it in a new tab or download it as `Aishwaraya_Anandan_Resume.pdf`; the navigation Resume item remains a download link.

## 8. Achievements and certificates

The five clean achievement cards show National Level Archery Player, IIMUN Gold Medalist, Coimbatore Hackathon, Ideathon and NAMO Trophy. Each has a View Certificate action. One shared Framer Motion lightbox handles all certificates, preserves image aspect ratio, closes with its button, backdrop or Escape, and locks background scrolling while open. Missing images produce a subtle unavailable message rather than a broken preview or placeholder.

Certificate mappings: `/certificate/1.png` — National Level Archery Player; `/certificate/2.png` — IIMUN Gold Medalist; `/certificate/3.png` — Coimbatore Hackathon; `/certificate/4.png` — Ideathon; `/certificate/5.png` — Dexian Internship Certificate; `/certificate/6.png` — NAMO Trophy. The Dexian experience card has its own Internship Certificate action opening image 5. At the latest check, `public/certificate/4.png` and `public/certificate/6.png` were present; add images 1, 2, 3 and 5 with the exact filenames to enable their previews.

## 9. Contact behavior and links

The form validates name, email and message, then creates a prefilled `mailto:` draft addressed to `aishwarayaanandan@gmail.com`. It explains that the visitor must review and send the draft; the website has no message server and does not report a server-side send.

- Email: [aishwarayaanandan@gmail.com](mailto:aishwarayaanandan@gmail.com)
- GitHub: https://github.com/Telepathy-004
- LinkedIn: https://www.linkedin.com/in/aishwaraya-a-08200528b/

## 10. Project illustration assets

Six custom conceptual SVGs are in `public/images/projects/` and appear on the corresponding cards and case studies:

- `streaming-rag.svg`
- `landslide-ai.svg`
- `civic-priority-ai.svg`
- `job-market-intelligence.svg`
- `plant-health.svg`
- `student-attention.svg`

These are technical illustrations, not product screenshots.

## 11. Files created and modified

- Modified: `src/App.tsx`, `src/styles.css`, `public/favicon.svg`, and this report.
- Added: source-derived `public/images/logos/aishwaraya-logo.png` and `aishwaraya-logo-inverse.png`. The original `p_logo.png` was supplied in the logo folder. Six SVG project illustrations and `public/certificate/.gitkeep` are also present.
- Removed: obsolete AA and generated A monogram SVG assets.
- Copied supplied assets: `Dexian Logo.png` → `public/images/logos/dexian.png`; `RESUME.pdf` → `public/resume.pdf`.

## 12. Missing assets or information

- Add certificate image files at `public/certificate/1.png`, `2.png`, `3.png` and `5.png`; `4.png` is present.
- The separate internship report was not present; its detailed activities cannot yet be verified.
- No source repository URL or benchmark was supplied/found for the student-attention project; its case study uses only the architecture provided in the task.

## 13. Remaining limitations

Contact delivery depends on the visitor having a configured email application and remains unsent until they confirm in that application. Certificate lightboxes show a brief unavailable message until the real images are added. The working LandslideAI demo is `https://landslide-ai-g39l.vercel.app/`; deployment checks are below.

## 14. Design and animation summary

The approved warm off-white, coral and peach direction is preserved. The supplied flowing A mark, restrained blurred ambient lighting, frosted-glass cards and project-specific artwork extend the existing visual system. Framer Motion powers the navbar entrance, hero stagger, section/card reveals, hover/press states and modal transitions; the scroll-state glass navbar and active-link accent animate smoothly. Reduced-motion preferences are respected.

## 15. Final polish updates

The supplied flowing A artwork (`p_logo.png`) is processed into transparent charcoal/coral and inverse variants for small-size clarity. The source-derived artwork now appears in the navbar, footer and favicon. The LandslideAI card and case-study link use `https://landslide-ai-g39l.vercel.app/`.

Animation polish includes a scrolled frosted navbar with active-section underline, animated mobile menu, soft layered hero glow and floating details, hoverable portrait, button press/hover feedback, blur/fade-up viewport reveals, interactive card elevations and modal/lightbox scale transitions. Reduced-motion preferences are respected, and keyboard focus rings are visible.

## 16. Validation

The production build passed with `npm run build`. Vite emitted `dist/resume.pdf`; its size and SHA-256 matched `public/resume.pdf`, and the preview server returned HTTP 200 with `Content-Type: application/pdf`. The View links use `target="_blank"` with no `download` attribute; the Download links use `/resume.pdf` with the filename `Aishwaraya_Anandan_Resume.pdf`. Local browser checks also verified certificate lightbox behavior and no horizontal overflow at desktop and mobile widths.

## 17. Certificate update and LandslideAI deployment diagnosis

The four achievement actions now use the requested numbered image paths, and the Dexian internship card directly opens `/certificate/5.png` through the same viewer. The viewer supports Escape, backdrop and close-button dismissal, respects reduced motion, preserves image proportions, and temporarily disables page scrolling.

The public `CoolMoon003/LandslideAI` GitHub remote is reachable. The two candidate domains were checked separately:

- `https://landslide-ai-g39v.vercel.app/` returns HTTP 404 with `X-Vercel-Error: DEPLOYMENT_NOT_FOUND`.
- `https://landslide-ai-g39l.vercel.app/` returns HTTP 200 from Vercel and renders the LandslideAI React application.

The second URL was checked in a browser after data finished loading. The page showed 865 historical landslides, 18,515 roads, 588 settlements, 419 active alerts and the risk distribution. Its separate Render-hosted FastAPI backend returned HTTP 200 for health, summary, scenario and distribution requests; the health response reported the required data/model files available. This verifies the g39l frontend and API are working together, so the portfolio's single LandslideAI `demoHref` now uses `https://landslide-ai-g39l.vercel.app/` for both the card and case-study modal. The g39v URL remains invalid.

The repository root and `frontend/` have no `vercel.json`; only `frontend/` contains a `package.json`. The frontend uses Vite (`npm run build`, default `dist` output), and `frontend/src/services/api.js` supports `VITE_API_URL`. Runtime requests currently reach `https://landslideai-ulf6.onrender.com/api`. The FastAPI backend is deployed separately and its health endpoint confirms its required data/model files.

Vercel project settings and deployment logs are not exposed in this workspace, so the repository connection, dashboard Root Directory/Build overrides and deployment history could not be independently inspected. No dashboard action is needed for the verified live URL. To inspect those settings, sign in to Vercel, open the project serving `landslide-ai-g39l.vercel.app`, check **Deployments → Production → Build Logs**, then check **Settings → Git**, **Settings → Build and Development Settings** (Root Directory `frontend`, Vite, `npm run build`, output `dist`), **Settings → Domains**, and **Settings → Environment Variables** (`VITE_API_URL` for the separate backend).
