import Image from "next/image";
import { useMemo, useState } from "react";
import { useLanguageMode } from "@/portfolio/language";

const projects = [
  {
    name: "NAWABS – Management System",
    type: "Fullstack system",
    description:
      "A management platform designed to organize operational workflows, records, and day-to-day team activity in one structured system.",
    descriptionMs:
      "Platform pengurusan untuk menyusun aliran kerja operasi, rekod dan aktiviti harian pasukan dalam satu sistem yang tersusun.",
    tags: ["TypeScript", "React", "MySQL"],
    image: "/projectImage/nawabs1.1.png",
  },
  {
    name: "EMR.ai – Healthcare System",
    type: "Healthcare platform",
    description:
      "A healthcare-focused system concept built around clearer records, practical workflows, and more usable digital experiences for staff and patients.",
    descriptionMs:
      "Konsep sistem kesihatan yang memfokuskan rekod lebih jelas, aliran kerja praktikal dan pengalaman digital yang lebih mudah digunakan.",
    tags: ["JavaScript", "UI/UX", "Healthcare"],
  },
  {
    name: "EzDrive – Driving School System",
    type: "Service platform",
    description:
      "A driving-school platform concept for making lessons, schedules, learner progress, and daily administration easier to manage.",
    descriptionMs:
      "Konsep platform sekolah memandu untuk memudahkan pengurusan pelajaran, jadual, kemajuan pelajar dan pentadbiran harian.",
    tags: ["React", "Responsive design", "UX"],
  },
];

