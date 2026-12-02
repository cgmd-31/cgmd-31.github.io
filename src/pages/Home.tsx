import { useRef, useState, type ReactNode, type RefObject } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  ImageIcon,
  Mail,
} from "lucide-react";
import { useSearchParams } from "react-router-dom";

import heroImg from "../assets/me.jpg";
import veraImg from "../assets/veralogo.png";
import gizmoImg from "../assets/gizmo-logo.png";
import rapsarapImg1 from "../assets/GraphicDesign/rapsarap.jpg";
import gizmoSlideShowOne from "../assets/Gizmo/Gizmo img showcase 1.png";
import gizmoSlideShowTwo from "../assets/Gizmo/Gizmo img showcase 2.png";
import gizmoSlideShowThree from "../assets/Gizmo/Gizmo img showcase 3.png";
import gizmoConsoSlideShowOne from "../assets/GizmoConso/gizmoConsoShowCase1.png";
import gizmoConsoSlideShowTwo from "../assets/GizmoConso/gizmoConsoShowCase2.png";
import gizmoConsoSlideShowThree from "../assets/GizmoConso/gizmoConsoShowCase3.png";
import gizmoConsoSlideShowFour from "../assets/GizmoConso/gizmoConsoShowCase4.png";
import gizmoConsoSlideShowFive from "../assets/GizmoConso/gizmoConsoShowCase5.png";
import gizmoConsoSlideShowSix from "../assets/GizmoConso/gizmoConsoShowCase6.png";
import gizmoConsoSlideShowSeven from "../assets/GizmoConso/gizmoConsoShowCase7.png";
import gizmoV2SlideShowOne from "../assets/GizmoV2/s01-portal.png";
import gizmoV2SlideShowTwo from "../assets/GizmoV2/s02-module-home.png";
import gizmoV2SlideShowThree from "../assets/GizmoV2/s03-overview.png";
import gizmoV2SlideShowFour from "../assets/GizmoV2/s04-create-form.png";
import gizmoV2SlideShowFive from "../assets/GizmoV2/s07-for-computation.png";
import gizmoV2SlideShowSix from "../assets/GizmoV2/s11-approver.png";
import gizmoV2SlideShowSeven from "../assets/GizmoV2/s12-tax.png";
import gizmoV2SlideShowEight from "../assets/GizmoV2/s13-history.png";
import * as ProjectShowcase from "@/components/project-showcase/ProjectShowcase";
import type { Project } from "@/components/project-showcase/ProjectShowcase";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Item,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type WorkTab = "projects" | "design";

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

/**
 * Your details. Fill these in: anything left empty is hidden on the page,
 * so nothing broken or placeholder-looking ever shows.
 */
const profile = {
  /** Shown in the header, hero and browser tab. e.g. "Juan Dela Cruz" */
  name: "CHRISTIAN GABRIEL DAROY",
  /** Shown as the "Email me" button in Contact. */
  email: "gabby.daroy@gmail.com",
  /** Full URLs, e.g. "https://www.linkedin.com/in/your-name". */
  links: [
    // { label: "LinkedIn", href: "" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/christiangabriel.daroy.7",
      icon: "https://img.icons8.com/fluency/24/facebook-new.png",
    },
    {
      label: "GitHub",
      href: "https://github.com/cgmd-31",
      icon: "https://img.icons8.com/fluency/24/github.png",
    },
  ],
  /** File name of your CV inside /public, e.g. "cv.pdf". */
  cv: "",
};

const contactLinks = profile.links.filter((link) => link.href);
const hasContact = Boolean(profile.email) || contactLinks.length > 0;
// BASE_URL keeps the path right if the site is served from a sub-folder
// (e.g. GitHub Pages at /C-Vitae/).
const cvHref = profile.cv ? `${import.meta.env.BASE_URL}${profile.cv}` : "";

