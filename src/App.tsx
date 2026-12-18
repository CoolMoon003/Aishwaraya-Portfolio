import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import heroImage from '../Hero.jpeg'

const github = 'https://github.com/Telepathy-004'
const linkedin = 'https://www.linkedin.com/in/aishwaraya-a-08200528b/'
const email = 'aishwarayaanandan@gmail.com'
const certificates = {
  1: { src: '/certificate/1.png', title: 'National Level Archery Player' },
  2: { src: '/certificate/2.png', title: 'IIMUN Gold Medalist' },
  3: { src: '/certificate/3.png', title: 'Coimbatore Hackathon' },
  4: { src: '/certificate/4.png', title: 'Ideathon' },
  5: { src: '/certificate/5.png', title: 'Dexian Internship Certificate' },
  6: { src: '/certificate/6.png', title: 'NAMO Trophy' },
} as const

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Achievements', '#achievements'],
] as const

type CaseStudy = {
  label: string
  description: string
}

type Project = {
  index: string
  name: string
  kind: string
  image: string
  summary: string
  stack: string[]
  technologies: CaseStudy[]
  problem: string
  importance: string
  solution: string
  architecture: string
  workflow: string[]
  modules: string[]
  features: string[]
  decisions: string
  challenges: string
  evaluation: string
  limitations: string
  future: string
  href?: string
  demoHref?: string
}

const skills = [
  { number: '01', title: 'Programming Languages', items: ['Python', 'JavaScript'] },
  { number: '02', title: 'Backend Development', items: ['FastAPI', 'REST APIs', 'WebSockets'] },
  { number: '03', title: 'Frontend Development', items: ['React', 'Vite', 'Streamlit'] },
  { number: '04', title: 'Databases & Data Analytics', items: ['SQL', 'MySQL', 'SQLite', 'ETL', 'Snowflake', 'SCD Type 2', 'Power BI', 'Tableau', 'Microsoft Fabric'] },
  { number: '05', title: 'AI / Machine Learning', items: ['Machine Learning', 'NLP', 'LLMs', 'RAG', 'FAISS', 'PyTorch', 'scikit-learn', 'YOLO'] },
  { number: '06', title: 'Developer Tools', items: ['Git', 'GitHub', 'Uvicorn', 'Ollama', 'Leaflet', 'Recharts'] },
]

