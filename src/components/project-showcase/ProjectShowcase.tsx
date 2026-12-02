import {
  addTransitionType,
  createContext,
  startTransition,
  use,
  useEffect,
  useState,
  ViewTransition,
  type ReactNode,
} from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type Project = {
  title: string;
  description: string;
  logo: string;
  /** Public URL visitors can open. Leave out for private or internal apps. */
  liveUrl?: string;
  slides: string[];
  tags: string[];
  /** "contain" for logo-style covers that must not be cropped. */
  coverFit?: "cover" | "contain";
};

// Generic context contract (state / actions / meta). The parts below only
// depend on this interface, never on how the provider stores its state.
interface ShowcaseState {
  project: Project;
  projectIdx: number;
  slide: string;
  slideIdx: number;
  isPlaying: boolean;
}

interface ShowcaseActions {
  goToProject: (idx: number) => void;
  nextProject: () => void;
  prevProject: () => void;
  goToSlide: (idx: number) => void;
  togglePlaying: () => void;
}

interface ShowcaseMeta {
  projects: Project[];
}

interface ShowcaseContextValue {
  state: ShowcaseState;
  actions: ShowcaseActions;
  meta: ShowcaseMeta;
}

const ShowcaseContext = createContext<ShowcaseContextValue | null>(null);

function useShowcase() {
  const ctx = use(ShowcaseContext);
  if (!ctx) {
    throw new Error(
      "ProjectShowcase parts must be used inside <ProjectShowcase.Provider>",
    );
  }
  return ctx;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------------------------------------------------------------------------
// Provider: the only place that knows how showcase state is held.
// ---------------------------------------------------------------------------

export function Provider({
  projects,
  initialIndex = 0,
  intervalMs = 4000,
  children,
}: {
  projects: Project[];
  initialIndex?: number;
  intervalMs?: number;
  children: ReactNode;
}) {
  const [projectIdx, setProjectIdx] = useState(initialIndex);
  // Only the visible project's slide is tracked; switching projects restarts at 0.
  const [rawSlideIdx, setSlideIdx] = useState(0);
  // Autoplay is off for people who ask the OS for reduced motion.
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion());

  const project = projects[projectIdx];
  const slideCount = project.slides.length;
  // A slide update queued for the previous project can land after a project
  // switch; derive a safe index instead of trusting the raw state.
  const slideIdx = rawSlideIdx < slideCount ? rawSlideIdx : 0;

  useEffect(() => {
    if (!isPlaying || slideCount < 2) return;
    const interval = setInterval(() => {
      // Inside a Transition so the slide <ViewTransition> cross-fades.
      startTransition(() => {
        setSlideIdx((prev) => (prev + 1) % slideCount);
      });
    }, intervalMs);
    return () => clearInterval(interval);
  }, [isPlaying, projectIdx, slideCount, intervalMs]);

  // Projects are an ordered sequence, so tag the direction: "next" slides in
  // from the right, "previous" from the left.
  const goToProject = (idx: number, direction?: "nav-forward" | "nav-back") => {
    if (idx === projectIdx) return;
    startTransition(() => {
      addTransitionType(direction ?? (idx > projectIdx ? "nav-forward" : "nav-back"));
      setProjectIdx(idx);
      setSlideIdx(0);
    });
  };

  const goToSlide = (idx: number) => {
    startTransition(() => setSlideIdx(idx));
  };

  const value: ShowcaseContextValue = {
    state: {
      project,
      projectIdx,
      slide: project.slides[slideIdx],
      slideIdx,
      isPlaying,
    },
    actions: {
      goToProject: (idx) => goToProject(idx),
      // Wrap-around keeps the direction the user pressed.
      nextProject: () =>
        goToProject((projectIdx + 1) % projects.length, "nav-forward"),
      prevProject: () =>
        goToProject(
          (projectIdx - 1 + projects.length) % projects.length,
          "nav-back",
        ),
      goToSlide,
      togglePlaying: () => setIsPlaying((prev) => !prev),
    },
    meta: { projects },
  };

  return (
    <ShowcaseContext value={value}>
      {/* Persistent live region: announces project changes, not autoplay slides. */}
      <p className="sr-only" aria-live="polite">
        {`Showing ${project.title}, project ${projectIdx + 1} of ${projects.length}`}
      </p>
      {children}
    </ShowcaseContext>
  );
}

/** Directional slide between projects; silent on every other transition. */
function ProjectTransition({ projectKey, children }: { projectKey: number; children: ReactNode }) {
  return (
    <ViewTransition
      key={projectKey}
      enter={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      exit={{ "nav-forward": "nav-forward", "nav-back": "nav-back", default: "none" }}
      default="none"
    >
      {children}
    </ViewTransition>
  );
}

/** Cross-fade between slides of the same project. */
function SlideTransition({ slideKey, children }: { slideKey: string; children: ReactNode }) {
  return (
    <ViewTransition key={slideKey} enter="fade-in" exit="fade-out" default="none">
      {children}
    </ViewTransition>
  );
}

// ---------------------------------------------------------------------------
// Parts
// ---------------------------------------------------------------------------

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" onClick={onClick} aria-label={label}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function PrevButton() {
  const { actions } = useShowcase();
  return (
    <IconButton label="Previous project" onClick={actions.prevProject}>
      <ChevronLeft aria-hidden="true" />
    </IconButton>
  );
}