const heroData = {
  image: heroImg,
  role: "Frontend Developer & Graphic Designer",
  description:
    "Frontend developer and digital product designer passionate about creating beautiful, functional interfaces.",
};

const skillGroups = [
  {
    title: "Front End",
    description: "Building fast, maintainable interfaces.",
    skills: [
      {
        label: "React",
        icon: "https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png",
      },
      {
        label: "Sass CSS",
        icon: "https://img.icons8.com/external-tal-revivo-color-tal-revivo/24/external-sass-a-style-sheet-professional-grade-css-extension-language-logo-color-tal-revivo.png",
      },
      {
        label: "Tailwind CSS",
        icon: "https://img.icons8.com/color/24/tailwindcss.png",
      },
      {
        label: "RTK Query",
        icon: "https://img.icons8.com/color/24/redux.png",
      },
    ],
  },
  {
    title: "Design",
    description: "Visual identity, layouts and motion.",
    skills: [
      {
        label: "Photoshop",
        icon: "https://img.icons8.com/color/24/adobe-photoshop--v1.png",
      },
      {
        label: "Adobe After Effects",
        icon: "https://img.icons8.com/color/24/adobe-after-effects--v1.png",
      },
    ],
  },
];
/** A graphic design piece (poster, brand, social post...). */
type PostCard = {
  title: string;
  description: string;
  /** The artwork itself. Shown as the card image when present. */
  image?: string;
  /** Fallback when there's no artwork yet (e.g. a brand logo). */
  logo?: string;
  tags?: string[];
};

const postCard: PostCard[] = [
  {
    title: "GIZMO",
    description:
      "A comprehensive design system and component library for modern web applications. Built with React and Tailwind CSS.",
    // logo: gizmoImg,
  },
  {
    title: "RAPSARAP",
    description: "Step by Step how to cook the Rapsarap Pork Siomai properly",
    image: rapsarapImg1,
  },
];

const projects: Project[] = [
  {
    title: "GIZMO",
    description:
      "Gizmo replaces paper and spreadsheet steps with one system. Each department has its own portal, and a document moves from one portal to the next as it's approved.",
    logo: gizmoImg,
    // No liveUrl: the app sits behind a login, so visitors couldn't see it.
    slides: [gizmoSlideShowOne, gizmoSlideShowTwo, gizmoSlideShowThree],
    tags: ["Vite React Js", "Sass", "Design System"],
  },
  {
    title: "VERA",
    description:
      "A data dashboard built with Vue and TypeScript that turns performance numbers into clear charts and summaries, so trends and growth are easy to read at a glance.",
    logo: veraImg,
    slides: [veraImg],
    tags: ["Vue", "TypeScript", "Dashboard"],
    coverFit: "contain",
  },
  {
    title: "GIZMO CONSOLIDATOR",
    description:
      "A sales platform that consolidates branch data in one place, with modules for imports, registries, sales and reporting. It includes Nimbus AI, a built-in assistant that generates Excel and PDF reports from plain-language requests, plus a health checker that monitors its AI providers.",
    logo: gizmoImg,
    slides: [
      gizmoConsoSlideShowOne,
      gizmoConsoSlideShowTwo,
      gizmoConsoSlideShowThree,
      gizmoConsoSlideShowFour,
      gizmoConsoSlideShowFive,
      gizmoConsoSlideShowSix,
      gizmoConsoSlideShowSeven,
    ],
    tags: ["Vite React Js", "RTK Query", "Sass", "MUI Components"],
  },

  {
    title: "GIZMO V2",
    description:
      "The redesigned Gizmo, rebuilt around a new portal hub. Its Accounting portal runs voucher payables from creation through computation, approval and tax, with a full history of every step. It also adds a built-in AI assistant that generates reports on request and surfaces quick insights, such as total sales, without digging through the data.",
    logo: gizmoImg,
    slides: [
      gizmoV2SlideShowOne,
      gizmoV2SlideShowTwo,
      gizmoV2SlideShowThree,
      gizmoV2SlideShowFour,
      gizmoV2SlideShowFive,
      gizmoV2SlideShowSix,
      gizmoV2SlideShowSeven,
      gizmoV2SlideShowEight,
    ],
    tags: ["Vite React Js", "Sass", "Design System", "AI Assistant"],
  },
];

