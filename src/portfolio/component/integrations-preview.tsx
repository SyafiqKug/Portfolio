import React, { useCallback, useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiArrowUpRight, FiClock, FiCode, FiGitCommit, FiRefreshCw } from "react-icons/fi";
import { useLanguageMode } from "@/portfolio/language";

type Repository = { name: string; language: string; color: string; stars: number };
type GitHubStatus = "loading" | "live" | "error";
type WakaTimeStatus = "loading" | "live" | "preview" | "error";
type WakaTimeData = {
  totalSeconds: number;
  languages: Array<{ name: string; percent: number }>;
  mostActiveProject: string;
};

const fallbackRepositories: Repository[] = [
  { name: "NAWABS", language: "TypeScript", color: "bg-sky-400", stars: 8 },
  { name: "EMR.ai", language: "JavaScript", color: "bg-amber-400", stars: 5 },
  { name: "EzDrive", language: "React", color: "bg-slate-400", stars: 3 },
];

export default function IntegrationsPreview() {
  const languageMode = useLanguageMode();
  const isMalay = languageMode === "ms";
  const [status, setStatus] = useState<GitHubStatus>("loading");
  const [wakatimeStatus, setWakatimeStatus] = useState<WakaTimeStatus>("loading");
  const [wakatimeData, setWakatimeData] = useState<WakaTimeData | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>(fallbackRepositories);
  const [repoCount, setRepoCount] = useState<number | null>(null);
  const [commitCount, setCommitCount] = useState<number | null>(null);
  const [starCount, setStarCount] = useState<number | null>(null);
  const [latestCommit, setLatestCommit] = useState("Loading GitHub activity...");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchGitHubActivity = useCallback(async () => {
    setStatus("loading");
    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [profileResponse, repositoriesResponse, eventsResponse] = await Promise.all([
        fetch("https://api.github.com/users/SyafiqKug", { headers }),
        fetch("https://api.github.com/users/SyafiqKug/repos?per_page=100&sort=updated", { headers }),
        fetch("https://api.github.com/users/SyafiqKug/events/public?per_page=30", { headers }),
      ]);
      if (!profileResponse.ok || !repositoriesResponse.ok || !eventsResponse.ok) throw new Error("GitHub API request failed");

      const profile = await profileResponse.json();
      const repos = await repositoriesResponse.json();
      const events = await eventsResponse.json();
      const pushEvents = events.filter((event: { type?: string }) => event.type === "PushEvent");
      const recentCommits = pushEvents.reduce(
        (total: number, event: { payload?: { commits?: unknown[] } }) => total + (event.payload?.commits?.length ?? 0),
        0,
      );
      const latestPush = pushEvents[0] as { repo?: { name?: string }; payload?: { commits?: Array<{ message?: string }> } } | undefined;
      const latestMessage = latestPush?.payload?.commits?.at(-1)?.message?.split("\n")[0];
      const languageColors: Record<string, string> = { TypeScript: "bg-sky-400", JavaScript: "bg-amber-400", CSS: "bg-slate-400" };

      setRepoCount(profile.public_repos);
      setCommitCount(recentCommits);
      setStarCount(repos.reduce((total: number, repo: { stargazers_count?: number }) => total + (repo.stargazers_count ?? 0), 0));
      setRepositories(repos.map((repo: { name: string; language?: string; stargazers_count?: number }) => ({
        name: repo.name,
        language: repo.language ?? "Other",
        color: languageColors[repo.language ?? ""] ?? "bg-slate-400",
        stars: repo.stargazers_count ?? 0,
      })));
      setLatestCommit(latestMessage ?? (latestPush?.repo?.name ? `Activity in ${latestPush.repo.name.split("/").pop()}` : "No recent public push"));
      setLastUpdated(new Date());
      setStatus("live");
    } catch {
      setStatus("error");
      setLatestCommit("GitHub API unavailable");
    }
  }, []);

  useEffect(() => { void fetchGitHubActivity(); }, [fetchGitHubActivity]);

  const fetchWakaTime = useCallback(async () => {
    setWakatimeStatus("loading");
    try {
      const response = await fetch("/api/wakatime");
      if (response.status === 503) {
        setWakatimeStatus("preview");
        return;
      }
      if (!response.ok) throw new Error("WakaTime API request failed");
      setWakatimeData((await response.json()) as WakaTimeData);
      setWakatimeStatus("live");
    } catch {
      setWakatimeStatus("error");
    }
  }, []);

  useEffect(() => { void fetchWakaTime(); }, [fetchWakaTime]);

  const formatCodingTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes.toString().padStart(2, "0")}m`;
  };
  const wakatimeLanguages = wakatimeData?.languages ?? [
    { name: "TypeScript", percent: 42 },
    { name: "JavaScript", percent: 31 },
    { name: "CSS", percent: 17 },
  ];
  const wakatimeColors = ["bg-sky-500", "bg-amber-400", "bg-emerald-500"];

  const updatedLabel = lastUpdated
    ? `${isMalay ? "Dikemas kini" : "Updated"} ${lastUpdated.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
    : (isMalay ? "Sedang menyemak" : "Checking now");
  const displayedLatestCommit = latestCommit === "Loading GitHub activity..."
    ? (isMalay ? "Memuatkan aktiviti GitHub..." : latestCommit)
    : latestCommit === "GitHub API unavailable"
      ? (isMalay ? "API GitHub tidak tersedia" : latestCommit)
      : latestCommit === "No recent public push"
        ? (isMalay ? "Tiada push awam terkini" : latestCommit)
        : latestCommit;

  return (
    <section className="developer-activity w-full max-w-none rounded-2xl border border-slate-300 bg-gradient-to-br from-sky-50 via-white to-orange-50 p-4 text-slate-800 shadow-lg sm:p-6">
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-2"><p className="text-xs font-bold uppercase tracking-[0.25em] text-orange-600">{isMalay ? "Profil langsung" : "Live profile"}</p><span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300 bg-orange-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-orange-700"><span className={`h-1.5 w-1.5 rounded-full ${status === "live" ? "animate-pulse bg-emerald-500" : status === "error" ? "bg-red-500" : "bg-amber-400"}`} />{status === "live" ? (isMalay ? "API langsung" : "Live API") : status === "error" ? (isMalay ? "Luar talian" : "Offline") : (isMalay ? "Menyegerak" : "Syncing")}</span></div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">{isMalay ? "Aktiviti pembangun" : "Developer activity"}</h1>
          <p className="mt-1 text-sm text-slate-500">{isMalay ? "Integrasi ringkas untuk GitHub dan WakaTime." : "A compact integration block for GitHub and WakaTime."}</p>
          <p className="mt-1 text-xs text-slate-400">{updatedLabel} · {isMalay ? "Boleh disahkan melalui GitHub API" : "GitHub API is publicly verifiable"}</p>
        </div>
        <a href="https://github.com/SyafiqKug" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 self-start rounded-full border border-slate-400 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-orange-500 hover:text-orange-600 sm:self-auto">{isMalay ? "Lihat GitHub" : "View GitHub"} <FiArrowUpRight aria-hidden="true" /></a>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-2xl border border-violet-300 bg-violet-50 p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-800 text-2xl text-white"><FaGithub aria-hidden="true" /></div><div><p className="text-xs uppercase tracking-[0.18em] text-slate-500">GitHub API</p><h2 className="font-bold text-slate-800">SyafiqKug</h2></div></div><span className="inline-flex items-center gap-2 rounded-full bg-violet-200 px-3 py-1 text-xs font-semibold text-violet-700"><span className="h-2 w-2 animate-pulse rounded-full bg-violet-500" />{status === "live" ? (isMalay ? "Langsung dari GitHub" : "Live from GitHub") : status === "error" ? (isMalay ? "Guna data terakhir" : "Using last snapshot") : (isMalay ? "Menyambung" : "Connecting")}</span></div>
          <div className="mt-6 grid grid-cols-3 gap-2 border-y border-slate-200 py-4 text-center"><div><p className="text-xl font-bold text-slate-800">{repoCount ?? "—"}</p><p className="text-xs text-slate-500">{isMalay ? "Repositori" : "Repositories"}</p></div><div><p className="text-xl font-bold text-slate-800">{commitCount ?? "—"}</p><p className="text-xs text-slate-500">{isMalay ? "Komit terkini" : "Recent commits"}</p></div><div><p className="text-xl font-bold text-slate-800">{starCount ?? "—"}</p><p className="text-xs text-slate-500">{isMalay ? "Bintang" : "Stars"}</p></div></div>
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><FiGitCommit aria-hidden="true" className="text-violet-600" />{isMalay ? "Aktiviti terkini" : "Latest activity"} <span className="truncate font-semibold text-slate-700">{displayedLatestCommit}</span><button type="button" onClick={() => void fetchGitHubActivity()} disabled={status === "loading"} aria-label={isMalay ? "Muat semula data GitHub" : "Refresh GitHub data"} title={isMalay ? "Muat semula data GitHub" : "Refresh GitHub data"} className="ml-auto rounded-full p-1 text-violet-600 transition hover:bg-violet-200 disabled:animate-spin disabled:opacity-60"><FiRefreshCw aria-hidden="true" /></button></div>
          <div className="mt-4 max-h-64 space-y-2 overflow-y-auto pr-1">{repositories.map((repository) => <div key={repository.name} className="repository-row flex items-center justify-between rounded-2xl bg-violet-200 px-4 py-3 text-left"><div className="flex min-w-0 items-center gap-3 text-left"><span className={`h-2.5 w-2.5 shrink-0 rounded-full ${repository.color}`} /><span className="truncate text-sm font-semibold text-slate-800">{repository.name}</span><span className="hidden text-xs text-slate-700 sm:inline">{repository.language}</span></div><span className="shrink-0 text-xs text-slate-700">★ {repository.stars}</span></div>)}</div>
        </article>

        <article className="rounded-2xl border border-slate-300 bg-sky-50 p-5 shadow-sm"><div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange-300 text-2xl text-slate-800"><FiClock aria-hidden="true" /></div><div><p className="text-xs uppercase tracking-[0.18em] text-slate-500">WakaTime · {wakatimeStatus === "live" ? (isMalay ? "API langsung" : "LIVE API") : (isMalay ? "Pratonton" : "Preview")}</p><h2 className="font-bold text-slate-800">{wakatimeStatus === "live" ? (isMalay ? "Minggu ini" : "This week") : (isMalay ? "Minggu contoh" : "Sample week")}</h2></div></div><FiCode aria-hidden="true" className="text-slate-400" /></div><div className="mt-7"><p className="text-4xl font-bold tracking-tight text-slate-800">{wakatimeData ? formatCodingTime(wakatimeData.totalSeconds) : "18h 42m"}</p><p className="mt-1 text-sm text-slate-400">{wakatimeStatus === "live" ? (isMalay ? "Masa pengekodan langsung daripada WakaTime" : "Live coding time from WakaTime") : (isMalay ? "Tambah kunci API WakaTime untuk data masa sebenar" : "Add a WakaTime API key for real coding data")}</p></div><div className="mt-6 space-y-4">{wakatimeLanguages.map((language, index) => <div key={language.name}><div className="mb-2 flex justify-between text-xs"><span className="font-semibold text-slate-700">{language.name}</span><span className="text-slate-500">{language.percent}%</span></div><div className="h-2 rounded-full bg-slate-200"><div className={`h-2 rounded-full ${wakatimeColors[index] ?? "bg-slate-500"}`} style={{ width: `${language.percent}%` }} /></div></div>)}</div><div className="mt-7 flex items-center justify-between rounded-2xl border border-slate-300 bg-white/70 px-4 py-3 text-xs"><span className="text-slate-500">{isMalay ? "Projek paling aktif" : "Most active project"}</span><span className="font-semibold text-orange-600">{wakatimeData?.mostActiveProject ?? "Portfolio"}</span></div></article>
      </div>
    </section>
  );
}
