import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Ambulance,
  Building2,
  Car,
  BrainCircuit,
  ChevronRight,
  DoorOpen,
  ExternalLink,
  Glasses,
  Film,
  Hand,
  MessageSquareText,
  PhoneCall,
  Plane,
  ScanFace,
  Sparkles,
  X,
} from "lucide-react";
import { featuredProjects, clientProjects, labs, prototype } from "../data/projects.js";
import Section from "./Section.jsx";
import ProjectScene from "./ProjectScene.jsx";
import { animatedSceneTypes } from "../lib/project-scenes.js";

const visualIcon = {
  merlin: Ambulance,
  business: Building2,
  driving: Car,
  cinema: Film,
  flight: Plane,
  ar: Glasses,
  nlp: MessageSquareText,
  vision: ScanFace,
  sign: Hand,
  dansvilla: Sparkles,
  smartdoor: DoorOpen,
  frontmate: PhoneCall,
  default: BrainCircuit,
};

function publicAsset(path) {
  if (!path?.startsWith("/")) return path;
  return `${import.meta.env.BASE_URL}${path.slice(1)}`;
}

function normalizeProject(project, tier, index) {
  const lower = project.title.toLowerCase();
  let visualType = project.visualType || "default";

  if (lower.includes("smart door") || lower.includes("visitor monitoring")) visualType = "smartdoor";
  if (lower.includes("sign language")) visualType = "sign";
  if (lower.includes("hate speech") || lower.includes("sentiment")) visualType = "nlp";
  if (lower.includes("chest")) visualType = "vision";
  if (lower.includes("food") || lower.includes("wine")) visualType = "default";

  return {
    ...project,
    tier,
    visualType,
    portalId: `${tier}-${index}-${project.title}`,
  };
}

function ProjectWorld({ type = "default", compact = false }) {
  const Icon = visualIcon[type] || visualIcon.default;

  return (
    <div className={`portal-world portal-world-${type} ${compact ? "portal-world-compact" : ""}`}>
      <div className="world-grid" />
      <div className="world-orbit world-orbit-one" />
      <div className="world-orbit world-orbit-two" />
      <div className="world-depth world-depth-one" />
      <div className="world-depth world-depth-two" />
      <Icon className="world-icon" size={compact ? 38 : 74} />
      {type === "merlin" && (
        <>
          <div className="world-map-node node-patient">911</div>
          <div className="world-map-node node-hospital">H</div>
          <div className="world-map-node node-base">A</div>
          <div className="world-route" />
          <div className="world-ambulance"><Ambulance size={compact ? 24 : 34} /></div>
          <div className="world-pulse pulse-critical" />
        </>
      )}
      {type === "flight" && (
        <>
          <div className="world-radar" />
          <div className="world-runway" />
          <Plane className="world-plane" size={compact ? 30 : 48} />
          <span className="world-mini-stat stat-one">60M+ rows</span>
          <span className="world-mini-stat stat-two">delay model</span>
        </>
      )}
      {type === "ar" && (
        <>
          <div className="world-camera-frame" />
          <div className="world-hud-line world-hud-one" />
          <div className="world-hud-line world-hud-two" />
          <div className="world-hud-dot" />
          <span className="world-hud-label label-voice">voice</span>
          <span className="world-hud-label label-vision">vision</span>
          <span className="world-hud-label label-llm">LLM</span>
        </>
      )}
      {type === "nlp" && (
        <>
          <div className="world-text-stream stream-one">review text &gt; embeddings &gt; classifier</div>
          <div className="world-text-stream stream-two">LSTM baseline vs DistilBERT</div>
          <span className="world-token token-one">positive</span>
          <span className="world-token token-two">neutral</span>
          <span className="world-token token-three">negative</span>
        </>
      )}
      {type === "vision" && (
        <>
          <div className="world-face-box" />
          <div className="world-eye left" />
          <div className="world-eye right" />
          <div className="world-scan-line" />
        </>
      )}
      {type === "sign" && (
        <>
          <div className="world-gesture-panel">
            <span className="gesture-finger finger-one" />
            <span className="gesture-finger finger-two" />
            <span className="gesture-finger finger-three" />
            <span className="gesture-finger finger-four" />
            <span className="gesture-palm" />
          </div>
          <div className="gesture-trail trail-one">frame 01</div>
          <div className="gesture-trail trail-two">CNN</div>
          <div className="gesture-trail trail-three">LSTM</div>
          <div className="gesture-caption">gesture sequence - meaning</div>
        </>
      )}
      {type === "dansvilla" && (
        <>
          <div className="world-spotlight left" />
          <div className="world-spotlight right" />
          <div className="world-stage" />
          <div className="world-lead-flow">form &gt; WhatsApp &gt; lead</div>
        </>
      )}
      {type === "smartdoor" && (
        <>
          <div className="world-sensor sensor-left" />
          <div className="world-sensor sensor-right" />
          <div className="world-sensor-beam" />
          <div className="world-door"><span /></div>
          <div className="world-counter">visitors: +1</div>
        </>
      )}
      {type === "frontmate" && (
        <>
          <div className="world-call-wave wave-one" />
          <div className="world-call-wave wave-two" />
          <div className="world-order-ticket">pickup order<br />confirm &gt; handoff</div>
          <div className="world-phone-pill">AI call active</div>
        </>
      )}
    </div>
  );
}

