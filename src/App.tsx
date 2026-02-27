import type { ComponentProps } from "react";
import { useState } from "react";
import { cn } from "./utils/cn";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const experiences = [
  {
    role: "Software Engineer Intern",
    company: "Wesync Softwaares",
    period: "May 2025 - Present",
    description:
      "Leading frontend architecture for high-throughput dashboard experiences with React and design systems.",
  },
  {
    role: "Software Engineer Intern",
    company: "ACM India",
    period: "Sep 2022 - Apr 2025",
    description:
      "Built merchant-facing products focused on onboarding, risk workflows, and conversion optimization.",
  },
  {
    role: "Software Engineer Intern",
    company: "CodeCompete",
    period: "Mar 2022 - Sep 2022",
    description:
      "Delivered enterprise web apps, introduced reusable UI primitives, and improved performance budgets.",
  },
];

const projects = [
  {
    title: "Nucleus Design System",
    type: "Design System",
    summary: "A scalable component library with strict tokenized theming and accessibility guardrails.",
  },
  {
    title: "Pulse Analytics",
    type: "SaaS Dashboard",
    summary: "Real-time product intelligence platform for teams tracking user journeys and funnel drop-offs.",
  },
  {
    title: "Draftlane",
    type: "Developer Tool",
    summary: "Collaborative API documentation workspace with smart snippets and release-aware examples.",
  },
];

function Button({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-[#1f3f46]/20 bg-[#17343a] px-6 py-3 text-sm font-medium text-[#f9f3e7] transition hover:-translate-y-0.5 hover:bg-[#0f282d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17343a]/50",
        className
      )}
      {...props}
    />
  );
}

function Card({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("rounded-2xl border border-[#1f3f46]/15 bg-[#fffdf8]/80 p-6", className)} {...props} />;
}

function Badge({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[#1f3f46]/20 bg-[#f7efe1] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#17343a]",
        className
      )}
      {...props}
    />
  );
}