// ---------------------------------------------------------------------------
// Layout pieces
// ---------------------------------------------------------------------------

const SiteHeader = () => (
  <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
    <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
      <a
        href="#top"
        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
      >
        <span aria-hidden="true" className="size-2.5 bg-primary" />
        <span translate="no">{profile.name || "Portfolio"}</span>
      </a>
      <nav aria-label="Main" className="flex items-center gap-1">
        <Button variant="ghost" size="sm" asChild>
          <a href="#work">Work</a>
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="hidden sm:inline-flex"
          asChild
        >
          <a href="#skills">Skills</a>
        </Button>
        {hasContact ? (
          <Button variant="ghost" size="sm" asChild>
            <a href="#contact">Contact</a>
          </Button>
        ) : null}
        {/* Hidden until profile.cv is set, so the button never leads nowhere. */}
        {cvHref ? (
          <Button variant="outline" size="sm" className="ml-1 sm:ml-2" asChild>
            <a href={cvHref} download aria-label="Download CV">
              <Download aria-hidden="true" />
              <span className="hidden sm:inline">Download CV</span>
            </a>
          </Button>
        ) : null}
      </nav>
    </div>
  </header>
);

const SectionHeading = ({
  id,
  index,
  title,
  description,
}: {
  id: string;
  index: string;
  title: string;
  description?: ReactNode;
}) => (
  <div className="mb-8 flex flex-col gap-3 sm:mb-10">
    <p className="text-[11px] uppercase tracking-[0.25em] text-primary tabular-nums">
      {index}
    </p>
    <h2
      id={id}
      className="scroll-mt-24 text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
    >
      {title}
    </h2>
    {description ? (
      <p className="max-w-xl text-sm text-muted-foreground text-pretty">
        {description}
      </p>
    ) : null}
  </div>
);

// Counted from the data, so the numbers can't drift from what's shown.
const heroStats = () => [
  { value: "3", label: "Years Exp." },
  { value: String(projects.length), label: "Projects" },
  {
    value: String(skillGroups.reduce((n, g) => n + g.skills.length, 0)),
    label: "Tools",
  },
];

