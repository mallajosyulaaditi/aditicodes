import { Hero } from "@/components/sections/Hero";
import { Stack } from "@/components/sections/Stack";
import { Beliefs } from "@/components/sections/Beliefs";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { PendingLink } from "@/components/ui/PendingLink";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { about, site } from "@/content/site";

/** The home page is a sequence of full-screen chapters; a deliberate scroll moves one chapter at a time. */
export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: site.url,
    email: `mailto:${site.links.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
    alumniOf: { "@type": "CollegeOrUniversity", name: site.education.school },
    knowsAbout: ["Artificial intelligence", "Computer vision", "Recommendation systems", "Full-stack development"],
    sameAs: [site.links.github, site.links.linkedin].filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Hero />

      {/* ABOUT — portrait and an editorial column */}
      <section id="about" data-chapter aria-labelledby="about-title" className="chapter flex min-h-[100svh] items-center">
        <div className="shell grid w-full grid-cols-4 items-start gap-x-[var(--gutter)] gap-y-12 md:grid-cols-12">
          <Reveal className="col-span-4 md:sticky md:top-28 md:col-span-4" blur={false}>
            <figure className="mx-auto max-w-[400px] md:mx-0">
              {/* Portrait: set `portrait` in src/content/site.ts */}
              <PhotoSlot
                src={site.portrait}
                alt={`${site.name} in a pink saree, looking up, against a bamboo wall with bougainvillea`}
                tint="lavender"
                className="aspect-[4/5] w-full rounded-t-full"
                sizes="(min-width: 768px) 30vw, 90vw"
              >
                {!site.portrait && (
                  <span aria-hidden className="display absolute bottom-6 left-6 text-[4.5rem] leading-none text-white/80">
                    A<span className="italic">m</span>
                  </span>
                )}
              </PhotoSlot>
              <figcaption className="caption mt-4 flex justify-between text-muted">
                <span>{site.name}</span>
                <span>{site.location.split(",")[0]}</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <h2 id="about-title" className="caption text-paper/70">
              About
            </h2>
            <TextReveal
              as="p"
              text={about.intro}
              className="display mt-5 max-w-[20ch] text-[2rem] leading-[1.1] md:text-[clamp(2.1rem,3vw,3rem)]"
            />
            <div className="mt-8 grid gap-5 md:mt-10">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.06}>
                  <p className="measure text-[1.05rem] leading-[1.7] text-paper/85">{p}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <dl className="mt-9 grid grid-cols-1 gap-x-8 gap-y-5 border-t border-line pt-6 text-[0.95rem] sm:grid-cols-2">
                {about.notes.map((n) => (
                  <div key={n.label}>
                    <dt className="caption text-muted">{n.label}</dt>
                    <dd className="mt-1.5 text-paper">{n.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8">
                <PendingLink href={site.links.resume} label="Download my résumé (PDF)" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECTS — equal space, distinct compositions */}
      <section id="projects" data-chapter aria-labelledby="projects-title" className="chapter">
        <div className="shell w-full">
          <div className="grid grid-cols-4 items-end gap-x-[var(--gutter)] gap-y-6 md:grid-cols-12">
            <h2 id="projects-title" className="display display-l col-span-4 md:col-span-7">
              Things I’ve built
            </h2>
            <p className="col-span-4 text-paper/80 md:col-span-4 md:col-start-9">
              Three projects across AI research, recommendation systems and full-stack engineering. Each one has its own case study.
            </p>
          </div>
          <ul className="mt-14 space-y-24 md:mt-20 md:space-y-36">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.slug} blur={false} y={32}>
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* SKILLS */}
      <Stack />

      {/* BELIEFS — a scroll-driven piece */}
      <Beliefs />
    </>
  );
}
