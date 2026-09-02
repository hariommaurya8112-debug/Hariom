import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./App.css";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  Github,
  Instagram,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Palette,
  Phone,
  Send,
  Sparkles,
  Target,
  X,
  Zap,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   HARIOM MAURYA — PROFESSIONAL PORTFOLIO
   React + GSAP + Lucide
   Single-file App.jsx
========================================================= */

/* =========================================================
   EDIT PROFILE HERE
========================================================= */

const PROFILE = {
  name: "Hariom Maurya",
  firstName: "Hariom",
  lastName: "Maurya",

  title: "Full-Stack Software Developer",

  subtitle:
    "Graphic Designer • Digital Marketer • AI/ML Enthusiast",

  location: "Lucknow, Uttar Pradesh, India",

  education:
    "Currently pursuing B.Tech in Artificial Intelligence & Machine Learning",

  email: "your.email@example.com",

  linkedin: "https://linkedin.com/",
  github: "https://github.com/",

  resume: `${import.meta.env.BASE_URL}hariom.pdf`,

  photo: `${import.meta.env.BASE_URL}Screenshot_2026_0509_100647~2.jpg`,
};/* =========================================================
   PROJECT DATA
========================================================= */

const PROJECTS = [
  {
    number: "01",
    title: "Canva Clone",
    category: "Full-Stack SaaS",
    description:
      "A modern online design editor inspired by professional creative platforms, featuring canvas editing, templates, elements, image uploads and autosave architecture.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Fabric.js"],
    gradient: "linear-gradient(135deg,#7c3aed,#ec4899,#f97316)",
    demo: "",
    github: "",
  },

  {
    number: "02",
    title: "AI Image Studio",
    category: "AI / Full Stack",
    description:
      "A creative AI platform concept for generating visual content with an optimized workflow for image creation, user accounts, generation history and scalable storage.",
    tech: ["React", "Node.js", "AI", "MongoDB", "AWS"],
    gradient: "linear-gradient(135deg,#06b6d4,#3b82f6,#8b5cf6)",
    demo: "",
    github: "",
  },

  {
    number: "03",
    title: "Professional Portfolio",
    category: "Web Development",
    description:
      "A responsive developer portfolio focused on strong personal branding, animated interactions, project storytelling and conversion-focused contact sections.",
    tech: ["React", "GSAP", "JavaScript", "CSS"],
    gradient: "linear-gradient(135deg,#f97316,#ef4444,#ec4899)",
    demo: "",
    github: "",
  },

  {
    number: "04",
    title: "MERN Authentication",
    category: "Backend / Security",
    description:
      "A full-stack authentication system with registration, login, JWT protection, password hashing, protected routes and role-based architecture.",
    tech: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    gradient: "linear-gradient(135deg,#10b981,#14b8a6,#06b6d4)",
    demo: "",
    github: "",
  },

  {
    number: "05",
    title: "Digital Marketing Dashboard",
    category: "Marketing Technology",
    description:
      "A dashboard concept for monitoring campaigns, content performance, audience metrics and digital growth activities from a centralized interface.",
    tech: ["React", "Charts", "JavaScript", "REST API"],
    gradient: "linear-gradient(135deg,#eab308,#f97316,#ef4444)",
    demo: "",
    github: "",
  },

  {
    number: "06",
    title: "Creative Landing Pages",
    category: "UI / Graphic Design",
    description:
      "Collection of modern landing page concepts combining visual hierarchy, gradients, typography, responsive layouts and conversion-oriented design.",
    tech: ["HTML", "CSS", "JavaScript", "Figma"],
    gradient: "linear-gradient(135deg,#ec4899,#8b5cf6,#6366f1)",
    demo: "",
    github: "",
  },
];

/* =========================================================
   SKILLS
========================================================= */

const SKILLS = [
  { name: "HTML5", level: 95 },
  { name: "CSS3", level: 92 },
  { name: "JavaScript", level: 90 },
  { name: "React.js", level: 88 },
  { name: "Node.js", level: 84 },
  { name: "Express.js", level: 84 },
  { name: "MongoDB", level: 82 },
  { name: "Git & GitHub", level: 86 },
  { name: "GSAP", level: 78 },
  { name: "Fabric.js", level: 76 },
  { name: "Graphic Design", level: 90 },
  { name: "Digital Marketing", level: 84 },
];

/* =========================================================
   SERVICES
========================================================= */