export default function ProjectsSection() {
  const isMalay = useLanguageMode() === "ms";
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const activeProject = selectedProject === null ? null : projects[selectedProject];
  const projectTone = useMemo(() => [
    "border-violet-300 bg-violet-50",
    "border-sky-300 bg-sky-50",
    "border-orange-300 bg-orange-50",
  ], []);

  const projectPreview = (project: (typeof projects)[number], index: number, large = false) => (
    <div className={`relative overflow-hidden rounded-xl border border-black/10 bg-slate-200 ${large ? "h-64 sm:h-80" : "h-36"}`}>
      {project.image ? (
        <Image src={project.image} alt={project.name} fill sizes={large ? "(min-width: 1024px) 60vw, 100vw" : "33vw"} className="object-cover transition duration-500 group-hover:scale-105" />
      ) : (
        <div className={`flex h-full items-end p-4 ${index === 1 ? "bg-gradient-to-br from-sky-200 to-slate-300" : "bg-gradient-to-br from-orange-200 to-slate-300"}`}>
          <span className="text-sm font-bold text-slate-800">{project.name}</span>
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-70" />
    </div>
  );

  return (
    <section id="projects" className="flex min-h-screen snap-start scroll-mt-4 flex-col justify-center rounded-2xl border border-slate-300 bg-white px-4 pb-10 pt-20 shadow-sm sm:px-6">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-700">
            {isMalay ? "Projek" : "Projects"}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
            {isMalay ? "Sistem yang pernah saya bina" : "Systems I have built"}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-slate-600">
          {isMalay
            ? "Beberapa projek yang menunjukkan cara saya menggabungkan pembangunan fullstack, reka bentuk dan pengalaman pengguna."
            : "Selected work showing how I combine fullstack development, design, and user experience thinking."}
        </p>
      </div>

      <div className="hidden lg:block">
        {activeProject === null ? (
          <div className="rounded-3xl border border-slate-300 bg-slate-50/80 p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {isMalay ? "Pilih sistem untuk diterokai" : "Select a system to explore"}
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  {isMalay ? "Setiap projek bermula dengan masalah sebenar." : "Every project starts with a real-world problem."}
                </p>
              </div>
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-500 shadow-sm">03 {isMalay ? "projek" : "projects"}</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {projects.map((project, index) => (
                <button key={project.name} type="button" onClick={() => setSelectedProject(index)} className={`project-detail-card group rounded-2xl border p-3 text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-400 ${projectTone[index]}`}>
                  {projectPreview(project, index)}
                  <div className="flex items-end justify-between gap-3 px-1 pb-1 pt-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">{project.type}</p>
                      <h3 className="mt-1 text-lg font-bold text-slate-800">{project.name}</h3>
                    </div>
                    <span className="shrink-0 text-xs font-bold text-slate-500 transition group-hover:text-violet-700">{isMalay ? "Buka" : "Explore"} →</span>
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{isMalay ? "Klik kad untuk melihat dashboard projek" : "Click a card to open the project dashboard"}</p>
          </div>
        ) : (
          <div className="grid grid-cols-[minmax(0,1fr)_250px] gap-4">
            <article className={`project-detail-card group overflow-hidden rounded-3xl border p-5 shadow-sm ${projectTone[selectedProject ?? 0]}`}>
              {projectPreview(activeProject, selectedProject ?? 0, true)}
              <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{activeProject.type}</p>
                  <h3 className="mt-2 text-3xl font-bold text-slate-800">{activeProject.name}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-700">{isMalay ? activeProject.descriptionMs : activeProject.description}</p>
                </div>
                <button type="button" onClick={() => setSelectedProject(null)} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 transition hover:border-violet-400 hover:text-violet-700">{isMalay ? "Semua projek" : "All projects"}</button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {activeProject.tags.map((tag) => <span key={tag} className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-slate-700">{tag}</span>)}
              </div>
            </article>
            <aside className="rounded-3xl border border-slate-300 bg-slate-100/80 p-3">
              <p className="px-2 pb-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{isMalay ? "Projek lain" : "Other projects"}</p>
              <div className="space-y-2">
                {[...projects, ...projects].map((project, index) => {
                  const projectIndex = index % projects.length;
                  return <button key={`${project.name}-${index}`} type="button" onClick={() => setSelectedProject(projectIndex)} className={`group w-full rounded-2xl border p-2 text-left transition hover:-translate-y-0.5 hover:shadow-md ${projectIndex === selectedProject ? "border-violet-400 bg-white shadow-sm" : "border-transparent bg-white/60"}`}>
                    <div className="relative h-20 overflow-hidden rounded-xl border border-black/10 bg-slate-200">{project.image ? <Image src={project.image} alt="" fill sizes="250px" className="object-cover" /> : <div className="flex h-full items-end bg-gradient-to-br from-slate-200 to-slate-300 p-2"><span className="text-xs font-bold text-slate-700">{project.name}</span></div>}</div>
                    <div className="flex items-center justify-between gap-2 px-1 pt-2"><span className="truncate text-sm font-bold text-slate-800">{project.name}</span><span className="text-xs text-slate-500">{String(projectIndex + 1).padStart(2, "0")}</span></div>
                  </button>;
                })}
              </div>
            </aside>
          </div>
        )}
      </div>

      <div className="grid gap-3 lg:hidden">
        {projects.map((project, index) => (
          <article key={project.name} className={`project-detail-card overflow-hidden rounded-2xl border p-4 shadow-sm ${index === 0 ? "border-violet-300 bg-violet-50" : index === 1 ? "border-sky-300 bg-sky-50" : "border-orange-300 bg-orange-50"}`}>
            <div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-black/10 bg-slate-200">
              {project.image ? (
                <Image src={project.image} alt={project.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
              ) : (
                <div className={`flex h-full items-end p-4 ${index === 1 ? "bg-gradient-to-br from-sky-200 to-slate-300" : "bg-gradient-to-br from-orange-200 to-slate-300"}`}>
                  <span className="text-sm font-bold text-slate-800">{project.name}</span>
                </div>
              )}
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{project.type}</p>
            <h3 className="mt-2 text-xl font-bold text-slate-800">{project.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{isMalay ? project.descriptionMs : project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => <span key={tag} className="rounded-full bg-white/75 px-2.5 py-1 text-xs font-semibold text-slate-700">{tag}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
