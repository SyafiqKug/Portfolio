import Image from "next/image";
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

      <div className="grid gap-3 lg:grid-cols-3">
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