export function NextButton() {
  const { actions } = useShowcase();
  return (
    <IconButton label="Next project" onClick={actions.nextProject}>
      <ChevronRight aria-hidden="true" />
    </IconButton>
  );
}

/** Screenshot frame. Overlay controls go in as children. */
export function Stage({ children }: { children?: ReactNode }) {
  const { state } = useShowcase();
  return (
    <ProjectTransition projectKey={state.projectIdx}>
      <div
        role="group"
        aria-roledescription="slide"
        aria-label={`${state.project.title}, image ${state.slideIdx + 1} of ${state.project.slides.length}`}
        className="relative aspect-video w-full overflow-hidden bg-background ring-1 ring-border"
      >
        <SlideTransition slideKey={String(state.slideIdx)}>
          <img
            src={state.slide}
            alt={`${state.project.title} screenshot ${state.slideIdx + 1}`}
            className={`absolute inset-0 h-full w-full ${
              state.project.coverFit === "contain"
                ? "object-contain bg-white p-10"
                : "object-contain"
            }`}
          />
        </SlideTransition>
        {children}
      </div>
    </ProjectTransition>
  );
}

/** Pause/play control for the autoplaying slideshow. */
export function PlayPauseButton() {
  const { state, actions } = useShowcase();
  if (state.project.slides.length < 2) return null;
  const Icon = state.isPlaying ? Pause : Play;
  return (
    <Button
      variant="secondary"
      size="icon-sm"
      onClick={actions.togglePlaying}
      aria-label={state.isPlaying ? "Pause slideshow" : "Play slideshow"}
      className="absolute top-3 left-3 bg-black/60 text-white backdrop-blur hover:bg-black/80"
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}

export function SlideDots() {
  const { state, actions } = useShowcase();
  if (state.project.slides.length < 2) return null;
  return (
    <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 bg-black/50 px-1 backdrop-blur">
      {state.project.slides.map((_, idx) => {
        const active = state.slideIdx === idx;
        return (
          // Padding gives a ~22px hit target around the 6px dot.
          <button
            key={idx}
            type="button"
            aria-label={`Show image ${idx + 1}`}
            aria-current={active ? "true" : undefined}
            className={`group p-2 rounded-full ${focusRing}`}
            onClick={() => actions.goToSlide(idx)}
          >
            <span
              className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                active ? "w-4 bg-white" : "w-1.5 bg-white/40 group-hover:bg-white/70"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

export function ProjectDots() {
  const { state, actions, meta } = useShowcase();
  return (
    <div className="flex items-center">
      {meta.projects.map((p, idx) => {
        const active = state.projectIdx === idx;
        return (
          <button
            key={p.title}
            type="button"
            aria-label={`Show ${p.title}`}
            aria-current={active ? "true" : undefined}
            className={`group p-2 rounded-full ${focusRing}`}
            onClick={() => actions.goToProject(idx)}
          >
            <span
              className={`block h-1.5 transition-[width,background-color] duration-300 ${
                active
                  ? "w-6 bg-primary"
                  : "w-1.5 bg-muted-foreground/40 group-hover:bg-muted-foreground"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

/**
 * Wrapper for the current project's info. Compose it from the parts below
 * (Counter, Logo, Title, Description, Tags) so callers can put the title in
 * whatever element they need, e.g. a dialog's accessible title.
 */
export function Details({ children }: { children: ReactNode }) {
  const { state } = useShowcase();
  return (
    <ProjectTransition projectKey={state.projectIdx}>
      <div className="flex min-w-0 flex-1 flex-col gap-2">{children}</div>
    </ProjectTransition>
  );
}

export function Counter() {
  const { state, meta } = useShowcase();
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
      {pad(state.projectIdx + 1)} / {pad(meta.projects.length)}
    </p>
  );
}

export function Logo() {
  const { state } = useShowcase();
  return (
    <img
      src={state.project.logo}
      alt=""
      width={24}
      height={24}
      className="size-6 shrink-0 bg-white object-contain"
    />
  );
}

/** The project title as plain text; the caller chooses the heading element. */
export function Title() {
  const { state } = useShowcase();
  return <span translate="no">{state.project.title}</span>;
}

/** The project description as plain text; the caller chooses the element. */
export function Description() {
  const { state } = useShowcase();
  return <>{state.project.description}</>;
}

/** "Visit site" link; renders nothing when the project has no public URL. */
export function LiveLink() {
  const { state } = useShowcase();
  if (!state.project.liveUrl) return null;
  return (
    <Button variant="outline" size="sm" asChild>
      <a href={state.project.liveUrl} target="_blank" rel="noreferrer">
        Visit site
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}

export function Tags() {
  const { state } = useShowcase();
  if (state.project.tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {state.project.tags.map((tag) => (
        <li key={tag} translate="no">
          <Badge variant="outline">{tag}</Badge>
        </li>
      ))}
    </ul>
  );
}