const projects: Project[] = [
  {
    index: '01',
    name: 'Streaming-Live-RAG',
    kind: 'Applied AI · Real-time retrieval',
    image: '/images/projects/streaming-rag.svg',
    summary: 'A local-first conversational RAG system that begins retrieving evidence while a user is still speaking and reuses or refines it when the transcript is committed.',
    stack: ['Python', 'FastAPI', 'WebSockets', 'FAISS', 'BM25', 'Sentence Transformers', 'Ollama'],
    technologies: [
      { label: 'Python + FastAPI', description: 'Expose the orchestration service and its browser-facing API.' },
      { label: 'WebSockets', description: 'Carry partial transcript and retrieval updates between browser and backend.' },
      { label: 'BM25 + FAISS', description: 'Combine sparse lexical retrieval with dense vector search.' },
      { label: 'Sentence Transformers', description: 'Rerank candidates locally with a cross-encoder.' },
      { label: 'Ollama', description: 'Run local answer generation rather than depending on a hosted model API.' },
    ],
    problem: 'Conventional retrieval waits for a complete query, adding avoidable latency to spoken interactions and repeating work as the transcript changes.',
    importance: 'In voice and live conversation, useful context can be collected before a speaker finishes, while answers still need to remain tied to evidence.',
    solution: 'A streaming retrieval controller makes WAIT, SUPPRESS or RETRIEVE decisions, then reuses matching retrieval state and fetches only new evidence when a query extends.',
    architecture: 'Browser speech transcription → FastAPI WebSocket → retrieval controller and session state → hybrid BM25 / FAISS search → reciprocal-rank fusion → cross-encoder reranking → evidence sufficiency and citation checks → local Ollama generation.',
    workflow: ['Partial speech transcript', 'Controller decision', 'Reuse or delta retrieval', 'Hybrid search + rank fusion', 'Rerank and select evidence', 'Generate and validate citations'],
    modules: ['Browser voice demo and push-to-talk interaction', 'Streaming RAG orchestrator and retrieval controller', 'BM25 and dense FAISS retrievers with RRF', 'Multi-intent decomposition and per-intent evidence', 'Evidence selection, sufficiency gating and citation validation', 'Session and generation protection against stale results'],
    features: ['Starts retrieval against partial transcripts', 'Reuses evidence for exact or extended queries', 'Supports delta retrieval to avoid repeated work', 'Shows controller, retrieval, evidence and generation stages', 'Offers Judge Mode and Conference Mode'],
    decisions: 'Local-first, CPU-oriented models keep the demo self-contained. Hybrid retrieval balances term matching with semantic similarity; evidence gating and citation checks prioritize grounded answers over unsupported completion.',
    challenges: 'Streaming introduces stale and overlapping work. Session/generation protection, state reuse and query-delta handling are used to keep changing transcripts from mixing results.',
    evaluation: 'The repository documents an internal 18-case experimental benchmark with 0 invalid citations and groundedness of 0.897 (26/29). This is a small internal benchmark, not production validation.',
    limitations: 'The repository describes a demo over its supplied corpus, not evidence of production deployment. The internal benchmark is limited in size, and performance outside the documented domain is not established.',
    future: 'Broaden independently reviewed evaluation, stress-test concurrent transcript updates, measure end-to-end latency on representative devices and expand corpus-domain coverage.',
    href: 'https://github.com/CoolMoon003/Streaming_Live_Rag',
  },
  {
    index: '02',
    name: 'LandslideAI',
    kind: 'Applied AI · Geospatial risk',
    image: '/images/projects/landslide-ai.svg',
    summary: 'A geospatial landslide susceptibility and historical risk analysis prototype for Meghalaya, India, bringing terrain, rainfall triggers and exposed infrastructure into a map-led workflow.',
    stack: ['React', 'FastAPI', 'scikit-learn', 'GeoPandas', 'Rasterio', 'Leaflet', 'Recharts'],
    demoHref: 'https://landslide-ai-g39l.vercel.app/',
    technologies: [
      { label: 'React + Leaflet', description: 'Present interactive risk layers, locations and infrastructure on maps.' },
      { label: 'FastAPI', description: 'Serve risk, infrastructure and model insight endpoints.' },
      { label: 'GeoPandas + Rasterio', description: 'Work with vector and raster geospatial inputs.' },
      { label: 'scikit-learn', description: 'Compare classical susceptibility models using spatially aware evaluation.' },
      { label: 'Recharts', description: 'Visualize rainfall triggers, risk distributions and model insights.' },
    ],
    problem: 'Terrain conditions, historical landslide records and rainfall have different spatial forms; reviewing them separately makes it harder to understand where susceptibility and exposure coincide.',
    importance: 'A clear view of historical susceptibility and infrastructure exposure can support analysis and planning, while making the limits of the data visible.',
    solution: 'Combine a geospatial feature pipeline and model comparisons with interactive terrain, rainfall, road and settlement views.',
    architecture: 'GSI landslide inventory + DEM / ESA WorldCover / IMD historical rainfall / OpenStreetMap → terrain feature engineering → model training and geographic block evaluation → FastAPI services → React maps and charts.',
    workflow: ['Prepare inventory and spatial data', 'Derive elevation, slope, aspect, curvature and land-cover features', 'Compare candidate classifiers', 'Score historical rainfall triggers', 'Overlay susceptibility, roads and settlements', 'Review model and risk visualizations'],
    modules: ['Geospatial data preparation and feature engineering', 'Random Forest, Gradient Boosting, XGBoost and Logistic Regression comparisons', 'Historical rainfall trigger scoring', 'Terrain susceptibility and risk mapping', 'Road and settlement exposure visualization', 'Frontend map, charts and model insights'],
    features: ['Maps terrain susceptibility and historical risk', 'Visualizes rainfall trigger windows', 'Shows terrain, roads and settlement context', 'Compares model insights and feature importance', 'Provides distribution and exposure views'],
    decisions: 'Geographic block-based splits are used to reduce overly optimistic evaluation from spatially adjacent train/test examples. Separate risk layers keep terrain susceptibility, rainfall triggers and exposure interpretable.',
    challenges: 'Combining raster and vector sources requires consistent projections, aligned spatial features and clear separation between historical susceptibility and rainfall-triggered views.',
    evaluation: 'The supplied project brief reports a Random Forest benchmark of 79.15% accuracy and 80.42% F1 with geographic block-based splits. These are experimental model results, not field validation.',
    limitations: 'This is not a live early-warning system. Historical model evaluation does not establish operational warning performance or field accuracy; data coverage and spatial resolution constrain interpretation.',
    future: 'Validate with independent geographic and temporal data, document uncertainty, improve operational rainfall feeds and evaluate with local domain experts before any warning-oriented use.',
    href: 'https://github.com/CoolMoon003/LandslideAI',
  },
  {
    index: '03',
    name: 'CivicPriorityAI',
    kind: 'Civic technology · Decision support',
    image: '/images/projects/civic-priority-ai.svg',
    summary: 'A Vellore-focused civic repair-priority prototype combining road-damage evidence, mapped road context and a budget-aware review workflow.',
    stack: ['React', 'FastAPI', 'SQLite', 'Leaflet', 'YOLO', 'scikit-learn'],
    demoHref: 'https://civic-priority-ai.vercel.app/',
    technologies: [
      { label: 'React + Leaflet', description: 'Provide role-oriented review screens and a map of complaints and roads.' },
      { label: 'FastAPI + SQLite', description: 'Support complaint, review and repair workflow APIs with a local relational store.' },
      { label: 'Pretrained YOLO26s', description: 'Detect four road-damage classes from uploaded images; the project uses a pretrained checkpoint, not a model trained by the project.' },
      { label: 'scikit-learn', description: 'Provide an optional RandomForestRegressor signal alongside the rule-based score.' },
    ],
    problem: 'Road reports need review in context: image evidence alone does not capture road importance, recurrence, nearby facilities or budget constraints.',
    importance: 'An explainable, auditable queue can help reviewers organize limited repair capacity without treating an automated score as a final decision.',
    solution: 'Combine complaint intake, image-based damage evidence, mapped road/context data, an explainable PriorityEngine baseline and a budget-constrained selection workflow.',
    architecture: 'Complaint and image → pretrained YOLO26s D00/D10/D20/D40 detection → road matching and available context → deterministic PriorityEngine → optional baseline-trained RandomForestRegressor → admin review → 0/1 knapsack selection → technician repair and recorded outcome.',
    workflow: ['Submit complaint and image', 'Detect damage class and confidence', 'Match nearest road and contextual features', 'Calculate explainable baseline priority', 'Review queue and budget selection', 'Assign, repair and record outcome'],
    modules: ['Complaint intake and duplicate / recurrence warnings', 'Road-damage image detection', 'Road and nearby-facility context', 'Explainable PriorityEngine scoring', 'Optional RandomForestRegressor prediction', 'Budget optimizer and technician repair workflow'],
    features: ['Damage classes D00, D10, D20 and D40', 'Uses mapped road-network features and safety context', 'Separates authoritative baseline score from optional AI prediction', 'Budget-aware 0/1 knapsack repair selection', 'Admin and technician workflow prototype'],
    decisions: 'The explainable rule-based PriorityEngine remains authoritative for queue ranking and optimization; the optional Random Forest does not overwrite that baseline. YOLO supplies image evidence, not severity policy.',
    challenges: 'The system distinguishes image confidence, policy-derived severity and repair priority; contextual data completeness and real-world report verification remain separate concerns.',
    evaluation: 'The public README documents prototype behavior and explicitly limits the optional priority model to a small baseline-derived sample. No validated real-world repair accuracy or optimization outcome is claimed.',
    limitations: 'This is a prototype. Demo role selection is not production authentication; reports and contextual data can be incomplete or synthetic; priority scores are decision support, not municipal policy or repair commitments.',
    future: 'Validate with genuine, consented repair outcomes; define a defensible outcome target; strengthen authentication and audit controls; assess coverage and fairness with stakeholders.',
    href: 'https://github.com/CoolMoon003/CivicPriorityAi',
  },
  {
    index: '04',
    name: 'Job Market Intelligence',
    kind: 'Data product · Career insights',
    image: '/images/projects/job-market-intelligence.svg',
    summary: 'A full-stack job-market platform that collects job listings, surfaces hiring trends and compares an uploaded resume with available roles.',
    stack: ['Python', 'FastAPI', 'MySQL', 'React', 'Vite', 'Recharts', 'React Leaflet'],
    technologies: [
      { label: 'FastAPI + Python', description: 'Expose job, resume analysis, scraper and dashboard API routes.' },
      { label: 'MySQL + PyMySQL', description: 'Persist scraped listings and their searchable attributes.' },
      { label: 'React + Vite', description: 'Build the dashboard, job search and resume analysis interface.' },
      { label: 'Recharts + React Leaflet', description: 'Visualize job trends and geographic distribution.' },
      { label: 'PDF/DOCX parsing', description: 'Extract resume text for keyword-based skill detection and matching.' },
    ],
    problem: 'Job seekers often have listings scattered across sources and limited visibility into how their skills compare with roles and market demand.',
    importance: 'Combining discoverable listings, skill trends and resume-to-role guidance can make job exploration more informed.',
    solution: 'The documented application scrapes selected company listings into MySQL, provides search and analytics, and compares parsed resume skills with jobs to produce match categories and per-role learning roadmaps.',
    architecture: 'Company scrapers → FastAPI scraper manager → MySQL jobs store → jobs/search/stats APIs → React dashboard, maps and charts; uploaded PDF/DOCX → text parser → keyword skill extractor → job matcher → categorized results and roadmap.',
    workflow: ['Scrape selected sources', 'Insert and query stored listings', 'Explore dashboard, search and location analytics', 'Upload PDF or DOCX resume', 'Extract skills and score job matches', 'Review category and missing-skill roadmap'],
    modules: ['Company-specific scrapers and scraper controls', 'FastAPI routes and MySQL persistence', 'Dashboard charts, maps and recent listings', 'Live job/company/skill search', 'Resume parsing and keyword skill extraction', 'Match categorization and per-job roadmap'],
    features: ['Job discovery and filtering/search', 'Hiring analytics by company, skill, source and location', 'Resume upload and detected skills', 'Ready to Apply / Apply with Improvements / Not Ready Yet categories', 'Per-job match score and missing-skill roadmap', 'Admin scraper controls'],
    decisions: 'The README describes keyword-based skill extraction and matching, not an embedding or learned recommendation model. Source-specific scrapers and API-backed dashboard views keep data collection distinct from user analysis.',
    challenges: 'Listings can differ in structure and location naming; scraped job freshness and aliases affect the usefulness of analytics and matches.',
    evaluation: 'The repository README describes the core scrape → store → analyze → dashboard → resume match → roadmap → admin flow as functional end-to-end. No ranking-quality benchmark is published.',
    limitations: 'The project documents remaining responsive-layout and release polish. Scraper availability, listing freshness and keyword-based parsing/matching can affect results; this is not a guarantee of job suitability.',
    future: 'Add a documented freshness policy, normalize job skills and locations, evaluate match quality with reviewed examples and complete responsive/release validation.',
    href: 'https://github.com/CoolMoon003/job-market-intelligence',
  },
  {
    index: '05',
    name: 'Plant Health Detection',
    kind: 'Computer vision · Plant assessment',
    image: '/images/projects/plant-health.svg',
    summary: 'An academic plant-health assessment prototype that classifies uploaded leaf images and optionally reports separate soil screening findings.',
    stack: ['Python', 'Streamlit', 'PyTorch', 'Torchvision', 'MobileNetV3-Small', 'Pillow', 'NumPy'],
    technologies: [
      { label: 'Streamlit', description: 'Build the image upload and assessment interface.' },
      { label: 'PyTorch + Torchvision', description: 'Load and run the image-classification model.' },
      { label: 'MobileNetV3-Small', description: 'Use a compact convolutional architecture for four-class leaf-image classification.' },
      { label: 'Pillow + NumPy', description: 'Support image handling and numeric preprocessing.' },
      { label: 'Ollama (optional)', description: 'Offer local language-model explanations when configured.' },
    ],
    problem: 'A leaf photo and optional soil readings can provide different kinds of plant-health clues, but should not be conflated into a single unsupported diagnosis.',
    importance: 'Separating image-model output from rule-based soil screening makes the evidence behind the displayed assessment clearer.',
    solution: 'Verify an uploaded image, preprocess it for a MobileNetV3-Small classifier, and present its prediction separately from optional soil readings and threshold-based screening.',
    architecture: 'Leaf upload → image preview and verifier → preprocessing → MobileNetV3-Small classification → optional soil input validation and independent rules → consolidated report with distinct image and soil findings.',
    workflow: ['Upload and preview leaf image', 'Check that image is suitable for classification', 'Preprocess and classify', 'Optionally enter N/P/K, pH and moisture readings', 'Run separate soil-screening rules', 'Review combined but distinct findings'],
    modules: ['Streamlit upload and report interface', 'Leaf image verifier', 'Image preprocessing and model inference', 'Four-class result presentation', 'Optional soil-condition screening and recommendations', 'Optional local Ollama explanation'],
    features: ['Healthy, nitrogen deficiency, phosphorus deficiency and potassium deficiency classes', 'Image verification before classification', 'Optional N/P/K, pH and moisture inputs', 'Soil findings are not used to change the image prediction'],
    decisions: 'Image predictions and soil-rule results are kept separate. The project README notes a candidate checkpoint evaluation but does not confirm that checkpoint is permanently promoted through the verifier pipeline.',
    challenges: 'Leaf imagery can vary beyond the training/test conditions, and an image verifier must avoid treating unsupported images as reliable plant evidence.',
    evaluation: 'The README reports a candidate-model result of 54/56 (96.43%) on a held-out 56-image test set; the earlier production checkpoint scored 35/56 (62.50%) on the same set. This small experiment is not field validation, and candidate integration with the full verifier is unconfirmed.',
    limitations: 'Only four classes are supported. The test set is small; real-world field performance is unknown. Soil thresholds are provisional, and the app is an academic prototype, not professional agricultural diagnosis.',
    future: 'Validate the full verifier/classifier pipeline, use larger independently collected images, improve unsupported-image rejection and review soil rules with reliable agronomic sources.',
    href: 'https://github.com/CoolMoon003/PlantHealthWebsite',
  },
  {
    index: '06',
    name: 'AI-Based Student Attention Detection System',
    kind: 'Computer vision · Learning analytics',
    image: '/images/projects/student-attention.svg',
    summary: 'A camera-based prototype that estimates visible head direction during a study session and summarizes the estimate with a smoothed attention score.',
    stack: ['MediaPipe Face Mesh', 'Computer Vision'],
    technologies: [
      { label: 'MediaPipe Face Mesh', description: 'Estimate facial landmarks used by the head-direction heuristic.' },
      { label: 'Camera interface', description: 'Provide a fullscreen monitoring view for a user-initiated session.' },
      { label: 'Smoothing + session analytics', description: 'Reduce moment-to-moment score fluctuations and summarize session estimates.' },
    ],
    problem: 'During a study session, a learner may want a lightweight visual indicator of whether their head appears oriented toward the screen.',
    importance: 'A coarse self-reflection aid can encourage review of study patterns, but must not be mistaken for an objective measure of attention or mental state.',
    solution: 'Use face presence and head direction categories to produce a smoothed 0–100 estimate, state color and a post-session trend graph.',
    architecture: 'User-started camera session → face presence detection → MediaPipe Face Mesh landmarks → direction heuristic (left/right/down/forward) → 0–100 smoothed score and state → delayed distraction warning → session analytics chart.',
    workflow: ['Start fullscreen camera session', 'Detect face presence', 'Estimate head direction', 'Update smoothed score and color state', 'Warn after over five seconds of distraction state', 'Review post-session trend graph'],
    modules: ['Fullscreen camera monitoring interface', 'Face presence detection', 'Head direction classifier', 'Score smoothing and 70/40 state bands', 'Five-second distraction warning', 'Post-session analytics graph'],
    features: ['Head direction: left, right, down and forward', 'Attention estimate from 0 to 100 with smoothing', 'Green 70–100, yellow 40–69 and red 0–39 states', 'Distraction warning after more than five seconds', 'Post-session score visualization'],
    decisions: 'A smoothed heuristic score and coarse bands make the live signal readable, but the UI should describe it as an estimate rather than a psychological assessment.',
    challenges: 'Head pose is only a visible proxy; camera angle, lighting, occlusion and individual behavior can affect landmark detection and direction estimates.',
    evaluation: 'No verified quantitative evaluation or benchmark was supplied for this project.',
    limitations: 'The score is an experimental estimate, not a definitive measure of attention, learning, engagement or mental state. Camera-derived signals can be noisy and context-dependent.',
    future: 'Evaluate robustness across camera positions and accessibility needs, make uncertainty prominent, minimize or avoid stored video and study use with appropriate consent and safeguards.',
  },
]

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon">
      {diagonal ? <path d="M4 12 12 4M5 4h7v7" /> : <path d="M2.5 8h10m-4-4 4 4-4 4" />}
    </svg>
  )
}