export function App() {
  const [darkMode, setDarkMode] = useState(false);

  const downloadResume = () => {
    // Create a link to download resume - replace with your actual resume URL
    const link = document.createElement("a");
    link.href = "./../public/assets/Aman_Springboot2026.pdf"; // Update with your resume file path
    link.download = "Aman_Springboot2026.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={cn(
        "relative min-h-screen overflow-hidden text-[#13282d] transition-colors duration-300",
        darkMode ? "bg-[#1a1a1a]" : "bg-[#f8f1e5]"
      )}
    >
      <div className="grain pointer-events-none absolute inset-0" />
      <div
        className={cn(
          "bg-orb pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full",
          darkMode ? "bg-blue-900/20" : ""
        )}
      />
      <div
        className={cn(
          "bg-orb pointer-events-none absolute -right-24 top-[420px] h-80 w-80 rounded-full",
          darkMode ? "bg-purple-900/20" : ""
        )}
      />

      <header
        className={cn(
          "sticky top-0 z-30 border-b transition-colors duration-300",
          darkMode
            ? "border-[#ffffff]/10 bg-[#1a1a1a]/80"
            : "border-[#1f3f46]/10 bg-[#f8f1e5]/80",
          "backdrop-blur-lg"
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-8">
          <a href="#" className="font-[Syne] text-lg tracking-[0.18em] text-[#17343a]">
            AP
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition",
                  darkMode
                    ? "text-[#ffffff]/75 hover:text-[#ffffff]"
                    : "text-[#17343a]/75 hover:text-[#17343a]"
                )}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={cn(
                "p-2 rounded-lg transition",
                darkMode
                  ? "bg-[#ffffff]/10 text-[#f9f3e7] hover:bg-[#ffffff]/20"
                  : "bg-[#17343a]/10 text-[#17343a] hover:bg-[#17343a]/20"
              )}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <Button onClick={downloadResume} className="px-4 py-2 text-xs">
              Resume
            </Button>
          </div>
        </div>
      </header>

      <main className={cn(
        "relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-5 pb-16 pt-14 md:px-8 md:pt-20",
        darkMode && "text-[#ffffff]"
      )}>
        <section className="grid items-start gap-8 md:grid-cols-[1.3fr_0.7fr]" id="about">
          <div className="stagger space-y-6">
            <Badge className={darkMode ? "border-[#ffffff]/20 bg-[#ffffff]/10 text-[#ffffff]" : ""}>Portfolio 2026</Badge>
            <h1 className="text-5xl leading-[0.95] font-[Syne] tracking-tight sm:text-7xl md:text-8xl">
              Aman
              <br />
              Patel
            </h1>
            <p className={cn(
              "max-w-xl text-base leading-relaxed sm:text-lg",
              darkMode ? "text-[#ffffff]/80" : "text-[#17343a]/80"
            )}>
              I design and build fast, expressive web products where thoughtful interaction meets measurable business impact.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => scrollToSection("contact")}>Let&apos;s Talk</Button>
              <Button
                onClick={() => scrollToSection("projects")}
                className={cn(
                  "border-[#17343a]/25 text-[#17343a] hover:text-[#f8f1e5]",
                  darkMode
                    ? "border-[#ffffff]/25 bg-transparent text-[#ffffff] hover:bg-[#ffffff]/10"
                    : "bg-transparent hover:bg-[#17343a]"
                )}
              >
                View Projects
              </Button>
            </div>
          </div>

          <Card className={cn(
            "stagger space-y-5 shadow-[0_24px_60px_-38px_rgba(10,29,33,0.5)]",
            darkMode ? "border-[#ffffff]/15 bg-[#2a2a2a]" : ""
          )}>
            <p className={cn(
              "text-sm font-semibold uppercase tracking-[0.16em]",
              darkMode ? "text-[#ffffff]/55" : "text-[#17343a]/55"
            )}>Now</p>
            <h2 className="text-2xl font-[Syne] leading-tight">Crafting product experiences at scale.</h2>
            <ul className={cn(
              "space-y-3 text-sm",
              darkMode ? "text-[#ffffff]/80" : "text-[#17343a]/80"
            )}>
              <li>Currently shipping at the intersection of fintech, design systems, and AI tooling.</li>
              <li>Focused on clarity, speed, and shipping interfaces that feel alive.</li>
              <li>Based in Bengaluru, available for select consulting work.</li>
            </ul>
          </Card>
        </section>

        <section id="experience" className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-[Syne] tracking-tight sm:text-4xl">Experience</h2>
            <p className={cn(
              "text-sm",
              darkMode ? "text-[#ffffff]/70" : "text-[#17343a]/70"
            )}>3+ years building web products</p>
          </div>
          <div className="space-y-4">
            {experiences.map((item) => (
              <Card key={item.company} className={cn(
                "stagger grid gap-4 sm:grid-cols-[170px_1fr]",
                darkMode ? "border-[#ffffff]/15 bg-[#2a2a2a]" : ""
              )}>
                <p className={cn(
                  "text-xs font-semibold uppercase tracking-[0.14em]",
                  darkMode ? "text-[#ffffff]/60" : "text-[#17343a]/60"
                )}>{item.period}</p>
                <div className="space-y-2">
                  <h3 className="text-xl font-[Syne] leading-tight">{item.role}</h3>
                  <p className={cn(
                    "text-sm font-medium",
                    darkMode ? "text-[#ffffff]/80" : "text-[#17343a]/80"
                  )}>{item.company}</p>
                  <p className={cn(
                    "text-sm leading-relaxed",
                    darkMode ? "text-[#ffffff]/75" : "text-[#17343a]/75"
                  )}>{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6">
          <h2 className="text-3xl font-[Syne] tracking-tight sm:text-4xl">Selected Projects</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.title} className={cn(
                "stagger group flex h-full flex-col justify-between gap-5 transition hover:-translate-y-1",
                darkMode
                  ? "border-[#ffffff]/15 bg-[#2a2a2a] hover:border-[#ffffff]/35"
                  : "hover:border-[#17343a]/35"
              )}>
                <div className="space-y-3">
                  <Badge className={darkMode ? "border-[#ffffff]/20 bg-[#ffffff]/10 text-[#ffffff]" : ""}>{project.type}</Badge>
                  <h3 className="text-xl font-[Syne]">{project.title}</h3>
                  <p className={cn(
                    "text-sm leading-relaxed",
                    darkMode ? "text-[#ffffff]/75" : "text-[#17343a]/75"
                  )}>{project.summary}</p>
                </div>
                <a
                  href="#"
                  className={cn(
                    "text-sm font-semibold underline-offset-4 transition group-hover:underline",
                    darkMode ? "text-[#ffffff]/75" : "text-[#17343a]"
                  )}
                >
                  Read case study
                </a>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className={cn(
          "stagger rounded-3xl border px-6 py-10 md:px-10",
          darkMode
            ? "border-[#ffffff]/15 bg-[#2a2a2a] text-[#ffffff]"
            : "border-[#17343a]/15 bg-[#17343a] text-[#f8f1e5]"
        )}>
          <p className={cn(
            "text-xs font-semibold uppercase tracking-[0.18em]",
            darkMode ? "text-[#ffffff]/70" : "text-[#f8f1e5]/70"
          )}>Contact</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-[Syne] leading-tight sm:text-5xl">
            Building something ambitious? Let&apos;s collaborate.
          </h2>
          <div className={cn(
            "mt-6 flex flex-wrap items-center gap-4 text-sm",
            darkMode ? "text-[#ffffff]/80" : "text-[#f8f1e5]"
          )}>
            <a
              href="mailto:amanpatel.ajp@gmail.com"
              className={cn(
                "underline-offset-4",
                darkMode
                  ? "decoration-[#ffffff]/50 underline"
                  : "decoration-[#f8f1e5]/50 underline"
              )}
            >
              amanpatel.ajp@gmail.com
            </a>
            <span className={darkMode ? "text-[#ffffff]/50" : "text-[#f8f1e5]/50"}>/</span>
            <a
              href="https://linkedin.com/in/amanpatel2529"
              className={cn(
                "underline-offset-4",
                darkMode
                  ? "decoration-[#ffffff]/50 underline"
                  : "decoration-[#f8f1e5]/50 underline"
              )}
            >
              LinkedIn
            </a>
            <span className={darkMode ? "text-[#ffffff]/50" : "text-[#f8f1e5]/50"}>/</span>
            <a
              href="https://github.com/amanpatel2529"
              className={cn(
                "underline-offset-4",
                darkMode
                  ? "decoration-[#ffffff]/50 underline"
                  : "decoration-[#f8f1e5]/50 underline"
              )}
            >
              GitHub
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