const SERVICES = [
  {
    icon: <Code2 size={27} />,
    title: "Full-Stack Development",
    text:
      "Building modern web applications with React, Node.js, Express, MongoDB and scalable API architecture.",
    tags: ["React", "Node", "MongoDB"],
  },

  {
    icon: <Palette size={27} />,
    title: "Graphic Design",
    text:
      "Creating visual identities, social media creatives, marketing graphics, UI concepts and digital experiences.",
    tags: ["Branding", "UI Design", "Creative"],
  },

  {
    icon: <Target size={27} />,
    title: "Digital Marketing",
    text:
      "Designing content and digital strategies focused on reach, engagement, branding and measurable growth.",
    tags: ["Social", "Content", "Growth"],
  },

  {
    icon: <Sparkles size={27} />,
    title: "Creative Web Experiences",
    text:
      "Combining development, design and animation to create memorable interactive websites.",
    tags: ["GSAP", "Animation", "UX"],
  },
];

/* =========================================================
   EXPERIENCE
========================================================= */

const EXPERIENCE = [
  {
    year: "2026",
    title: "Advanced Full-Stack Development",
    text:
      "Building production-oriented MERN applications, authentication systems, creative editors and SaaS concepts.",
  },

  {
    year: "2025 — Present",
    title: "B.Tech — Artificial Intelligence & Machine Learning",
    text:
      "Currently pursuing B.Tech in AI/ML in Lucknow while developing practical software and creative technology projects.",
  },

  {
    year: "Continuous",
    title: "Design + Marketing",
    text:
      "Developing skills across graphic design, digital branding, content creation and digital marketing.",
  },
];

/* =========================================================
   STATS
========================================================= */

const STATS = [
  { value: "20+", label: "Technologies" },
  { value: "6+", label: "Featured Projects" },
  { value: "3", label: "Creative Domains" },
  { value: "100%", label: "Learning Mindset" },
];

/* =========================================================
   HELPERS
========================================================= */

const isExternalUrl = (url) => {
  if (!url) return false;

  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("mailto:") ||
    url.startsWith("tel:")
  );
};

/* =========================================================
   APP
========================================================= */