function Reveal({ children, className, delay = 0, interactive = false }: { children: React.ReactNode; className?: string; delay?: number; interactive?: boolean }) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22, filter: 'blur(5px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      whileHover={interactive && !reduceMotion ? { y: -4, scale: 1.008 } : undefined}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduceMotion = useReducedMotion()
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const sections: [string, string][] = [
    ['Project overview', project.summary],
    ['Problem statement', project.problem],
    ['Why it matters', project.importance],
    ['Proposed solution', project.solution],
    ['System architecture', project.architecture],
  ]

  return (
    <motion.div className="case-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24 }} onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <motion.article
        className="case-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.99 }}
        transition={{ duration: reduceMotion ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="case-close" type="button" onClick={onClose} aria-label="Close case study">×</button>
        <div className="case-hero">
          <img src={project.image} alt="" />
          <div><p className="eyebrow">{project.index} / 06 · {project.kind}</p><h2 id="case-title">{project.name}</h2></div>
        </div>
        <div className="case-body">
          {sections.map(([title, copy]) => <section className="case-section" key={title}><h3>{title}</h3><p>{copy}</p></section>)}
          <section className="case-section">
            <h3>Technical workflow</h3>
            <div className="workflow" aria-label="Project workflow">
              {project.workflow.map((step, index) => <div className="workflow-step" key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></div>)}
            </div>
          </section>
          <section className="case-section"><h3>Main modules</h3><ul>{project.modules.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="case-section"><h3>Important features</h3><ul>{project.features.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section className="case-section">
            <h3>Technologies &amp; why they fit</h3>
            <div className="technology-list">{project.technologies.map((technology) => <p key={technology.label}><strong>{technology.label}</strong><span>{technology.description}</span></p>)}</div>
          </section>
          <section className="case-section"><h3>Engineering decisions</h3><p>{project.decisions}</p></section>
          <section className="case-section"><h3>Challenges addressed</h3><p>{project.challenges}</p></section>
          <section className="case-section case-evaluation"><h3>Evaluation / results</h3><p>{project.evaluation}</p></section>
          <section className="case-section"><h3>Limitations &amp; scope</h3><p>{project.limitations}</p></section>
          <section className="case-section"><h3>Possible next steps</h3><p>{project.future}</p></section>
          <section className="case-section"><h3>Technology stack</h3><div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></section>
        </div>
        <div className="case-footer">
          <span className="case-honesty">Experimental / prototype work. See limitations above.</span>
          {project.demoHref && <a className="button button-secondary" href={project.demoHref} target="_blank" rel="noreferrer">Live Demo <ArrowIcon diagonal /></a>}
          {project.href && <a className="button button-primary" href={project.href} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>}
        </div>
      </motion.article>
    </motion.div>
  )
}

type CertificateNumber = keyof typeof certificates
type CertificatePreview = (typeof certificates)[CertificateNumber]

function CertificateViewer({ certificate, unavailable, onClose, reduceMotion }: {
  certificate: CertificatePreview | null
  unavailable: string
  onClose: () => void
  reduceMotion: boolean | null
}) {
  const isOpen = Boolean(certificate || unavailable)

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  return <AnimatePresence>
    {isOpen && <motion.div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label={certificate ? `${certificate.title} certificate` : 'Certificate unavailable'} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.24 }} onClick={onClose}>
      <motion.div className={`certificate-viewer-content${certificate ? '' : ' certificate-message glass-card'}`} initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: reduceMotion ? 0 : 0.24 }} onClick={(event) => event.stopPropagation()}>
        <button type="button" className="lightbox-close" aria-label="Close certificate preview" onClick={onClose}>×</button>
        {certificate
          ? <><img className="certificate-viewer-image" src={certificate.src} alt={`${certificate.title} certificate`} /><p className="certificate-viewer-title">{certificate.title}</p></>
          : <p>{unavailable}</p>}
      </motion.div>
    </motion.div>}
  </AnimatePresence>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [activeProject, setActiveProject] = useState<Project | null>(null)
  const [activeCertificate, setActiveCertificate] = useState<CertificatePreview | null>(null)
  const [certificateUnavailable, setCertificateUnavailable] = useState('')
  const [formNotice, setFormNotice] = useState('')
  const reduceMotion = useReducedMotion()
  const closeMenu = () => setMenuOpen(false)
  const openCertificate = (number: CertificateNumber) => {
    const certificate = certificates[number]
    setActiveCertificate(null)
    setCertificateUnavailable('')
    const image = new Image()
    image.onload = () => {
      setActiveCertificate(certificate)
    }
    image.onerror = () => {
      const certificateName = certificate.title.toLowerCase().endsWith('certificate')
        ? certificate.title
        : `${certificate.title} certificate`
      setCertificateUnavailable(`${certificateName} is not available yet.`)
    }
    image.src = certificate.src
  }
  const closeCertificate = useCallback(() => {
    setActiveCertificate(null)
    setCertificateUnavailable('')
  }, [])

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 18)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-18% 0px -68% 0px', threshold: [0, 0.1, 0.25, 0.5] })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => {
      window.removeEventListener('scroll', updateScrollState)
      observer.disconnect()
    }
  }, [])

  const sendMessage = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    const data = new FormData(form)
    const name = String(data.get('name')).trim()
    const sender = String(data.get('senderEmail')).trim()
    const message = String(data.get('message')).trim()
    const subject = `Portfolio enquiry from ${name}`
    const body = `Name: ${name}\nEmail: ${sender}\n\n${message}`
    setFormNotice('Your email application should open with this message prefilled. Review it and press Send there; this website does not send messages to a server.')
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <motion.header className="site-header" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>
        <nav className={`nav-shell${isScrolled ? ' nav-shell-scrolled' : ''}`} aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Aishwaraya Anandan, home" onClick={closeMenu}>
            <img className="brand-monogram" src="/images/logos/aishwaraya-logo.png" alt="" />
            <span>Aishwaraya Anandan</span>
          </a>
          <button className={`menu-toggle${menuOpen ? ' is-open' : ''}`} type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
          <div className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
            {links.map(([label, href]) => <a className={activeSection === href.slice(1) ? 'active-nav-link' : ''} aria-current={activeSection === href.slice(1) ? 'location' : undefined} key={href} href={href} onClick={closeMenu}>{label}</a>)}
            <a className="nav-resume" href="/resume.pdf" download="Aishwaraya_Anandan_Resume.pdf" onClick={closeMenu}>Resume <ArrowIcon diagonal /></a>
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowIcon diagonal /></a>
          </div>
        </nav>
      </motion.header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.p className="eyebrow hero-eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
              SOFTWARE ENGINEER <span className="eyebrow-line" /> VIT VELLORE · 2023—2028
            </motion.p>
            <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, delay: 0.08 }}>
              Building intelligent software.<span> Engineering the future.</span>
            </motion.h1>
            <motion.p className="hero-intro" initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.2 }}>
              I&apos;m Aishwaraya, an Integrated M.Tech Software Engineering student drawn to thoughtful backend systems and applied AI.
            </motion.p>
            <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.55, delay: 0.3 }}>
              <motion.a className="button button-primary" href="#projects" whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>View my work <ArrowIcon /></motion.a>
              <motion.a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer" whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>View Resume <ArrowIcon diagonal /></motion.a>
              <motion.a className="button button-primary" href="/resume.pdf" download="Aishwaraya_Anandan_Resume.pdf" whileHover={reduceMotion ? undefined : { y: -3, scale: 1.025 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>Download Resume <ArrowIcon diagonal /></motion.a>
            </motion.div>
            <motion.div className="hero-socials" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.5, delay: 0.42 }}>
              <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a><span className="social-divider" /><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
            </motion.div>
          </div>
          <motion.div className="hero-visual" initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 14 }} animate={{ opacity: 1, scale: 1, x: 0 }} whileHover={reduceMotion ? undefined : { scale: 1.012 }} transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}>
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            {!reduceMotion && <><motion.span className="hero-float hero-float-one" animate={{ y: [0, -8, 0], opacity: [0.65, 1, 0.65] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} /><motion.span className="hero-float hero-float-two" animate={{ y: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }} /></>}
            <div className="portrait-frame"><img src={heroImage} alt="Aishwaraya Anandan" fetchPriority="high" /></div>
            <div className="portrait-note"><span className="note-dot" /><span>Engineering with intention</span></div><span className="hero-index">01 / 09</span>
          </motion.div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section-wrap content-section about-section" id="about">
          <Reveal className="section-heading"><p className="eyebrow"><span className="section-number">01</span> A LITTLE ABOUT ME</p><h2>Curiosity, shaped into <em>working software.</em></h2></Reveal>
          <div className="about-grid"><Reveal className="about-lead"><p>I&apos;m pursuing an Integrated M.Tech in Software Engineering at VIT Vellore, where I build a strong foundation in designing and developing software.</p></Reveal>
            <Reveal className="about-detail" delay={0.1}><p>My interests sit at the intersection of backend development and applied AI—from retrieval-augmented systems to data-informed decision tools. I enjoy breaking a complex problem into clear, testable parts and building practical solutions around real constraints.</p><a className="text-link" href="#projects">Explore selected work <ArrowIcon /></a></Reveal></div>
          <div className="about-facts"><div><span className="fact-value">2023—28</span><span className="fact-label">Integrated M.Tech</span></div><div><span className="fact-value">VIT</span><span className="fact-label">Vellore, India</span></div><div><span className="fact-value">AI + Backend</span><span className="fact-label">Areas of focus</span></div></div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <Reveal className="section-heading"><p className="eyebrow"><span className="section-number">02</span> TECHNICAL SKILLS</p><h2>A toolkit for <em>building things that work.</em></h2><p className="section-description">Technologies reflected in the supplied projects and internship focus areas.</p></Reveal>
          <div className="skills-grid">{skills.map((group, index) => <Reveal className="skill-card glass-card" key={group.title} delay={(index % 3) * 0.06} interactive><span className="skill-number">{group.number}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div></Reveal>)}</div>
        </section>

        <section className="section-wrap content-section experience-section" id="experience">
          <Reveal className="section-heading"><p className="eyebrow"><span className="section-number">03</span> PROFESSIONAL EXPERIENCE</p><h2>Learning through <em>real-world data.</em></h2></Reveal>
          <Reveal className="experience-card glass-card" interactive>
            <div className="experience-date"><span>18 MAY —</span><span>19 JUNE</span><span className="date-year">2026</span></div>
            <div className="experience-main">
              <div className="experience-title-row"><div><p className="eyebrow experience-label">INTERNSHIP · CHENNAI, INDIA</p><h3>Data Analytics &amp; AI/ML Intern</h3><p className="company-name">Dexian India Services Pvt. Ltd.</p></div>
                <div className="experience-logo"><img src="/images/logos/dexian.png" alt="Dexian" /></div></div>
              <div className="experience-focus"><div><h4>Data &amp; analytics</h4><p>SQL · ETL · Snowflake · SCD Type 2 · Power BI · Tableau · Microsoft Fabric</p></div><div><h4>AI / ML focus areas</h4><p>Machine Learning · NLP · LLMs · Retrieval-Augmented Generation</p></div></div>
              <button className="experience-certificate" type="button" onClick={() => openCertificate(5)}>
                <svg className="experience-certificate-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3.75h8l4 4v12.5H6z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M14 3.75v4h4M9 12h6M9 15h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></svg>
                <span className="experience-certificate-copy"><strong>Internship Certificate</strong><span>View Certificate <ArrowIcon /></span></span>
              </button>
              <p className="experience-note">The internship report was not present in the supplied folder, so this portfolio lists only the supplied role, dates and focus areas rather than attributing specific implementation work.</p>
            </div>
          </Reveal>
        </section>

        <section className="section-wrap content-section projects-section" id="projects">
          <Reveal className="section-heading projects-heading"><div><p className="eyebrow"><span className="section-number">04</span> FEATURED PROJECTS</p><h2>Ideas made <em>tangible.</em></h2></div><p className="section-description">Six selected projects across retrieval, geospatial risk, civic technology, career intelligence and computer vision.</p></Reveal>
          <div className="project-grid">
            {projects.map((project, index) => <Reveal className="project-card glass-card" key={project.name} delay={(index % 2) * 0.06} interactive>
              <button className="project-image-button" type="button" onClick={() => setActiveProject(project)} aria-label={`Open ${project.name} case study`}><img className="project-image" src={project.image} alt="" loading="lazy" /></button>
              <div className="project-content"><p className="project-kind">{project.kind}</p><h3>{project.name}</h3><p className="project-description">{project.summary}</p><div className="project-tags">{project.stack.slice(0, 5).map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="project-card-actions">
                  <button className="text-link" type="button" onClick={() => setActiveProject(project)}>Explore case study <ArrowIcon /></button>
                  <div className="project-external-links">
                    {project.demoHref && <a className="project-card-link" href={project.demoHref} target="_blank" rel="noreferrer">Live Demo <ArrowIcon diagonal /></a>}
                    {project.href && <a className="project-card-link" href={project.href} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a>}
                  </div>
                </div>
              </div>
            </Reveal>)}
          </div>
        </section>

        <section className="section-wrap content-section education-section" id="education">
          <Reveal className="section-heading"><p className="eyebrow"><span className="section-number">05</span> EDUCATION</p><h2>Grounded in <em>software engineering.</em></h2></Reveal>
          <Reveal className="education-card glass-card"><div className="education-badge">VIT</div><div className="education-main"><p className="eyebrow">VELLORE INSTITUTE OF TECHNOLOGY</p><h3>Integrated M.Tech Software Engineering</h3><p>Vellore, Tamil Nadu, India</p></div><div className="education-meta"><span>2023—2028</span><span>CGPA <strong>7.73</strong></span></div></Reveal>
        </section>

        <section className="section-wrap content-section achievements-section" id="achievements">
          <Reveal className="section-heading"><p className="eyebrow"><span className="section-number">06</span> ACHIEVEMENTS &amp; RECOGNITION</p><h2>Discipline with <em>perspective.</em></h2></Reveal>
          <div className="achievement-grid">
            <Reveal className="achievement-card glass-card" interactive><span className="achievement-symbol">01</span><div className="achievement-copy"><h3>National Level Archery Player</h3><button className="achievement-certificate-button" type="button" onClick={() => openCertificate(1)}>View Certificate <ArrowIcon diagonal /></button></div></Reveal>
            <Reveal className="achievement-card glass-card" delay={0.04} interactive><span className="achievement-symbol">02</span><div className="achievement-copy"><h3>IIMUN Gold Medalist</h3><button className="achievement-certificate-button" type="button" onClick={() => openCertificate(2)}>View Certificate <ArrowIcon diagonal /></button></div></Reveal>
            <Reveal className="achievement-card glass-card" delay={0.08} interactive><span className="achievement-symbol">03</span><div className="achievement-copy"><h3>Coimbatore Hackathon</h3><button className="achievement-certificate-button" type="button" onClick={() => openCertificate(3)}>View Certificate <ArrowIcon diagonal /></button></div></Reveal>
            <Reveal className="achievement-card glass-card" delay={0.12} interactive><span className="achievement-symbol">04</span><div className="achievement-copy"><h3>Ideathon</h3><button className="achievement-certificate-button" type="button" onClick={() => openCertificate(4)}>View Certificate <ArrowIcon diagonal /></button></div></Reveal>
            <Reveal className="achievement-card glass-card" delay={0.16} interactive><span className="achievement-symbol">05</span><div className="achievement-copy"><h3>NAMO Trophy</h3><button className="achievement-certificate-button" type="button" onClick={() => openCertificate(6)}>View Certificate <ArrowIcon diagonal /></button></div></Reveal>
          </div>
        </section>

        <section className="resume-band" id="resume">
          <div className="section-wrap resume-inner"><Reveal><p className="eyebrow"><span className="section-number">07</span> RESUME</p><h2>A closer look at <em>my experience.</em></h2><p className="resume-copy">View the original resume in your browser or download a copy.</p></Reveal>
            <Reveal className="resume-action" delay={0.08}>
              <div className="resume-actions">
                <a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">View Resume <span className="resume-file-icon">PDF</span><ArrowIcon diagonal /></a>
                <a className="button button-primary" href="/resume.pdf" download="Aishwaraya_Anandan_Resume.pdf">Download Resume <ArrowIcon diagonal /></a>
              </div>
              <span className="resume-hint">View in a new tab or download the supplied PDF.</span>
            </Reveal>
          </div>
        </section>

        <section className="section-wrap content-section contact-section" id="contact">
          <Reveal className="contact-copy"><p className="eyebrow"><span className="section-number">08</span> CONTACT</p><h2>Let&apos;s build something <em>meaningful.</em></h2><p>Share a note about an opportunity, a project, or a technical conversation. Your email app will open with the message ready for you to review.</p>
            <div className="contact-socials"><a href={github} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href={`mailto:${email}`}>{email} <ArrowIcon diagonal /></a></div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}><form className="contact-form glass-card" onSubmit={sendMessage}>
            <label htmlFor="contact-name">Your name<input id="contact-name" name="name" autoComplete="name" required maxLength={120} /></label>
            <label htmlFor="contact-email">Your email<input id="contact-email" name="senderEmail" type="email" autoComplete="email" required maxLength={254} /></label>
            <label htmlFor="contact-message">Message<textarea id="contact-message" name="message" rows={5} required maxLength={4000} /></label>
            <button className="button button-primary" type="submit">Send message <ArrowIcon /></button>
            <p className="form-note" aria-live="polite">{formNotice || 'This opens your default email app. Your message is not sent by this website.'}</p>
          </form></Reveal>
        </section>
      </main>

      <footer className="site-footer"><div className="section-wrap footer-inner"><a className="wordmark footer-wordmark" href="#home"><img className="brand-monogram" src="/images/logos/aishwaraya-logo.png" alt="" /><span>Aishwaraya Anandan</span></a><p>Software Engineer · VIT Vellore</p><a href="#home" className="back-top">Back to top ↑</a><span className="footer-year">© 2026</span></div></footer>

      <AnimatePresence>{activeProject && <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />}</AnimatePresence>
      <CertificateViewer certificate={activeCertificate} unavailable={certificateUnavailable} onClose={closeCertificate} reduceMotion={reduceMotion} />
    </>
  )
}

export default App
