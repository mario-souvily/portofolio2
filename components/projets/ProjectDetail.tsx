import Image from "next/image";
import Link from "next/link";
import { SideProjects, type Project, type ProjectStatus } from "@/app/data/projects";
import { Blobs } from "../site/Blobs";
import { ContactCta } from "../site/ContactCta";
import { NavBar } from "../site/NavBar";
import { ModuleAccordion } from "./ModuleAccordion";

const statusStyle: Record<ProjectStatus, string> = {
  open: "bg-[#eef8d8] text-[#4a7010]",
  live: "bg-[#eef8d8] text-[#4a7010]",
  private: "bg-[#faf4cf] text-[#8a7a10]",
  wip: "bg-white/85 text-[#567d0e]",
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path d="M5 12 L19 12 M13 6 L19 12 L13 18"></path>
  </svg>
);

/* Page détail d'un projet : en-tête, grande capture, histoire, points forts, modules, galerie, stack */
export const ProjectDetail = ({ project }: { project: Project }) => {
  const total = SideProjects.length;
  const index = SideProjects.findIndex((p) => p.slug === project.slug);
  const previous = SideProjects[(index - 1 + total) % total];
  const next = SideProjects[(index + 1) % total];

  return (
    <main className="page-organique font-outfit relative min-h-screen flex-1">
      <Blobs />
      <div className="relative max-w-[1440px] mx-auto">
        <NavBar />

        <section className="px-4 md:px-20 pt-10 md:pt-14 flex flex-col items-center gap-5 text-center">
          <Link
            href="/#projets"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#567d0e] hover:text-[#8aa312] transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M19 12 L5 12 M11 6 L5 12 L11 18"></path>
            </svg>
            Tous les projets
          </Link>
          <span className="bg-white/85 text-[#567d0e] font-bold text-[13px] tracking-[3px] py-2 px-5 rounded-full shadow-[0_6px_18px_rgba(60,90,30,0.08)]">
            PROJET
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#24310f]">{project.title}</h1>
          <p className="text-lg md:text-2xl font-semibold text-[#567d0e] max-w-3xl leading-snug">{project.tagline}</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            <span className={`rounded-full py-1.5 px-4 text-[13px] font-bold ${statusStyle[project.status]}`}>
              {project.statusLabel}
            </span>
            <span className="bg-white/85 text-[#3a4433] rounded-full py-1.5 px-4 text-[13px] font-semibold">{project.period}</span>
            <span className="bg-white/85 text-[#3a4433] rounded-full py-1.5 px-4 text-[13px] font-semibold">{project.context}</span>
          </div>
          {(project.url || project.gitHub) && (
            <div className="flex flex-wrap justify-center gap-3 mt-1">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 grad-vert text-white text-sm font-bold py-3 px-6 rounded-full shadow-[0_8px_20px_rgba(90,140,20,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(90,140,20,0.3)]"
                >
                  Voir le site
                  <Arrow />
                </a>
              )}
              {project.gitHub && (
                <a
                  href={project.gitHub}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1c2413] text-[#eef8d8] text-sm font-bold py-3 px-6 rounded-full transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(30,40,15,0.3)]"
                >
                  Voir le code sur GitHub
                  <Arrow />
                </a>
              )}
            </div>
          )}
        </section>

        <section className="px-4 md:px-20 mt-10">
          <div className="bg-white rounded-[32px] p-3 md:p-4 shadow-[0_30px_70px_rgba(60,90,30,0.16)] max-w-[1100px] mx-auto">
            <Image
              src={project.image}
              alt={`Aperçu de ${project.title}`}
              width={1320}
              height={834}
              priority
              className="w-full h-auto rounded-[22px]"
            />
          </div>
        </section>

        <section className="px-4 md:px-20 py-14 max-w-[1100px] mx-auto grid gap-10 lg:grid-cols-[1.3fr_1fr] items-start">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#24310f]">L&apos;histoire</h2>
            {project.story.map((paragraph) => (
              <p key={paragraph} className="text-base md:text-lg leading-relaxed text-[#55613f]">
                {paragraph}
              </p>
            ))}
          </div>
          {project.highlights && (
            <div className="bg-white/90 rounded-[30px] p-7 md:p-8 shadow-[0_20px_50px_rgba(60,90,30,0.12)]">
              <h2 className="text-xl font-extrabold text-[#24310f] mb-4">Ce qu&apos;il fait</h2>
              <ul className="flex flex-col gap-3 list-none p-0 m-0">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-[#3a4433]">
                    <span className="flex-none mt-1 w-5 h-5 rounded-full grad-vert text-white flex items-center justify-center">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                        <path d="M5 13 L10 18 L19 7"></path>
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {project.modules && (
          <section className="px-4 md:px-20 pb-14 max-w-[1100px] mx-auto flex flex-col items-center gap-5">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#24310f] text-center">
              {project.modulesTitle ?? "Les modules"}
            </h2>
            {project.modulesHint && (
              <div className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#567d0e]">
                <span className="cuedot"></span>
                {project.modulesHint}
              </div>
            )}
            <ModuleAccordion modules={project.modules} />
          </section>
        )}

        {project.images && project.images.length > 1 && (
          <section className="px-4 md:px-20 pb-14 max-w-[1100px] mx-auto flex flex-col gap-6">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#24310f] text-center">En images</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {project.images.map((img) => (
                <figure key={img.src} className="m-0 bg-white rounded-[26px] p-3 shadow-[0_20px_50px_rgba(60,90,30,0.12)]">
                  <Image src={img.src} alt={img.alt} width={1320} height={834} className="w-full h-auto rounded-[18px]" />
                  {img.caption && (
                    <figcaption className="text-sm font-semibold text-[#55613f] text-center pt-3 pb-1">{img.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="px-4 md:px-20 pb-14 max-w-[1100px] mx-auto flex flex-col items-center gap-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#24310f]">Sous le capot</h2>
          <div className="flex flex-wrap justify-center gap-2.5">
            {project.stacks.map((stack, s) => (
              <span
                key={stack}
                className={
                  s % 2 === 0
                    ? "bg-[#eef8d8] text-[#4a7010] rounded-full py-2 px-4 text-sm font-semibold"
                    : "bg-[#faf4cf] text-[#8a7a10] rounded-full py-2 px-4 text-sm font-semibold"
                }
              >
                {stack}
              </span>
            ))}
          </div>
        </section>

        <section className="px-4 md:px-20 pb-4 max-w-[1100px] mx-auto grid gap-5 sm:grid-cols-2">
          <Link
            href={`/projets/${previous.slug}/`}
            className="group bg-white/90 rounded-[26px] py-6 px-7 shadow-[0_18px_44px_rgba(60,90,30,0.1)] flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(60,90,30,0.16)]"
          >
            <span className="flex-none w-11 h-11 rounded-full bg-[#eef8d8] text-[#4a7010] flex items-center justify-center transition-transform group-hover:-translate-x-1">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M19 12 L5 12 M11 6 L5 12 L11 18"></path>
              </svg>
            </span>
            <span className="flex flex-col">
              <span className="text-[11px] font-bold tracking-[2px] text-[#567d0e]">PROJET PRÉCÉDENT</span>
              <span className="text-lg font-bold text-[#24310f]">{previous.title}</span>
            </span>
          </Link>
          <Link
            href={`/projets/${next.slug}/`}
            className="group bg-white/90 rounded-[26px] py-6 px-7 shadow-[0_18px_44px_rgba(60,90,30,0.1)] flex items-center justify-end gap-4 text-right transition-all hover:-translate-y-1 hover:shadow-[0_24px_52px_rgba(60,90,30,0.16)]"
          >
            <span className="flex flex-col">
              <span className="text-[11px] font-bold tracking-[2px] text-[#567d0e]">PROJET SUIVANT</span>
              <span className="text-lg font-bold text-[#24310f]">{next.title}</span>
            </span>
            <span className="flex-none w-11 h-11 rounded-full grad-vert text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </section>

        <ContactCta />
      </div>
    </main>
  );
};
