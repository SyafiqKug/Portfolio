import React, { useEffect, useState } from "react";
import { Button } from "./button";
import { Languages, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import Image from "next/image";
import { LANGUAGE_EVENT, type LanguageMode } from "@/portfolio/language";

type ThemeMode = "light" | "dark" | "system";

const themeLabels: Record<ThemeMode, string> = {
  light: "Light",
  dark: "Night",
  system: "Follow PC",
};

const themeLabelsMs: Record<ThemeMode, string> = {
  light: "Cerah",
  dark: "Malam",
  system: "Ikut PC",
};

const themeIcons: Record<ThemeMode, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const languageLabels: Record<LanguageMode, string> = {
  en: "English",
  ms: "Bahasa",
};

const languageCodes: Record<LanguageMode, string> = {
  en: "EN",
  ms: "BM",
};

const Navbar: React.FC = () => {
  const [isClickedAboutMe, setIsClickedAboutMe] = useState(false);
  const [isClickedProject, setIsClickedProject] = useState(false);
  const [isClickedResume, setIsClickedResume] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
  const [isLanguageMenuOpen, setIsLanguageMenuOpen] = useState(false);
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [languageMode, setLanguageMode] = useState<LanguageMode>("en");

  const applyTheme = (mode: ThemeMode) => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = mode === "dark" || (mode === "system" && prefersDark);

    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    document.documentElement.classList.toggle("dark", isDark);
  };

  const handleThemeChange = (mode: ThemeMode) => {
    setThemeMode(mode);
    window.localStorage.setItem("portfolio-theme", mode);
    applyTheme(mode);
    setIsThemeMenuOpen(false);
  };

  const handleLanguageChange = (mode: LanguageMode) => {
    setLanguageMode(mode);
    window.localStorage.setItem("portfolio-language", mode);
    document.documentElement.lang = mode === "ms" ? "ms" : "en";
    window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: mode }));
    setIsLanguageMenuOpen(false);
  };

  useEffect(() => {
    const savedMode = window.localStorage.getItem("portfolio-theme") as ThemeMode | null;
    const initialMode: ThemeMode = savedMode && savedMode in themeLabels ? savedMode : "system";
    const savedLanguage = window.localStorage.getItem("portfolio-language") as LanguageMode | null;
    const initialLanguage: LanguageMode = savedLanguage === "ms" ? "ms" : "en";

    setThemeMode(initialMode);
    setLanguageMode(initialLanguage);
    document.documentElement.lang = initialLanguage === "ms" ? "ms" : "en";
    applyTheme(initialMode);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemThemeChange = () => {
      if (initialMode === "system" || window.localStorage.getItem("portfolio-theme") === "system") {
        applyTheme("system");
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  const handleScrollToHome = () => {
    const homeSection = document.getElementById("home");
    setIsMobileMenuOpen(false);

    if (homeSection) {
      homeSection.scrollIntoView({ behavior: "smooth" });
      setIsClickedAboutMe(false);
      setIsClickedProject(false);
    }
  };

  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    setIsMobileMenuOpen(false);

    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
      setIsClickedAboutMe(true);
      setIsClickedProject(false);
    }
  };

  const handleScrollToProjects = () => {
    const projectsSection = document.getElementById("projects");
    setIsMobileMenuOpen(false);

    if (projectsSection) {
      const scrollContainer = document.querySelector<HTMLElement>(".portfolio-content-scroll");
      if (scrollContainer) {
        scrollContainer.scrollTo({ top: projectsSection.offsetTop, behavior: "smooth" });
      } else {
        projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setIsClickedAboutMe(false);
      setIsClickedProject(true);
    }
  };

  const handleToDownloadResume = () => {
    setIsClickedResume(true);
    setIsMobileMenuOpen(false);

    const link = document.createElement("a");
    link.href = "/resume/Muhammad%20Syafiq%20Latest%20Resume%202026%20(C).pdf";
    link.setAttribute("download", "Muhammad_Syafiq_Resume_2026.pdf");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setIsClickedResume(false);
    }, 1000);
  };

  useEffect(() => {
    const aboutSection = document.getElementById("about");
    const projectsSection = document.getElementById("projects");
    const scrollContainer = document.querySelector<HTMLElement>(".portfolio-content-scroll");

    if (!aboutSection || !projectsSection || !scrollContainer) return;

    const updateActiveSection = () => {
      const marker = scrollContainer.getBoundingClientRect().top + scrollContainer.clientHeight * 0.28;
      const aboutRect = aboutSection.getBoundingClientRect();
      const projectsRect = projectsSection.getBoundingClientRect();
      const aboutActive = marker >= aboutRect.top && marker < aboutRect.bottom;
      const projectsActive = marker >= projectsRect.top && marker < projectsRect.bottom;

      setIsClickedAboutMe(aboutActive && !projectsActive);
      setIsClickedProject(projectsActive);
    };

    updateActiveSection();
    scrollContainer.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("scroll", updateActiveSection, { passive: true, capture: true });
    document.addEventListener("scroll", updateActiveSection, { passive: true, capture: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      scrollContainer.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("scroll", updateActiveSection, true);
      document.removeEventListener("scroll", updateActiveSection, true);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <div
      className={`${
        isClickedAboutMe
          ? "fixed bg-[#202020] shadow-md shadow-black/40"
          : "absolute bg-[#202020] shadow-md shadow-black/40"
      } portfolio-navbar top-0 left-0 z-50 w-full transition-all duration-300`}
    >
      <div className="flex w-full items-center justify-between px-6 py-2 sm:px-6 lg:px-10">
        {/* Logo / Name */}
        <button
          type="button"
          onClick={handleScrollToHome}
          className="flex items-center gap-2 bg-transparent p-0 text-left font-medium tracking-wider text-white hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white"
        >
          <span className="whitespace-nowrap text-lg sm:text-xl xl:text-xl">
            Syafiq RAez
          </span>
          <Image
            src={"/images/icon2.png"}
            width={100}
            height={100}
            alt="Profile"
            className="h-[clamp(1.8rem,18vw,2rem)] w-[clamp(1.8rem,18vw,2rem)] xl:h-[clamp(2.5rem,18vw,2rem)] xl:w-[clamp(2.5rem,18vw,2rem)] object-cover"
          />
        </button>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 lg:flex lg:gap-12">
          <div className="flex items-center gap-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsThemeMenuOpen((open) => !open);
                setIsLanguageMenuOpen(false);
              }}
              aria-haspopup="menu"
              aria-expanded={isThemeMenuOpen}
              aria-label={`Theme mode: ${themeLabels[themeMode]}`}
              title={themeLabels[themeMode]}
              className="theme-trigger flex h-8 w-8 items-center justify-center rounded-full border border-orange-300 bg-orange-300 text-slate-900 shadow-md shadow-orange-300/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200"
            >
              {React.createElement(themeIcons[themeMode], { size: 15, "aria-hidden": true })}
            </button>

            {isThemeMenuOpen && (
              <div role="menu" className="theme-menu absolute left-0 top-full z-50 mt-2 min-w-36 rounded-xl border border-slate-300 bg-white p-1 text-left shadow-xl">
                {(Object.keys(themeLabels) as ThemeMode[]).map((mode) => {
                  const Icon = themeIcons[mode];
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="menuitemradio"
                      aria-checked={themeMode === mode}
                      onClick={() => handleThemeChange(mode)}
                      className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                        themeMode === mode
                          ? "bg-orange-300 font-semibold text-slate-900"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Icon size={15} aria-hidden="true" />
                      {languageMode === "ms" ? themeLabelsMs[mode] : themeLabels[mode]}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setIsLanguageMenuOpen((open) => !open);
                setIsThemeMenuOpen(false);
              }}
              aria-haspopup="menu"
              aria-expanded={isLanguageMenuOpen}
              aria-pressed={isLanguageMenuOpen}
              aria-label={`Language: ${languageLabels[languageMode]}`}
              title={languageLabels[languageMode]}
              className="language-trigger flex h-8 w-8 items-center justify-center rounded-full border border-orange-300 bg-orange-300 text-xs font-bold text-slate-900 shadow-md shadow-orange-300/30 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200"
            >
              {languageMode === "en" ? "EN" : "BM"}
            </button>

            {isLanguageMenuOpen && (
              <div role="menu" className="language-menu absolute left-0 top-full z-50 mt-2 min-w-44 rounded-xl border border-slate-300 bg-white p-1 text-left shadow-xl">
                {(Object.keys(languageLabels) as LanguageMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="menuitemradio"
                    aria-checked={languageMode === mode}
                    onClick={() => handleLanguageChange(mode)}
                    className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition ${
                      languageMode === mode
                        ? "bg-orange-300 font-semibold text-slate-900"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="font-bold tracking-wide">{languageCodes[mode]}</span>
                    <span>{languageLabels[mode]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          </div>

          <button
            type="button"
            onClick={handleScrollToAbout}
            className={`bg-transparent p-0 text-base font-medium hover:bg-transparent focus:bg-transparent lg:text-sm ${
              isClickedAboutMe
                ? "font-bold text-orange-400 hover:text-orange-600 focus:text-orange-400"
                : "text-orange-700 hover:text-orange-600 focus:text-orange-400"
            }`}
          >
            {languageMode === "ms" ? "Tentang Saya" : "About Me"}
          </button>

          <button
            type="button"
            onClick={handleScrollToProjects}
            className={`bg-transparent p-0 text-base font-medium hover:bg-transparent focus:bg-transparent lg:text-sm ${
              isClickedProject
                ? "font-bold text-orange-400 hover:text-orange-600 focus:text-orange-400"
                : "text-orange-700 hover:text-orange-600 focus:text-orange-400"
            }`}
          >
            {languageMode === "ms" ? "Projek" : "Project"}
          </button>

          <button
            type="button"
            onClick={handleToDownloadResume}
            className={`bg-transparent p-0 text-base font-medium hover:bg-transparent focus:bg-transparent lg:text-sm ${
              isClickedResume
                ? "font-bold text-orange-400 hover:text-orange-600 focus:text-orange-400"
                : "text-orange-700 hover:text-orange-600 focus:text-orange-400"
            }`}
          >
            <span
              className={`transition-all duration-300 ${
                isClickedResume ? "animate-bounce text-orange-400" : ""
              }`}
            >
              Resume
            </span>
          </button>
        </div>

        {/* Mobile Burger Button */}
        <Button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="bg-transparent p-0 text-white hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white dark:bg-transparent dark:hover:bg-transparent dark:focus:bg-transparent lg:hidden"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </Button>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-black/50 backdrop-blur-md lg:hidden">
          {/* Top area */}
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={handleScrollToHome}
              className="flex flex-row items-center bg-transparent p-0 text-white hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white dark:bg-transparent dark:hover:bg-transparent dark:focus:bg-transparent lg:hidden gap-2"
            >
              <span className="whitespace-nowrap text-lg sm:text-xl xl:text-3xl">
                Syafiq RAez
              </span>
              <Image
                src={"/images/icon2.png"}
                width={100}
                height={100}
                alt="Profile"
                className="h-[clamp(1.8rem,18vw,2rem)] w-[clamp(1.8rem,18vw,2rem)] xl:h-[clamp(2.5rem,18vw,2rem)] xl:w-[clamp(2.5rem,18vw,2rem)] object-cover"
              />
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-white"
              aria-label="Close menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Menu items */}
          <div className="flex flex-1 flex-col items-center justify-center gap-8">
            <button
              onClick={handleScrollToAbout}
              className={`text-3xl font-semibold ${
                isClickedAboutMe ? "text-orange-400" : "text-white"
              }`}
            >
              {languageMode === "ms" ? "Tentang Saya" : "About Me"}
            </button>

            <button
              onClick={handleScrollToProjects}
              className={`text-3xl font-semibold ${
                isClickedProject ? "text-orange-400" : "text-white"
              }`}
            >
              {languageMode === "ms" ? "Projek" : "Project"}
            </button>

            <button
              onClick={handleToDownloadResume}
              className={`text-3xl font-semibold ${
                isClickedResume ? "text-orange-400" : "text-white"
              }`}
            >
              Resume
            </button>

            <div className="mt-2 flex flex-col items-center gap-2">
              <span className="text-sm uppercase tracking-[0.2em] text-orange-200">{languageMode === "ms" ? "Tema" : "Theme"}</span>
              <div className="flex flex-wrap justify-center gap-2">
                {(Object.keys(themeLabels) as ThemeMode[]).map((mode) => {
                  const Icon = themeIcons[mode];
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        handleThemeChange(mode);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${
                        themeMode === mode
                          ? "border-orange-300 bg-orange-300 text-slate-900"
                          : "border-white/40 text-white"
                      }`}
                    >
                      <Icon size={15} aria-hidden="true" />
                      {languageMode === "ms" ? themeLabelsMs[mode] : themeLabels[mode]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