const Hero = () => (
  <section
    id="top"
    aria-labelledby="hero-heading"
    className="grid items-center gap-12 py-16 sm:py-24 md:grid-cols-[1.4fr_1fr]"
  >
    <div className="flex min-w-0 flex-col items-start">
      <Badge variant="outline" className="gap-2">
        <span aria-hidden="true" className="size-1.5 bg-primary" />
        {heroData.role}
      </Badge>
      {profile.name ? (
        <p className="mt-6 text-sm text-muted-foreground">
          Hi, I'm{" "}
          <span translate="no" className="text-foreground">
            {profile.name}
          </span>
        </p>
      ) : null}
      <h1
        id="hero-heading"
        className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl"
      >
        Building <span className="text-primary">beautiful</span> interfaces.
      </h1>
      <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground text-pretty sm:text-base">
        {heroData.description}
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Button size="lg" asChild>
          <a href="#work">
            View Work
            <ArrowDown aria-hidden="true" />
          </a>
        </Button>
        <Button size="lg" variant="outline" asChild>
          {hasContact ? (
            <a href="#contact">Get in touch</a>
          ) : (
            <a href="#skills">Skills & Tools</a>
          )}
        </Button>
      </div>

      <Card size="sm" className="mt-12 w-full max-w-md py-0">
        <dl className="grid grid-cols-3 divide-x tabular-nums">
          {heroStats().map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 px-4 py-3">
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </dt>
              <dd className="text-xl font-semibold">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>

    <div className="relative mx-auto w-full max-w-xs md:max-w-sm">
      {/* Offset frame behind the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 border border-primary/50"
      />
      <AspectRatio
        ratio={4 / 5}
        className="relative overflow-hidden bg-muted ring-1 ring-border"
      >
        <img
          src={heroData.image}
          alt="Portrait photo"
          width={640}
          height={800}
          fetchPriority="high"
          className="size-full object-cover"
        />
      </AspectRatio>
    </div>
  </section>
);

const ProjectCard = ({
  project,
  featured,
  wide,
  onOpen,
}: {
  project: Project;
  featured?: boolean;
  wide?: boolean;
  onOpen: (opener: HTMLElement) => void;
}) => {
  const contain = project.coverFit === "contain";
  const image = (
    <img
      src={project.slides[0]}
      alt=""
      loading={featured ? undefined : "lazy"}
      className={`size-full transition-transform duration-500 motion-safe:group-hover/card:scale-[1.03] ${
        contain ? "bg-white object-contain p-8" : "object-cover object-top"
      }`}
    />
  );

  return (
    <Card
      className={`group/card relative pt-0 transition-shadow has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring hover:ring-primary/40 ${
        featured ? "md:col-span-2 md:row-span-2" : wide ? "md:col-span-2" : ""
      }`}
    >
      <div
        className={`overflow-hidden border-b ${featured ? "md:min-h-0 md:flex-1" : ""}`}
      >
        {featured ? (
          <div className="aspect-[16/10] md:aspect-auto md:h-full">{image}</div>
        ) : (
          <AspectRatio ratio={16 / 10}>{image}</AspectRatio>
        )}
      </div>

      <CardHeader>
        <CardTitle className="min-w-0 text-sm">
          <h3 className="flex min-w-0 items-center gap-2">
            <img
              src={project.logo}
              alt=""
              width={20}
              height={20}
              className="size-5 shrink-0 bg-white object-contain"
            />
            <span translate="no" className="truncate">
              {project.title}
            </span>
          </h3>
        </CardTitle>
        <CardAction>
          <Badge variant="secondary" className="tabular-nums">
            {project.slides.length}{" "}
            {project.slides.length === 1 ? "image" : "images"}
          </Badge>
        </CardAction>
        <CardDescription className={featured ? "" : "line-clamp-2"}>
          {project.description}
        </CardDescription>
      </CardHeader>

      <CardContent>
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.map((tag) => (
            <li key={tag} translate="no">
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="mt-auto border-t py-3">
        {/* The ::after overlay makes the whole card clickable. */}
        <Button
          variant="link"
          className="px-0 after:absolute after:inset-0 focus-visible:ring-0"
          onClick={(e) => onOpen(e.currentTarget)}
        >
          View Project
          <ArrowUpRight aria-hidden="true" />
        </Button>
      </CardFooter>
    </Card>
  );
};