function PortalCard({ project, active, launching, onOpen, index }) {
  const Icon = visualIcon[project.visualType] || visualIcon.default;

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      className={`portal-card ${active || launching ? "portal-card-active" : ""}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.035, duration: 0.35 }}
    >
      <div className="portal-card-glow" />
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="rounded-full bg-white/80 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-slate-600">
          {project.publication || project.tier}
        </span>
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-sm">
          <Icon size={18} />
        </span>
      </div>
      {project.proofImages?.length ? <img src={publicAsset(project.proofImages[0])} alt={project.title + " project evidence"} loading="lazy" className="portal-proof-cover" /> : <ProjectWorld type={project.visualType} compact />}
      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">{project.category}</p>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
      {project.subtitle && <p className="mt-1 text-sm font-medium text-slate-500">{project.subtitle}</p>}
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{project.why || project.description}</p>
      <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
        Explore project <ChevronRight size={14} />
      </div>
    </motion.button>
  );
}

function TagGroup({ title, items, tone = "default" }) {
  const cls =
    tone === "evidence"
      ? "bg-blue-50 text-blue-800"
      : tone === "role"
        ? "bg-slate-100 text-slate-700"
        : "border border-slate-200 bg-white text-slate-700";

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {(items || []).map((item) => (
          <span key={item} className={`rounded-full px-3 py-1 text-xs font-semibold ${cls}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector("button")?.focus();
    const handleKey = event => {
      if (event.key === "Escape") { event.preventDefault(); onClose(); }
      if (event.key !== "Tab") return;
      const items = [...dialogRef.current.querySelectorAll("a[href],button:not([disabled]),[tabindex=\"0\"]")];
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKey); previous?.focus(); };
  }, []);
  const pipeline = [
    ["Problem", project.why || "Real-world workflow or technical challenge"],
    ["Build", project.tech?.slice(0, 5).join(" + ") || "Practical implementation"],
    ["Proof", project.evidence?.slice(0, 4).join(" + ") || "Reports, demos, or screenshots"],
  ];

  return (
    <motion.div
      className="fixed inset-0 z-50 grid bg-slate-950/55 p-3 backdrop-blur-sm sm:p-5 lg:place-items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.article
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-detail-title"
        className="max-h-[94vh] w-full max-w-7xl overflow-y-auto rounded-[2rem] border border-white/60 bg-white shadow-soft"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <div className={`portal-modal-top portal-modal-${project.visualType}`}>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/90 text-slate-700 shadow-sm transition hover:text-blue-700"
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
          <div className="relative z-[1] grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              {animatedSceneTypes.includes(project.visualType) ? <ProjectScene type={project.visualType} /> : <ProjectWorld type={project.visualType} />}
              {project.proofImages?.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {project.proofImages.slice(0, 3).map((src) => (
                    <div key={src} className="aspect-[4/3] overflow-hidden rounded-2xl border border-white/70 bg-white shadow-sm">
                      <img src={publicAsset(src)} alt={`${project.title} proof`} className="h-full w-full object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-[1.5rem] border border-white/70 bg-white/90 p-5 shadow-card backdrop-blur sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">{project.tier} project world</p>
              <h3 id="project-detail-title" className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{project.title}</h3>
              {project.subtitle && <p className="mt-2 font-medium text-slate-500">{project.subtitle}</p>}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-semibold text-white">{project.status}</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-800">{project.category}</span>
              </div>
              {project.why && (
                <p className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm leading-6 text-blue-950">
                  <span className="font-semibold">Problem: </span>{project.why}
                </p>
              )}
              <p className="mt-5 text-sm leading-7 text-slate-700">{project.description}</p>

              <div className="mt-6 grid gap-3">
                {pipeline.map(([label, value]) => (
                  <div key={label} className="pipeline-row">
                    <span>{label}</span>
                    <p>{value}</p>
                  </div>
                ))}
              </div>

              {project.links?.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy">
                      {link.label} <ExternalLink size={15} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <TagGroup title="Tech stack" items={project.tech} />
            <div className="mt-6 grid gap-3">
              {(project.highlights || []).map((item) => (
                <div key={item} className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <TagGroup title="Evidence" items={project.evidence} tone="evidence" />
            <TagGroup title="Role fit" items={project.roles} tone="role" />
            {project.note && <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">{project.note}</p>}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function ProjectExplorer() {
  const [filter, setFilter] = useState(() => new URLSearchParams(window.location.search).get("view") === "client-work" ? "Client Work" : "Featured");
  const [selected, setSelected] = useState(null);
  const [launching, setLaunching] = useState(null);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("view") !== "client-work" || window.location.hash !== "#projects") return;
    const frame = requestAnimationFrame(() => document.getElementById("projects")?.scrollIntoView({ behavior: "instant", block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, []);

  const projects = useMemo(() => {
    return [
      ...featuredProjects.filter(project => project.title !== "The Dansvilla Studio").map((project, index) => normalizeProject(project, "Featured", index)),
      ...clientProjects.map((project, index) => normalizeProject(project, "Client Work", index)),
      ...labs.map((project, index) => normalizeProject(project, "Supporting", index)),
      normalizeProject(prototype, "Prototype", 0),
    ];
  }, []);

  const filters = ["Featured", "Client Work", "Supporting", "Prototype", "All"];
  const visible = filter === "All" ? projects : projects.filter((project) => project.tier === filter);

  function openProject(project) {
    setSelected(project);
  }

  return (
    <Section id="projects" eyebrow="Selected work" title="Real problems. Thoughtful builds.">
      <div className="portal-shell">
        <div className="portal-hero">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200">{filter === "Client Work" ? "Websites & practical business tools" : "Healthcare, accessibility & applied AI"}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">Explore the work behind the ideas.</h2>
          </div>
          <div className="portal-python-panel">
            <span>{filter === "Client Work" ? "From idea to usable website" : "Python core"}</span>
            <code>{filter === "Client Work" ? "listen → structure → build → handoff" : "data → model → decision → proof"}</code>
            <p>{filter === "Client Work" ? "Explore each project for the business problem, my contribution, and a live website or clearly labelled preview." : "Most portfolio systems connect Python, ML logic, dashboards, notebooks, reports, or deployment evidence."}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === item ? "bg-white text-slate-950 shadow-sm" : "bg-white/10 text-blue-100 hover:bg-white/20"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project, index) => (
          <PortalCard
            key={project.portalId}
            project={project}
            index={index}
            active={selected?.portalId === project.portalId}
            launching={launching === project.portalId}
            onOpen={() => openProject(project)}
          />
        ))}
      </div>

      <AnimatePresence>{selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </Section>
  );
}