export default function App() {
  const appRef = useRef(null);

  const cursorRef = useRef(null);
  const cursorRingRef = useRef(null);

  const cursorX = useRef(0);
  const cursorY = useRef(0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [formStatus, setFormStatus] = useState("");

  /* =======================================================
     REDUCED MOTION
  ======================================================= */

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =======================================================
     GSAP
  ======================================================= */

  useEffect(() => {
    if (!appRef.current) return;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            ".nav",
            ".hero-badge",
            ".hero-title-line",
            ".hero-description",
            ".hero-buttons",
            ".hero-card",
            ".reveal",
            ".fade-up",
            ".project-card",
            ".service-card",
          ],
          {
            clearProps: "all",
          }
        );

        return;
      }

      /* ---------------------------------------------------
         INITIAL HERO
      --------------------------------------------------- */

      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(".nav", {
          y: -40,
          opacity: 0,
          duration: 0.7,
        })

        .from(
          ".hero-badge",
          {
            scale: 0,
            opacity: 0,
            duration: 0.7,
            ease: "back.out(1.8)",
          },
          "-=0.3"
        )

        .from(
          ".hero-title-line",
          {
            y: 80,
            opacity: 0,
            rotateX: 30,
            duration: 0.8,
            stagger: 0.1,
            transformOrigin: "50% 100%",
          },
          "-=0.3"
        )

        .from(
          ".hero-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.65,
          },
          "-=0.35"
        )

        .from(
          ".hero-buttons",
          {
            y: 20,
            opacity: 0,
            duration: 0.55,
          },
          "-=0.3"
        )

        .from(
          ".hero-card",
          {
            scale: 0.82,
            opacity: 0,
            rotateY: 12,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.7"
        );

      /* ---------------------------------------------------
         GENERAL REVEALS (Using fromTo to bypass StrictMode bug)
      --------------------------------------------------- */

      gsap.utils.toArray(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      gsap.utils.toArray(".fade-up").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      /* ---------------------------------------------------
         HEADINGS
      --------------------------------------------------- */

      gsap.utils.toArray(".section-heading").forEach((element) => {
        const children = Array.from(element.children);

        if (!children.length) return;

        gsap.fromTo(
          children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 87%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      /* ---------------------------------------------------
         PROJECT CARDS
      --------------------------------------------------- */

      gsap.fromTo(
        ".project-card",
        { y: 70, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /* ---------------------------------------------------
         SERVICES
      --------------------------------------------------- */

      gsap.fromTo(
        ".service-card",
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        }
      );

      /* ---------------------------------------------------
         SKILL BARS
      --------------------------------------------------- */

      gsap.utils.toArray(".skill-progress").forEach((bar) => {
        const value = Number(bar.dataset.value);

        if (!Number.isFinite(value)) return;

        gsap.fromTo(
          bar,
          {
            width: "0%",
          },
          {
            width: `${Math.min(Math.max(value, 0), 100)}%`,
            duration: 1.4,
            ease: "power3.out",

            scrollTrigger: {
              trigger: bar,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      /* ---------------------------------------------------
         STAT COUNTERS
      --------------------------------------------------- */

      gsap.utils.toArray(".stat-number").forEach((element) => {
        const target = Number(element.dataset.target);

        if (!Number.isFinite(target)) return;

        const counter = {
          value: 0,
        };

        gsap.to(counter, {
          value: target,
          duration: 1.5,
          ease: "power2.out",

          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },

          onUpdate: () => {
            element.textContent = String(Math.floor(counter.value));
          },

          onComplete: () => {
            element.textContent = String(target);
          },
        });
      });

      /* ---------------------------------------------------
         PARALLAX BLOBS
      --------------------------------------------------- */

      gsap.utils.toArray(".parallax-blob").forEach((blob, index) => {
        gsap.to(blob, {
          y: index % 2 === 0 ? -100 : 80,
          x: index % 2 === 0 ? 60 : -50,
          ease: "none",

          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
          },
        });
      });

      /* ---------------------------------------------------
         FLOATING CARDS
      --------------------------------------------------- */

      gsap.utils.toArray(".floating-card").forEach((card, index) => {
        gsap.to(card, {
          y: index % 2 === 0 ? -12 : 12,
          duration: 2.2 + index * 0.3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      /* ---------------------------------------------------
         HERO RING
      --------------------------------------------------- */

      gsap.to(".hero-ring", {
        rotate: 360,
        duration: 24,
        repeat: -1,
        ease: "none",
      });

      /* ---------------------------------------------------
         MARQUEE
      --------------------------------------------------- */

      gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 25,
        repeat: -1,
        ease: "none",
      });

      /* ---------------------------------------------------
         SPARKLES
      --------------------------------------------------- */

      gsap.utils.toArray(".sparkle").forEach((star, index) => {
        gsap.to(star, {
          rotation: index % 2 ? -180 : 180,
          scale: 1.2,
          opacity: 0.55,
          duration: 2 + index * 0.25,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      /* ---------------------------------------------------
         SCROLL TRIGGER REFRESH
      --------------------------------------------------- */

      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }, appRef);

    return () => {
      ctx.revert();
    };
  }, [prefersReducedMotion]);

  /* =======================================================
     CUSTOM CURSOR
  ======================================================= */

  useEffect(() => {
    if (prefersReducedMotion) return;

    const isTouch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouch) return;

    let animationFrame;

    const moveCursor = (event) => {
      cursorX.current = event.clientX;
      cursorY.current = event.clientY;

      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        if (!cursorRef.current || !cursorRingRef.current) return;

        gsap.to(cursorRef.current, {
          x: cursorX.current,
          y: cursorY.current,
          duration: 0.06,
          overwrite: true,
          ease: "power2.out",
        });

        gsap.to(cursorRingRef.current, {
          x: cursorX.current,
          y: cursorY.current,
          duration: 0.18,
          overwrite: true,
          ease: "power3.out",
        });
      });
    };

    window.addEventListener("mousemove", moveCursor, {
      passive: true,
    });

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("mousemove", moveCursor);
    };
  }, [prefersReducedMotion]);

  /* =======================================================
     ESCAPE KEY
  ======================================================= */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape") return;

      setMenuOpen(false);
      setActiveProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  /* =======================================================
     BODY SCROLL LOCK FOR MODAL
  ======================================================= */

  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProject]);

  /* =======================================================
     SMOOTH NAVIGATION
  ======================================================= */

  const scrollTo = (id) => {
    setMenuOpen(false);

    const element = document.getElementById(id);

    if (!element) return;

    const navHeight = 80;

    const top =
      element.getBoundingClientRect().top +
      window.scrollY -
      navHeight;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: "smooth",
    });
  };

  /* =======================================================
     MAGNETIC BUTTON
  ======================================================= */

  const magneticEnter = (event) => {
    if (prefersReducedMotion) return;

    gsap.to(event.currentTarget, {
      scale: 1.04,
      duration: 0.25,
      ease: "power2.out",
      overwrite: true,
    });
  };

  const magneticLeave = (event) => {
    if (prefersReducedMotion) return;

    gsap.to(event.currentTarget, {
      x: 0,
      y: 0,
      scale: 1,
      duration: 0.45,
      ease: "elastic.out(1,0.4)",
      overwrite: true,
    });
  };

  const magneticMove = (event) => {
    if (prefersReducedMotion) return;

    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    gsap.to(button, {
      x: x * 0.12,
      y: y * 0.12,
      duration: 0.2,
      ease: "power2.out",
      overwrite: true,
    });
  };

  /* =======================================================
     CONTACT FORM
  ======================================================= */

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !email || !subject || !message) {
      setFormStatus("Please complete all fields.");

      return;
    }

    const mailSubject = encodeURIComponent(
      `${subject} — Portfolio Contact`
    );

    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    setFormStatus(
      "Opening your email application..."
    );

    window.location.href =
      `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;

    form.reset();

    window.setTimeout(() => {
      setFormStatus("");
    }, 5000);
  };

  /* =======================================================
     PROJECT OPEN
  ======================================================= */

  const openProject = (project) => {
    setActiveProject(project);
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <div
      className="portfolio-app"
      ref={appRef}
    >
      {/* ===================================================
          CUSTOM CURSOR
      =================================================== */}

      <div
        className="cursor-dot"
        ref={cursorRef}
      />

      <div
        className="cursor-ring"
        ref={cursorRingRef}
      />

      {/* ===================================================
          BACKGROUND
      =================================================== */}

      <div className="background-effects">
        <div className="grid-background" />

        <div className="parallax-blob blob-one" />

        <div className="parallax-blob blob-two" />

        <div className="parallax-blob blob-three" />
      </div>

      {/* ===================================================
          NAVBAR
      =================================================== */}

      <header className="nav">
        <div className="container nav-inner">
          <button
            className="brand"
            onClick={() => scrollTo("home")}
            type="button"
            aria-label="Go to home"
          >
            <span className="brand-mark">
              H
            </span>

            <span className="brand-text">
              Hari<span>Om</span>
            </span>
          </button>

          <nav
            className={`nav-links ${
              menuOpen ? "open" : ""
            }`}
            aria-label="Main navigation"
          >
            <button
              type="button"
              onClick={() => scrollTo("home")}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => scrollTo("about")}
            >
              About
            </button>

            <button
              type="button"
              onClick={() => scrollTo("services")}
            >
              Services
            </button>

            <button
              type="button"
              onClick={() => scrollTo("projects")}
            >
              Projects
            </button>

            <button
              type="button"
              onClick={() => scrollTo("skills")}
            >
              Skills
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
            >
              Contact
            </button>
          </nav>

          <button
            className="nav-cta"
            type="button"
            onClick={() => scrollTo("contact")}
            onMouseEnter={magneticEnter}
            onMouseLeave={magneticLeave}
            onMouseMove={magneticMove}
          >
            Let's Talk

            <ArrowUpRight size={17} />
          </button>

          <button
            className="mobile-menu"
            type="button"
            onClick={() =>
              setMenuOpen((value) => !value)
            }
            aria-label={
              menuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>
        </div>
      </header>

      {/* ===================================================
          INSTAGRAM
      =================================================== */}

      <a
        href={PROFILE.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-instagram"
        aria-label="Open Instagram"
      >
        <Instagram size={22} />

        <span>
          Instagram
        </span>
      </a>

      {/* ===================================================
          MAIN
      =================================================== */}

      <main>
        {/* =================================================
            HERO
        ================================================= */}

        <section
          id="home"
          className="hero section"
        >
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-badge">
                <span className="status-dot" />

                Available for creative opportunities
              </div>

              <h1 className="hero-title">
                <span className="hero-title-line">
                  Building
                </span>

                <span className="hero-title-line gradient-text">
                  Digital Experiences
                </span>

                <span className="hero-title-line">
                  That <i>Stand Out.</i>
                </span>
              </h1>

              <p className="hero-description">
                I'm{" "}
                <strong>
                  {PROFILE.name}
                </strong>
                , a Full-Stack Software Developer,
                Graphic Designer and Digital Marketer
                focused on creating modern products
                that combine technology, design and
                business.
              </p>

              <div className="hero-buttons">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() =>
                    scrollTo("projects")
                  }
                  onMouseEnter={magneticEnter}
                  onMouseLeave={magneticLeave}
                  onMouseMove={magneticMove}
                >
                  Explore My Work

                  <ArrowRight size={18} />
                </button>

                <a
                  href={PROFILE.resume}
                  download
                  className="secondary-button"
                  onMouseEnter={magneticEnter}
                  onMouseLeave={magneticLeave}
                  onMouseMove={magneticMove}
                >
                  Download CV

                  <Download size={17} />
                </a>
              </div>

              <div className="hero-socials">
                <span>
                  Follow me
                </span>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href={PROFILE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            {/* =============================================
                HERO VISUAL
            ============================================= */}

            <div className="hero-visual">
              <div className="hero-ring" />

              <div className="hero-card">
                <div className="hero-card-top">
                  <span>
                    PORTFOLIO / 2026
                  </span>

                  <Sparkles size={18} />
                </div>

                <div className="photo-frame">
                  {PROFILE.photo ? (
                    <img
                      src={PROFILE.photo}
                      alt={PROFILE.name}
                    />
                  ) : (
                    <div className="photo-placeholder">
                      <div className="photo-initial">
                        HM
                      </div>

                      <p>
                        ADD YOUR PHOTO
                      </p>

                      <small>
                        Put your image URL in{" "}
                        <b>
                          PROFILE.photo
                        </b>
                      </small>
                    </div>
                  )}

                  <div className="photo-gradient" />
                </div>

                <div className="hero-card-bottom">
                  <div>
                    <small>
                      CREATIVE DEVELOPER
                    </small>

                    <strong>
                      {PROFILE.name}
                    </strong>
                  </div>

                  <div className="available-badge">
                    <span />
                    OPEN
                  </div>
                </div>
              </div>

              <div className="floating-card floating-card-one">
                <Code2 size={19} />

                <div>
                  <strong>
                    Full Stack
                  </strong>

                  <span>
                    MERN Developer
                  </span>
                </div>
              </div>

              <div className="floating-card floating-card-two">
                <Palette size={19} />

                <div>
                  <strong>
                    Creative
                  </strong>

                  <span>
                    Design + UI
                  </span>
                </div>
              </div>

              <div className="floating-card floating-card-three">
                <Zap size={17} />

                <span>
                  GSAP Motion
                </span>
              </div>

              <span className="sparkle sparkle-one">
                ✦
              </span>

              <span className="sparkle sparkle-two">
                ✦
              </span>

              <span className="sparkle sparkle-three">
                ✧
              </span>
            </div>
          </div>

          <button
            className="hero-scroll"
            type="button"
            onClick={() => scrollTo("about")}
          >
            <span>
              Scroll to explore
            </span>

            <ChevronDown size={18} />
          </button>
        </section>

        {/* =================================================
            MARQUEE
        ================================================= */}

        <section className="marquee-section">
          <div className="marquee-track">
            {[
              "FULL-STACK DEVELOPMENT",
              "GRAPHIC DESIGN",
              "DIGITAL MARKETING",
              "AI / ML",
              "CREATIVE TECHNOLOGY",
              "UI / UX",
              "FULL-STACK DEVELOPMENT",
              "GRAPHIC DESIGN",
              "DIGITAL MARKETING",
              "AI / ML",
              "CREATIVE TECHNOLOGY",
              "UI / UX",
            ].map((item, index) => (
              <React.Fragment key={`${item}-${index}`}>
                <span>
                  {item}
                </span>

                <i>
                  ✦
                </i>
              </React.Fragment>
            ))}
          </div>
        </section>

        {/* =================================================
            ABOUT
        ================================================= */}

        <section
          id="about"
          className="section about-section"
        >
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">
                01 — ABOUT ME
              </span>

              <h2>
                Developer mind.
                <br />

                <span className="gradient-text">
                  Designer eye.
                </span>
              </h2>
            </div>

            <div className="about-grid">
              <div className="about-copy reveal">
                <p className="large-copy">
                  I build digital products where{" "}
                  <b>
                    code meets creativity
                  </b>
                  .
                </p>

                <p>
                  My focus is full-stack web
                  development, but my approach goes
                  beyond writing code. I enjoy
                  understanding the visual, business
                  and user-experience side of a product.
                </p>

                <p>
                  From responsive websites and MERN
                  applications to creative interfaces,
                  digital campaigns and AI-powered
                  concepts, I like turning ideas into
                  useful digital experiences.
                </p>

                <div className="education-box">
                  <div className="education-icon">
                    <Layers3 size={22} />
                  </div>

                  <div>
                    <span>
                      Currently Pursuing
                    </span>

                    <strong>
                      {PROFILE.education}
                    </strong>

                    <small>
                      {PROFILE.location}
                    </small>
                  </div>
                </div>
              </div>

              <div className="about-cards">
                {[
                  {
                    number: "01",
                    icon: <Code2 size={28} />,
                    title: "Build",
                    text:
                      "Scalable, responsive and functional web applications.",
                  },

                  {
                    number: "02",
                    icon: <Palette size={28} />,
                    title: "Design",
                    text:
                      "Visual systems that make products clear and memorable.",
                  },

                  {
                    number: "03",
                    icon: <Target size={28} />,
                    title: "Grow",
                    text:
                      "Digital strategies designed around audience and business goals.",
                  },

                  {
                    number: "04",
                    icon: <Sparkles size={28} />,
                    title: "Innovate",
                    text:
                      "Exploring AI, animation and modern creative technology.",
                  },
                ].map((item) => (
                  <div
                    className="about-feature reveal"
                    key={item.number}
                  >
                    <span className="feature-number">
                      {item.number}
                    </span>

                    {item.icon}

                    <h3>
                      {item.title}
                    </h3>

                    <p>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            STATS
        ================================================= */}

        <section className="stats-section">
          <div className="container stats-grid">
            {STATS.map((stat, index) => {
              const match =
                stat.value.match(/\d+/);

              const numeric = match
                ? match[0]
                : null;

              const suffix = numeric
                ? stat.value.replace(
                    numeric,
                    ""
                  )
                : "";

              return (
                <div
                  className="stat-item fade-up"
                  key={`${stat.label}-${index}`}
                >
                  <strong>
                    {numeric ? (
                      <>
                        <span
                          className="stat-number"
                          data-target={numeric}
                        >
                          0
                        </span>

                        {suffix}
                      </>
                    ) : (
                      stat.value
                    )}
                  </strong>

                  <span>
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* =================================================
            SERVICES
        ================================================= */}

        <section
          id="services"
          className="section services-section"
        >
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">
                02 — WHAT I DO
              </span>

              <h2>
                One person.
                <br />

                <span className="gradient-text">
                  Multiple skill sets.
                </span>
              </h2>

              <p>
                A combination of engineering,
                visual design and marketing skills
                helps me approach projects from
                multiple perspectives.
              </p>
            </div>

            <div className="services-grid">
              {SERVICES.map(
                (service, index) => (
                  <article
                    className="service-card"
                    key={service.title}
                  >
                    <div className="service-top">
                      <span className="service-number">
                        0{index + 1}
                      </span>

                      <div className="service-icon">
                        {service.icon}
                      </div>
                    </div>

                    <h3>
                      {service.title}
                    </h3>

                    <p>
                      {service.text}
                    </p>

                    <div className="service-tags">
                      {service.tags.map(
                        (tag) => (
                          <span key={tag}>
                            {tag}
                          </span>
                        )
                      )}
                    </div>

                    <div className="service-arrow">
                      <ArrowUpRight size={19} />
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* =================================================
            PROJECTS
        ================================================= */}

        <section
          id="projects"
          className="section projects-section"
        >
          <div className="container">
            <div className="projects-header reveal">
              <div className="section-heading">
                <span className="eyebrow">
                  03 — SELECTED WORK
                </span>

                <h2>
                  Projects built
                  <br />

                  <span className="gradient-text">
                    with purpose.
                  </span>
                </h2>
              </div>

              <p>
                A selection of development, design,
                AI and marketing projects that
                represent my current skill set and
                direction.
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map(
                (project) => (
                  <article
                    className="project-card"
                    key={project.number}
                    onClick={() =>
                      openProject(project)
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (
                        event.key ===
                          "Enter" ||
                        event.key ===
                          " "
                      ) {
                        event.preventDefault();

                        openProject(
                          project
                        );
                      }
                    }}
                  >
                    <div
                      className="project-image"
                      style={{
                        background:
                          project.gradient,
                      }}
                    >
                      <div className="project-image-pattern" />

                      <span className="project-number">
                        {project.number}
                      </span>

                      <span className="project-category">
                        {project.category}
                      </span>

                      <div className="project-preview">
                        <div className="preview-window">
                          <div className="preview-dots">
                            <span />
                            <span />
                            <span />
                          </div>

                          <div className="preview-content">
                            <div className="preview-sidebar" />

                            <div className="preview-main">
                              <div className="preview-line long" />

                              <div className="preview-line medium" />

                              <div className="preview-boxes">
                                <span />
                                <span />
                                <span />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="project-open"
                        onClick={(event) => {
                          event.stopPropagation();

                          openProject(
                            project
                          );
                        }}
                        aria-label={`View ${project.title}`}
                      >
                        <ArrowUpRight size={22} />
                      </button>
                    </div>

                    <div className="project-info">
                      <div>
                        <h3>
                          {project.title}
                        </h3>

                        <p>
                          {project.description}
                        </p>
                      </div>

                      <div className="project-tech">
                        {project.tech.map(
                          (item) => (
                            <span key={item}>
                              {item}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* =================================================
            SKILLS
        ================================================= */}

        <section
          id="skills"
          className="section skills-section"
        >
          <div className="container skills-grid">
            <div className="skills-intro reveal">
              <span className="eyebrow">
                04 — SKILLS
              </span>

              <h2>
                Tools I use to
                <br />

                <span className="gradient-text">
                  turn ideas real.
                </span>
              </h2>

              <p>
                I continuously expand my technical
                and creative toolkit, focusing on
                practical implementation rather than
                simply collecting technologies.
              </p>

              <div className="skill-highlight">
                <Sparkles size={21} />

                <div>
                  <strong>
                    Always learning
                  </strong>

                  <span>
                    New frameworks, AI tools,
                    design systems and technologies.
                  </span>
                </div>
              </div>
            </div>

            <div className="skills-list">
              {SKILLS.map((skill) => (
                <div
                  className="skill-row"
                  key={skill.name}
                >
                  <div className="skill-label">
                    <span>
                      {skill.name}
                    </span>

                    <span>
                      {skill.level}%
                    </span>
                  </div>

                  <div className="skill-track">
                    <div
                      className="skill-progress"
                      data-value={
                        skill.level
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================
            EXPERIENCE
        ================================================= */}

        <section className="section experience-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="eyebrow">
                05 — JOURNEY
              </span>

              <h2>
                Learning,
                <br />

                <span className="gradient-text">
                  building & growing.
                </span>
              </h2>
            </div>

            <div className="timeline">
              {EXPERIENCE.map(
                (item, index) => (
                  <div
                    className="timeline-item reveal"
                    key={`${item.year}-${index}`}
                  >
                    <div className="timeline-year">
                      {item.year}
                    </div>

                    <div className="timeline-dot">
                      <span />
                    </div>

                    <div className="timeline-content">
                      <span>
                        STEP{" "}
                        {String(
                          index + 1
                        ).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <h3>
                        {item.title}
                      </h3>

                      <p>
                        {item.text}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* =================================================
            VALUES
        ================================================= */}

        <section className="section values-section">
          <div className="container">
            <div className="values-box reveal">
              <div className="values-main">
                <span className="eyebrow">
                  WHY WORK WITH ME
                </span>

                <h2>
                  Technology is useful.
                  <br />

                  <span className="gradient-text">
                    Great execution makes it
                    powerful.
                  </span>
                </h2>

                <p>
                  I combine development, design and
                  marketing thinking to create digital
                  work that doesn't just look good—it
                  has a clear purpose.
                </p>
              </div>

              <div className="values-list">
                {[
                  "Clean and responsive interfaces",
                  "Modern full-stack architecture",
                  "Creative visual thinking",
                  "Performance-focused development",
                  "Business and marketing awareness",
                  "Continuous learning and improvement",
                ].map((value) => (
                  <div
                    className="value-item"
                    key={value}
                  >
                    <span>
                      <Check size={15} />
                    </span>

                    <p>
                      {value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================
            CONTACT
        ================================================= */}

        <section
          id="contact"
          className="section contact-section"
        >
          <div className="container contact-grid">
            <div className="contact-intro reveal">
              <span className="eyebrow">
                06 — CONTACT
              </span>

              <h2>
                Let's build
                <br />

                something{" "}
                <span className="gradient-text">
                  great.
                </span>
              </h2>

              <p>
                Have a website, application, design
                or digital growth idea? Let's turn it
                into something useful and memorable.
              </p>

              <div className="contact-details">
                <a
                  href={`mailto:${PROFILE.email}`}
                >
                  <span>
                    <Mail size={18} />
                  </span>

                  <div>
                    <small>
                      Email
                    </small>

                    <strong>
                      {PROFILE.email}
                    </strong>
                  </div>
                </a>

                <a
                  href={`tel:${PROFILE.phone}`}
                >
                  <span>
                    <Phone size={18} />
                  </span>

                  <div>
                    <small>
                      Phone
                    </small>

                    <strong>
                      {PROFILE.phone}
                    </strong>
                  </div>
                </a>

                <div>
                  <span>
                    <BriefcaseBusiness
                      size={18}
                    />
                  </span>

                  <div>
                    <small>
                      Location
                    </small>

                    <strong>
                      {PROFILE.location}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <form
              className="contact-form reveal"
              onSubmit={handleSubmit}
            >
              <div className="form-row">
                <label>
                  Your Name

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label>
                  Email Address

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                Subject

                <input
                  type="text"
                  name="subject"
                  placeholder="Project / collaboration"
                  required
                />
              </label>

              <label>
                Message

                <textarea
                  name="message"
                  rows="6"
                  placeholder="Tell me about your idea..."
                  required
                />
              </label>

              <button
                type="submit"
                className="send-button"
                onMouseEnter={magneticEnter}
                onMouseLeave={magneticLeave}
                onMouseMove={magneticMove}
              >
                Send Message

                <Send size={18} />
              </button>

              {formStatus && (
                <div className="form-success">
                  <Check size={17} />

                  {formStatus}
                </div>
              )}
            </form>
          </div>
        </section>

        {/* =================================================
            CTA
        ================================================= */}

        <section className="cta-section">
          <div className="container">
            <div className="cta-box">
              <div className="cta-glow" />

              <span className="eyebrow">
                READY WHEN YOU ARE
              </span>

              <h2>
                Your next digital
                <br />

                <span>
                  experience starts here.
                </span>
              </h2>

              <button
                type="button"
                className="cta-button"
                onClick={() =>
                  scrollTo("contact")
                }
                onMouseEnter={magneticEnter}
                onMouseLeave={magneticLeave}
                onMouseMove={magneticMove}
              >
                Start a Conversation

                <ArrowUpRight size={19} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================
          FOOTER
      =================================================== */}

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <button
              className="footer-brand"
              type="button"
              onClick={() =>
                scrollTo("home")
              }
            >
              <span>
                H
              </span>

              HariOm Maurya
            </button>

            <p>
              Full-Stack Software Developer •
              Graphic Designer • Digital Marketer
            </p>
          </div>

          <div className="footer-links">
            <button
              type="button"
              onClick={() =>
                scrollTo("about")
              }
            >
              About
            </button>

            <button
              type="button"
              onClick={() =>
                scrollTo("projects")
              }
            >
              Projects
            </button>

            <button
              type="button"
              onClick={() =>
                scrollTo("skills")
              }
            >
              Skills
            </button>

            <button
              type="button"
              onClick={() =>
                scrollTo("contact")
              }
            >
              Contact
            </button>
          </div>

          <div className="footer-social">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div className="container copyright">
          <span>
            © 2026 HariOm Maurya. All rights reserved.
          </span>

          <span>
            Designed & developed with React + GSAP.
          </span>
        </div>
      </footer>

      {/* ===================================================
          PROJECT MODAL
      =================================================== */}

      {activeProject && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() =>
            setActiveProject(null)
          }
        >
          <div
            className="project-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <button
              className="modal-close"
              type="button"
              onClick={() =>
                setActiveProject(null)
              }
              aria-label="Close project"
            >
              <X size={21} />
            </button>

            <div
              className="modal-cover"
              style={{
                background:
                  activeProject.gradient,
              }}
            >
              <span>
                {activeProject.number}
              </span>

              <Sparkles
                size={42}
              />
            </div>

            <div className="modal-content">
              <span className="eyebrow">
                {activeProject.category}
              </span>

              <h2 id="project-modal-title">
                {activeProject.title}
              </h2>

              <p>
                {activeProject.description}
              </p>

              <div className="modal-tech">
                {activeProject.tech.map(
                  (item) => (
                    <span key={item}>
                      {item}
                    </span>
                  )
                )}
              </div>

              <div className="modal-buttons">
                {isExternalUrl(
                  activeProject.demo
                ) ? (
                  <a
                    href={
                      activeProject.demo
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink
                      size={17}
                    />

                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    className="disabled-modal-button"
                    disabled
                  >
                    <ExternalLink
                      size={17}
                    />

                    Live Demo
                  </button>
                )}

                {isExternalUrl(
                  activeProject.github
                ) ? (
                  <a
                    href={
                      activeProject.github
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={17} />

                    Source Code
                  </a>
                ) : (
                  <button
                    type="button"
                    className="disabled-modal-button secondary"
                    disabled
                  >
                    <Github size={17} />

                    Source Code
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}