const DesignCard = ({ post }: { post: PostCard }) => (
  <Card className="pt-0">
    <AspectRatio ratio={4 / 3} className="overflow-hidden border-b bg-muted">
      {post.image ? (
        // object-contain shows the whole artwork, whatever its shape, instead
        // of cropping it to the frame.
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="size-full object-contain"
        />
      ) : post.logo ? (
        <img
          src={post.logo}
          alt=""
          loading="lazy"
          className="size-full bg-white object-contain p-10"
        />
      ) : (
        // No artwork yet: show a quiet placeholder instead of a broken image.
        <div className="flex size-full flex-col items-center justify-center gap-2 text-muted-foreground">
          <ImageIcon className="size-6" aria-hidden="true" />
          <span className="text-[11px] uppercase tracking-wider">
            Artwork coming soon
          </span>
        </div>
      )}
    </AspectRatio>
    <CardHeader>
      <CardTitle className="text-sm">
        <h3 translate="no" className="truncate">
          {post.title}
        </h3>
      </CardTitle>
      <CardDescription className="line-clamp-3">
        {post.description}
      </CardDescription>
    </CardHeader>
    {post.tags && post.tags.length > 0 ? (
      <CardContent>
        <ul className="flex flex-wrap gap-1.5" aria-label="Tools">
          {post.tags.map((tag) => (
            <li key={tag} translate="no">
              <Badge variant="outline">{tag}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
    ) : null}
  </Card>
);

const ProjectDialog = ({
  open,
  index,
  onOpenChange,
  returnFocusTo,
}: {
  open: boolean;
  index: number;
  onOpenChange: (open: boolean) => void;
  returnFocusTo: RefObject<HTMLElement | null>;
}) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent
      className="max-h-[calc(100dvh-2rem)] gap-0 overflow-y-auto overscroll-contain p-0 sm:max-w-5xl"
      // Focus the panel itself on open, so the first icon button's tooltip
      // doesn't pop up and swallow the first Escape press.
      onOpenAutoFocus={(e) => {
        e.preventDefault();
        (e.currentTarget as HTMLElement | null)?.focus();
      }}
      // No DialogTrigger here, so send focus back to the card that opened it.
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        returnFocusTo.current?.focus();
      }}
    >
      <ProjectShowcase.Provider
        key={index}
        projects={projects}
        initialIndex={index}
      >
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Project screenshots"
          className="bg-background p-3 pt-12 sm:p-4 sm:pt-12"
        >
          <ProjectShowcase.Stage>
            <ProjectShowcase.PlayPauseButton />
            <ProjectShowcase.SlideDots />
          </ProjectShowcase.Stage>
        </div>

        <div className="flex flex-col gap-6 border-t p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
          <ProjectShowcase.Details>
            <ProjectShowcase.Counter />
            <DialogTitle className="flex items-center gap-2 text-lg font-semibold tracking-tight">
              <ProjectShowcase.Logo />
              <ProjectShowcase.Title />
            </DialogTitle>
            <DialogDescription className="max-w-2xl text-sm leading-relaxed text-pretty">
              <ProjectShowcase.Description />
            </DialogDescription>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <ProjectShowcase.Tags />
              <ProjectShowcase.LiveLink />
            </div>
          </ProjectShowcase.Details>

          <div className="flex shrink-0 items-center gap-1">
            <ProjectShowcase.PrevButton />
            <ProjectShowcase.ProjectDots />
            <ProjectShowcase.NextButton />
          </div>
        </div>
      </ProjectShowcase.Provider>
    </DialogContent>
  </Dialog>
);

const FeaturedProjects = () => {
  const [open, setOpen] = useState(false);
  // Kept after closing so the dialog keeps its content during the exit animation.
  const [index, setIndex] = useState(0);
  const openerRef = useRef<HTMLElement | null>(null);

  const openProject = (idx: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setIndex(idx);
    setOpen(true);
  };

  // The active tab lives in the URL (?work=design) so it can be linked to.
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: WorkTab =
    searchParams.get("work") === "design" ? "design" : "projects";
  const setTab = (value: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value === "design") next.set("work", "design");
        else next.delete("work");
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  // In the 4-column grid the featured card fills a 2x2 block; if an odd number
  // of cards remain, stretch the last one so the grid has no hole.
  const lastSpansTwo = (projects.length - 1) % 2 === 1;

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-16 py-16 sm:py-24"
    >
      <SectionHeading
        id="work-heading"
        index="01 — Selected Work"
        title="Featured Projects & Graphic Design"
        description="Things I've designed and built. Open a project to browse its screens, or switch to Graphic Design for posters and brand work."
      />

      <Tabs value={tab} onValueChange={setTab} className="gap-6">
        <TabsList aria-label="Work type" className="h-9">
          <TabsTrigger value="projects" className="px-3">
            Projects
            <Badge variant="secondary" className="tabular-nums">
              {projects.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="design" className="px-3">
            Graphic Design
            <Badge variant="secondary" className="tabular-nums">
              {postCard.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="projects">
          <div className="grid gap-4 md:grid-cols-4 md:grid-rows-[auto_auto]">
            {projects.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                featured={idx === 0}
                wide={lastSpansTwo && idx === projects.length - 1}
                onOpen={(opener) => openProject(idx, opener)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="design">
          {postCard.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {postCard.map((post) => (
                <DesignCard key={post.title} post={post} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              Design work is on its way.
            </p>
          )}
        </TabsContent>
      </Tabs>

      <ProjectDialog
        open={open}
        index={index}
        onOpenChange={setOpen}
        returnFocusTo={openerRef}
      />
    </section>
  );
};

const Skills = () => (
  <section
    id="skills"
    aria-labelledby="skills-heading"
    className="scroll-mt-16 py-16 sm:py-24"
  >
    <SectionHeading
      id="skills-heading"
      index="02 — Toolkit"
      title="Skills & Expertise"
      description="The tools I reach for when building and designing."
    />
    <div className="grid gap-4 md:grid-cols-2">
      {skillGroups.map((group) => (
        <Card key={group.title}>
          <CardHeader>
            <CardTitle className="text-sm">
              <h3>{group.title}</h3>
            </CardTitle>
            <CardDescription>{group.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <ItemGroup className="gap-2">
              {group.skills.map((skill) => (
                <Item key={skill.label} variant="outline" size="sm">
                  <ItemMedia>
                    <img
                      src={skill.icon}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                      className="size-6"
                    />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle translate="no">{skill.label}</ItemTitle>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>
      ))}
    </div>
  </section>
);

const Contact = () => (
  <section
    id="contact"
    aria-labelledby="contact-heading"
    className="py-16 sm:py-24"
  >
    <SectionHeading
      id="contact-heading"
      index="03 — Contact"
      title="Let's work together"
      description="Have a project, a role or just a question? My inbox is open."
    />
    <div className="flex flex-wrap gap-2">
      {profile.email ? (
        <Button size="lg" asChild>
          <a href={`mailto:${profile.email}`}>
            <Mail aria-hidden="true" />
            Email me
          </a>
        </Button>
      ) : null}
      {contactLinks.map((link) => (
        <Button key={link.label} size="lg" variant="outline" asChild>
          <a href={link.href} target="_blank" rel="noreferrer">
            {link.icon && (
              <img
                src={link.icon}
                alt={link.label}
                width={18}
                height={18}
                loading="lazy"
                className="mr-1 object-contain"
              />
            )}
            {link.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
      ))}
    </div>
    {profile.email ? (
      <p className="mt-4 text-xs text-muted-foreground" translate="no">
        {profile.email}
      </p>
    ) : null}
  </section>
);

const SiteFooter = () => (
  <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
    <Separator />
    <div className="flex flex-col gap-2 pt-6 text-[11px] text-muted-foreground sm:flex-row sm:justify-between">
      <p>
        © {new Date().getFullYear()} ·{" "}
        <span translate="no">{profile.name || "Portfolio"}</span>
      </p>
      <p>Built with React, Tailwind CSS & shadcn/ui</p>
    </div>
  </footer>
);

const Home = () => (
  <>
    {/* React 19 moves this into <head>. */}
    <title>
      {profile.name
        ? `${profile.name} · ${heroData.role}`
        : `Portfolio · ${heroData.role}`}
    </title>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
    >
      Skip to content
    </a>
    <SiteHeader />
    <main id="main" className="mx-auto max-w-6xl px-4 sm:px-6">
      <Hero />
      <Separator />
      <FeaturedProjects />
      <Separator />
      <Skills />
      {hasContact ? (
        <>
          <Separator />
          <Contact />
        </>
      ) : null}
    </main>
    <SiteFooter />
  </>
);

export default Home;
