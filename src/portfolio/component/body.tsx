import React, { useEffect, useState } from "react";
import Image from "next/image";
import { IoLogoLinkedin } from "react-icons/io";
import {
  IoCodeSlashOutline,
  IoColorPaletteOutline,
  IoImagesOutline,
  IoLocationSharp,
  IoMailOpenOutline,
  IoPeopleOutline,
  IoPersonCircle,
  IoPhonePortraitOutline,
} from "react-icons/io5";
import { FaGithub } from "react-icons/fa";
import { RiSpeakFill } from "react-icons/ri";
import SkillCloud from "@/component/skill";
import IntegrationsPreview from "@/portfolio/component/integrations-preview";
import { useLanguageMode } from "@/portfolio/language";

const Body: React.FC = () => {
  const languageMode = useLanguageMode();
  const isMalay = languageMode === "ms";
  const images = [
    "/images/saya1.jpg",
    "/images/saya2.jpg",
    "/images/saya3.jpg",
    "/images/saya4.jpg",
    "/images/saya5.jpg",
  ];

  const currentIdentityImages = [
    {
      src: "/projectImage/nawabs1.1.png",
      title: "NAWABS – Management System",
    },
    {
      src: "/projectImage/nawabs2.png",
      title: "NAWABS – Management System",
    },
    {
      src: "/projectImage/nawabs3.png",
      title: "NAWABS – Management System",
    },
  ];

  const transitionIdentityImages = [
    {
      src: "/projectImage/emr.png",
      title: "EMR.ai – Healthcare System",
    },
    {
      src: "/projectImage/ezdrive.png",
      title: "EzDrive – Driving School System",
    },
  ];

  const transitionImages = [
    { src: "/archimage/archimage1.jpg", title: "" },
    { src: "/archimage/archimage2.jpg", title: "" },
    { src: "/archimage/archimage3.jpg", title: "" },
    { src: "/archimage/archimage4.jpg", title: "" },
    { src: "/archimage/archimage5.jpg", title: "" },
    { src: "/archimage/archimage6.jpg", title: "" },
    { src: "/archimage/archimage7.jpg", title: "" },
    { src: "/archimage/archimage8.1.jpg", title: "" },
    { src: "/archimage/archimage8.jpg", title: "" },
    { src: "/archimage/archimage9.jpg", title: "" },
    { src: "/archimage/archimage10.jpg", title: "" },
    { src: "/archimage/archimage11.jpg", title: "" },
    { src: "/archimage/archimage12.jpg", title: "" },
    { src: "/archimage/archimage13.jpg", title: "" },
    { src: "/archimage/archimage14.jpg", title: "" },
    { src: "/archimage/archimage15.jpg", title: "" },
    { src: "/archimage/archimage16.jpg", title: "" },
    { src: "/archimage/archimage17.jpg", title: "" },
    { src: "/archimage/archimage18.jpg", title: "" },
  ];

  const [currentImage, setCurrentImage] = useState(0);

  const [copied, setCopied] = useState(false);
  const [aboutMe, setAboutMe] = useState(true);
  const [transitionIndex, setTransitionIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const email = "syafiqrazak669@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleClick = (buttonName: string) => {
    if (buttonName === "aboutMe") {
      setAboutMe(true);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images.length]);

  useEffect(() => {
    if (isPaused || transitionImages.length <= 1) return;

    const interval = setInterval(() => {
      setTransitionIndex((prev) => (prev + 1) % transitionImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused, transitionImages.length]);

  return (
    <div className="h-full w-full overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory">
      <section
        id="home"
        className="relative snap-center min-h-screen w-full overflow-hidden bg-hero bg-cover bg-[position:70%_center] bg-no-repeat text-orange-200 sm:bg-[position:80%_center] md:bg-center"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/65 md:bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 flex min-h-screen w-full flex-col justify-end px-4 pb-10 pt-24 sm:px-6 md:px-10 lg:pb-40 xl:pb-24">
          <div className="flex w-full max-w-6xl flex-col justify-end bg-gradient-to-r from-amber-600 via-amber-300 to-amber-100 bg-clip-text text-transparent">
            <div className="text-2xl font-semibold leading-none sm:text-3xl xl:text-5xl">
              Hello!
            </div>

            <div className="text-xl font-bold leading-none sm:text-2xl md:text-4xl">
              I&apos;m
            </div>

            <div className="mt-2 flex w-fit max-w-full flex-col font-extrabold tracking-tighter text-left leading-none">
              <div className="flex items-baseline leading-none tracking-wider">
                <div className="text-[clamp(5.2rem,36vw,9rem)] leading-none sm:text-[clamp(6rem,18vw,14rem)] md:text-[clamp(7rem,16vw,18rem)] lg:text-[clamp(8rem,15vw,22rem)]">
                  S
                </div>

                <div className="text-[clamp(4.2rem,22vw,7rem)] leading-none tracking-normal sm:text-[clamp(5rem,13vw,9rem)] md:text-[clamp(6rem,10vw,11rem)] lg:text-[clamp(7rem,9vw,13rem)]">
                  yafiq
                </div>
              </div>

              <div className="mt-[-0.1rem] flex w-full justify-end text-[clamp(2rem,10vw,3.5rem)] font-extrabold leading-none sm:mt-[-1rem] sm:text-[clamp(2rem,5vw,4rem)] md:text-[clamp(2rem,4vw,4.5rem)]">
                RAez
              </div>
            </div>

            <div className="mt-4 max-w-[95%] text-base font-semibold leading-tight tracking-wider text-white sm:max-w-2xl sm:text-sm md:max-w-4xl md:text-base md:tracking-wider xl:max-w-6xl">
              {isMalay ? "Ini ialah resume dan portfolio peribadi saya yang memaparkan perjalanan saya sebagai Pembangun Fullstack dan Pereka UI/UX. Ia mengetengahkan latar belakang, kemahiran teknikal dan projek terpilih, serta minat saya membina pengalaman digital yang moden, cekap dan berpusatkan pengguna." : <>This is my personal resume and portfolio, showcasing my journey as a Fullstack Developer and UI/UX Designer. It highlights my background, technical skills, and selected projects, reflecting my passion for building modern, efficient, and user-centered digital experiences.</>}
            </div>
          </div>
        </div>
      </section>
      <section
        id="about"
        className="min-h-screen w-full snap-start flex flex-col overflow-x-hidden md:h-dvh md:min-h-0 md:flex-row md:overflow-hidden"
      >
        <div className="w-full md:w-1/4 flex flex-col items-center justify-start bg-sky-100 box-border gap-1 xl:gap-5 py-5 pt-16 sm:pt-20 md:h-full md:min-h-0 md:overflow-hidden md:pb-10">
          {/* Picture area */}
          <div className="relative flex flex-col items-center justify-center rounded-full overflow-hidden shadow-md shadow-gray-900">
            <Image
              src={images[currentImage]}
              width={400}
              height={400}
              alt="Profile"
              className="h-[clamp(8rem,32vw,10rem)] w-[clamp(8rem,32vw,10rem)] xl:h-[clamp(5rem,20vw,13rem)] xl:w-[clamp(5rem,20vw,13rem)] object-cover"
            />
            {/* Radio-style buttons */}
            <div className="absolute bottom-5 flex items-center gap-3">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  className={`h-[clamp(0.4rem,1vw,0.7rem)] w-[clamp(0.4rem,1vw,0.7rem)] rounded-full border transition-all duration-300 ${
                    currentImage === index
                      ? "bg-sky-300 border-sky-500 scale-110 shadow-sm shadow-gray-900"
                      : "bg-white border-gray-400 hover:bg-sky-200 shadow-sm shadow-gray-500 "
                  }`}
                />
              ))}
            </div>
          </div>
          {/* Detail area */}
          <div className="w-full flex flex-col sm:flex-row md:flex-col pl-3 md:pl-5 gap-5 xl:gap-5">
            <div className="w-full sm:w-1/2 md:w-full flex flex-col gap-5 xl:gap-5">
              {/* Contact area */}
              <div className="w-full md:">
                <div className="text-[clamp(0.5rem,5vw,1.2rem)] font-bold tracking-tight uppercase leading-5 text-slate-700">
                  {isMalay ? "Hubungi" : "Contact"}
                </div>

                <div className="h-[3px] w-full bg-slate-700 rounded-l-full" />

                <div className="mt-1 xl:mt-3 space-y-1 text-[14px]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white">
                      <IoLocationSharp className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                    </div>
                    <span className="text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest">
                      Kajang, Selangor
                    </span>
                  </div>

                  <div className="w-full flex items-center justify-between gap-3 pr-5">
                    {/* Email Link */}
                    <a
                      href="mailto:syafiqrazak669@gmail.com?subject=Contact%20from%20Portfolio&body=Hello%20Syafiq,%20I%20would%20like%20to%20connect%20with%20you."
                      className="flex items-center gap-2 group transition-all duration-300 hover:opacity-80 cursor-pointer"
                      aria-label="Send email to Syafiq"
                    >
                      <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white transition-all duration-300 group-hover:bg-slate-600">
                        <IoMailOpenOutline className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                      </div>

                      <span className="text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest underline-offset-4 group-hover:underline">
                        {email}
                      </span>
                    </a>

                    {/* Copy Button */}
                    <button
                      onClick={handleCopy}
                      className="text-xs px-2 py-1 rounded-md bg-slate-700 text-white hover:bg-slate-600 transition"
                    >
                      {copied ? "Copied!" : "Copy"}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 group transition-all duration-300 hover:opacity-80 cursor-pointer">
                    <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white transition-all duration-300 group-hover:bg-slate-600">
                      <IoLogoLinkedin className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                    </div>
                    <a
                      href="https://linkedin.com/in/syafiq-razak-088a2912a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest group"
                    >
                      syafiq-razak-088a2912a/
                    </a>
                  </div>

                  <div className="flex items-center gap-2 group transition-all duration-300 hover:opacity-80 cursor-pointer">
                    <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white transition-all duration-300 group-hover:bg-slate-600">
                      <FaGithub className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                    </div>
                    <a
                      href="https://github.com/SyafiqKug"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest"
                    >
                      github.com/SyafiqKug
                    </a>
                  </div>
                </div>
              </div>
              {/* Language area */}
              <div className="w-full md:">
                <div className="text-[clamp(0.5rem,5vw,1.2rem)] font-bold tracking-tight uppercase leading-5 text-slate-700">
                  {isMalay ? "Bahasa" : "Language"}
                </div>

                <div className="h-[3px] w-full bg-slate-700 rounded-l-full" />

                <div className="mt-1 xl:mt-3 space-y-1 text-[14px]">
                  <div className="flex items-center gap-2">
                    <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white">
                      <RiSpeakFill className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                    </div>
                    <span className="text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest">
                      {isMalay ? "Inggeris – Pertengahan" : "English – Intermediate"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex h-[clamp(0.5rem,5vw,1.6rem)] w-[clamp(0.5rem,5vw,1.6rem)] items-center justify-center rounded-full border border-slate-500 bg-slate-700 text-white">
                      <RiSpeakFill className="h-[clamp(0.5rem,5vw,1rem)] w-[clamp(0.5rem,5vw,1rem)]" />
                    </div>
                    <span className="text-[clamp(0.8rem,5vw,1rem)] font-medium tracking-tighter xl:tracking-widest">
                      {isMalay ? "Bahasa Melayu – Asli" : "Bahasa Melayu – Native"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Skill area */}
            <div className="w-full sm:w-1/2 sm:pl-5 md:w-full md:pl-0">
              <div className="text-[clamp(0.5rem,5vw,1.2rem)] font-bold tracking-tight uppercase leading-5 text-slate-700">
                {isMalay ? "Kemahiran / Alat" : "Skill / Tools"}
              </div>

              <div className="h-[3px] w-full bg-slate-700 rounded-l-full" />

              <div className="space-y-1 text-[14px] pr-5 mt-1 xl:mt-3">
                <SkillCloud />
              </div>
            </div>
          </div>
        </div>

        <div className="relative w-full md:w-3/4 flex flex-col items-center justify-start p-2 px-5 pt-5 md:h-full md:min-h-0 md:pt-20 md:pb-10 md:overflow-hidden">
          <div className="absolute w-full flex flex-row items-center justify-center md:items-center md:justify-start px-10 z-20 ">
            <button
              onClick={() => handleClick("aboutMe")}
              name="aboutMe"
              className={`${aboutMe ? "bg-sky-900 text-orange-400 font-semibold" : "bg-sky-300 font-semibold"} hover:bg-sky-500 hover:text-black flex flex-row items-center justify-center py-1 px-3 rounded-full border-2 border-slate-700 gap-2`}
            >
              <IoPersonCircle className="h-5 md:h-6 w-5 md:w-6" />
              <div>{isMalay ? "Tentang Saya" : "About Me"}</div>
            </button>
          </div>
          <div className="mt-4 w-full min-h-0 md:flex-1 overflow-hidden rounded-lg border-2 border-slate-700" >
            <div data-portfolio-surface className="h-full min-h-0 w-full overflow-y-auto overflow-x-hidden overscroll-contain bg-[#ececec]" >
              <div data-portfolio-surface className="w-full flex flex-col p-1 md:p-2 md:pt-6 gap-2 bg-[#ececec]">
                {/* Title */}
                <div className="rounded-2xl border border-slate-300 bg-white px-5 py-5 shadow-sm">
                  <h2 className="text-[calc(5vh-5px)] font-bold tracking-wider text-slate-800">
                    {isMalay ? "Mereka Bentuk Melangkaui Skrin" : "Designing Beyond the Screen"}
                  </h2>
                  <p className="mt-2 w-full leading-tight text-slate-600 text-[calc(2.8vh-5px)]">
                    {isMalay ? "Daripada seni bina kepada sistem digital, perjalanan saya sentiasa berakar pada struktur, kebolehgunaan dan cara manusia mengalami sesuatu yang dibina di sekeliling mereka." : <>From architecture to digital systems, my journey has always been rooted in structure, usability, and how people experience what is built around them, shaping the way I approach both design and development today.</>}
                  </p>
                </div>

                {/* Core Highlights */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
                  <div className="highlight-design rounded-2xl border border-sky-200 bg-sky-50 px-4 py-4 shadow-sm">
                    <div className="w-full flex flex-row items-center justify-between">
                      <div className=" text-[calc(2.5vh-5px)] tracking-tight font-bold text-slate-800">
                        {isMalay ? "Pemikiran Reka Bentuk" : "Design Thinking"}
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700 border border-sky-500">
                        <IoColorPaletteOutline className="h-[calc(4vh-5px)] w-[calc(4vh-5px)] p-1" />
                      </div>
                    </div>
                    <p className="mt-1 text-[calc(2.2vh-5px)] leading-snug text-slate-600">
                      {isMalay ? "Asas yang kukuh dalam struktur, aliran dan reka bentuk berpusatkan pengguna untuk pengalaman yang intuitif dan jelas." : <>Strong foundation in structure, flow, and user-centered design, focused on intuitive and clear user experiences.</>}
                    </p>
                  </div>

                  <div className="highlight-fullstack rounded-2xl border border-orange-200 bg-orange-50 px-4 py-4 shadow-sm">
                    <div className="w-full flex flex-row items-center justify-between">
                      <div className=" text-[calc(2.5vh-5px)] tracking-tight font-bold text-slate-800">
                        {isMalay ? "Pembangunan Fullstack" : "Fullstack Development"}
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600 border border-orange-400">
                        <IoCodeSlashOutline className="h-[calc(4vh-5px)] w-[calc(4vh-5px)] p-1" />
                      </div>
                    </div>
                    <p className="mt-1 text-[calc(2.2vh-5px)] leading-snug text-slate-600">
                      {isMalay ? "Membina sistem praktikal dan berskala menggunakan teknologi web moden, dengan fokus pada prestasi dan kebolehgunaan." : <>Building practical and scalable systems with modern web technologies, focused on performance and usability.</>}
                    </p>
                  </div>

                  <div className="highlight-uiux rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-4 shadow-sm">
                    <div className="w-full flex flex-row items-center justify-between">
                      <div className=" text-[calc(2.5vh-5px)] tracking-tight font-bold text-slate-800">
                        {isMalay ? "Fokus UI/UX" : "UI/UX Focus"}
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-500">
                        <IoPhonePortraitOutline className="h-[calc(4vh-5px)] w-[calc(4vh-5px)] p-1" />
                      </div>
                    </div>
                    <p className="mt-1 text-[calc(2.2vh-5px)] leading-snug text-slate-600">
                      {isMalay ? "Menjadikan aliran kerja kompleks lebih jelas, responsif dan mudah digunakan untuk interaksi pengguna yang lebih baik." : <>Turning complex workflows into clear, responsive, and usable experiences for better user interaction.</>}
                    </p>
                  </div>

                  <div className="highlight-leadership rounded-2xl border border-violet-200 bg-violet-50 px-4 py-4 shadow-sm">
                    <div className="w-full flex flex-row items-center justify-between">
                      <div className=" text-[calc(2.5vh-5px)] tracking-tight font-bold text-slate-800">
                        {isMalay ? "Kepimpinan" : "Leadership"}
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700 border border-violet-500">
                        <IoPeopleOutline className="h-[calc(4vh-5px)] w-[calc(4vh-5px)] p-1" />
                      </div>
                    </div>
                    <p className="mt-1 text-[calc(2.2vh-5px)] leading-snug text-slate-600">
                      {isMalay ? "Membimbing pembangun junior sambil bekerja secara langsung dengan pelanggan dan keperluan projek." : <>Leading junior developers while working directly with clients and project needs.</>}
                    </p>
                  </div>
                </div>

                <IntegrationsPreview />

                {/* Section 1 */}
                <div className="flex flex-col gap-2 lg:flex-row">
                  {/* Text */}
                  <div className="w-full sm:w-1/3 md:w-1/4 rounded-2xl border border-slate-300 bg-white px-5 py-5 shadow-sm">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                      {isMalay ? "Semasa" : "Present"}
                    </p>
                    <h3 className="mb-3 text-[calc(3.5vh-5px)]  font-bold text-slate-800">
                      {isMalay ? "Identiti Semasa" : "Current Identity"}
                    </h3>
                    <p className="text-[calc(2.5vh-5px)] leading-snug text-slate-700">
                      {isMalay ? "Saya ialah Pembangun Fullstack dengan minda berteraskan reka bentuk. Saya membina sistem yang intuitif, berskala dan praktikal untuk pengguna sebenar, dengan menggabungkan pembangunan dan pemikiran UI/UX. Matlamat saya adalah menghasilkan penyelesaian yang tersusun, boleh dipercayai dan berguna dalam kehidupan seharian." : <>I am a Fullstack Developer with a design driven mindset,
                      focused on building systems that are intuitive, scalable,
                      and practical for real users. I combine development with
                      UI/UX thinking to ensure that every solution is not only
                      functional, but also clear, responsive, and easy to use
                      across different devices. With experience in real world
                      systems such as healthcare platforms and management
                      systems, I focus on creating applications that balance
                      technical performance with user experience. My goal is to
                      deliver solutions that are structured, reliable, and
                      genuinely useful in everyday use.</>}
                    </p>
                  </div>

                  {/* Transition Picture 1 */}
                  <div className="w-full sm:w-2/3 md:w-3/4 rounded-2xl border border-slate-300 bg-white overflow-hidden shadow-sm">
                    <div
                      className="relative w-full min-h-full overflow-hidden rounded-xl bg-slate-100"
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                    >
                      {currentIdentityImages &&
                      currentIdentityImages.length > 0 ? (
                        <>
                          {currentIdentityImages.map((item, index) => (
                            <Image
                              key={`${item.src}-${index}`}
                              src={item.src}
                              alt={item.title}
                              fill
                              sizes="100vw"
                              className={`absolute inset-0 object-cover transition-opacity duration-700 ${
                                index === transitionIndex
                                  ? "opacity-100 animate-zoomSlow"
                                  : "opacity-0"
                              }`}
                            />
                          ))}

                          <div className="absolute bottom-4 right-4 z-10 max-w-[75%] rounded-xl bg-black/50 px-4 py-2 text-right backdrop-blur-sm">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                              {isMalay ? "Projek" : "Project"}
                            </p>
                            <h4 className="text-sm font-bold text-white md:text-base">
                              {currentIdentityImages[transitionIndex]?.title}
                            </h4>
                          </div>

                          {currentIdentityImages.length > 1 && (
                            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm">
                              {currentIdentityImages.map((_, index) => (
                                <button
                                  key={index}
                                  type="button"
                                  onClick={() => setTransitionIndex(index)}
                                  aria-label={isMalay ? `Pergi ke imej peralihan ${index + 1}` : `Go to transition image ${index + 1}`}
                                  className={`h-2 rounded-full transition-all ${
                                    transitionIndex === index
                                      ? "w-5 bg-white"
                                      : "w-2 bg-white/60 hover:bg-white/80"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-center text-slate-500">
                          <IoImagesOutline className="mb-3 h-9 w-9" />
                          <p className="text-sm font-semibold">
                            {isMalay ? "Imej Peralihan 1" : "Transition Picture 1"}
                          </p>
                          <p className="mt-1 max-w-xs text-xs leading-6">
                            {isMalay ? "Letakkan potret, ruang kerja, pratonton UI atau visual peribadi anda di sini." : "Place your portrait, workspace, UI preview, or personal visual here."}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 2 */}
                {/* <div className="rounded-2xl border border-slate-300 bg-white px-5 py-5 shadow-sm">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                    {isMalay ? "Asas" : "Foundation"}
                  </p>
                  <h3 className="mb-3 text-[calc(3.5vh-5px)] font-bold text-slate-800">
                    {isMalay ? "Latar Belakang Sebelum IT" : "Background Before IT"}
                  </h3>
                  <p className="text-[calc(2.5vh-5px)] leading-snug text-slate-700">
                    Before moving into software, my background was in
                    architecture, interior, and design. That experience shaped
                    how I think about structure, clarity, and how people move
                    through an experience. It taught me that every element
                    should serve a purpose, and that good design is not only
                    about appearance, but also about how naturally something
                    works for the user. Today, I carry the same mindset into
                    software development, focusing on building systems that are
                    structured, intuitive, and meaningful for real users. I pay
                    attention to how users interact with each part of a system,
                    ensuring the experience feels clear, consistent, and easy to
                    navigate across different platforms.
                  </p>
                </div> */}

                {/* Section 2 */}
                <div className="w-full flex flex-col lg:flex-row gap-2">
                  {/* Transition Picture 2 */}
                  <div className="w-full sm:w-2/3 md:w-1/2 rounded-2xl border border-slate-300 bg-white overflow-hidden shadow-smz-0">
                    <div
                      className="relative w-full min-h-full overflow-hidden rounded-xl bg-slate-100"
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                    >
                      {transitionImages && transitionImages.length > 0 ? (
                        <>
                          {transitionImages.map((item, index) => (
                            <Image
                              key={`${item.src}-${index}`}
                              src={item.src}
                              alt={item.title}
                              fill
                              sizes="100vw"
                              className={`absolute inset-0 object-cover transition-opacity duration-700 ${
                                index === transitionIndex
                                  ? "opacity-100 animate-zoomSlow"
                                  : "opacity-0"
                              }`}
                            />
                          ))}

                          <div className="absolute bottom-4 right-4 z-10 max-w-[75%] rounded-xl bg-black/50 px-4 py-2 text-right backdrop-blur-sm">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                              {isMalay ? "Projek" : "Project"}
                            </p>
                            <h4 className="text-sm font-bold text-white md:text-base">
                              {transitionImages[transitionIndex]?.title}
                            </h4>
                          </div>

                          {transitionImages.length > 1 && (
                            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm">
                              {transitionImages.map((_, index) => (
                                <button
                                  key={index}
                                  type="button"
                                  onClick={() => setTransitionIndex(index)}
                                  aria-label={isMalay ? `Pergi ke imej peralihan ${index + 1}` : `Go to transition image ${index + 1}`}
                                  className={`h-2 rounded-full transition-all ${
                                    transitionIndex === index
                                      ? "w-5 bg-white"
                                      : "w-2 bg-white/60 hover:bg-white/80"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-center text-slate-500">
                          <IoImagesOutline className="mb-3 h-9 w-9" />
                          <p className="text-sm font-semibold">
                            {isMalay ? "Imej Peralihan 2" : "Transition Picture 2"}
                          </p>
                          <p className="mt-1 max-w-xs text-xs leading-6">
                            {isMalay ? "Letakkan visual peralihan seni bina, Photoshop, pengekodan atau projek anda di sini." : "Place your architecture, Photoshop, coding, or project transition visual here."}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Text */}
                  <div className="w-full sm:w-1/3 md:w-1/2 rounded-2xl border border-slate-300 bg-white px-5 py-5 shadow-sm">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                      {isMalay ? "Asas" : "Foundation"}
                    </p>
                    <h3 className="mb-3 text-[calc(3.5vh-5px)] font-bold text-slate-800">
                      {isMalay ? "Latar Belakang Sebelum IT" : "Background Before IT"}
                    </h3>
                    <p className="text-[calc(2.5vh-5px)] leading-snug text-slate-700">
                      {isMalay ? "Sebelum memasuki bidang perisian, latar belakang saya ialah seni bina, dalaman dan reka bentuk. Pengalaman itu membentuk cara saya berfikir tentang struktur, kejelasan dan cara pengguna bergerak dalam sesuatu pengalaman. Hari ini, saya membawa pemikiran yang sama ke dalam pembangunan perisian untuk membina sistem yang tersusun, intuitif dan bermakna." : <>Before moving into software, my background was in
                      architecture, interior, and design. That experience shaped
                      how I think about structure, clarity, and how people move
                      through an experience. It taught me that every element
                      should serve a purpose, and that good design is not only
                      about appearance, but also about how naturally something
                      works for the user. Today, I carry the same mindset into
                      software development, focusing on building systems that
                      are structured, intuitive, and meaningful for real users.
                      I pay attention to how users interact with each part of a
                      system, ensuring the experience feels clear, consistent,
                      and easy to navigate across different platforms.</>}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 lg:flex-row">
                  {/* Text */}
                  <div className="w-full sm:w-1/3 md:w-1/4 rounded-2xl border border-slate-300 bg-white px-5 py-5 shadow-sm">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">
                      {isMalay ? "Peralihan" : "Transition"}
                    </p>
                    <h3 className="mb-3 text-[calc(3.5vh-5px)]  font-bold text-slate-800">
                      {isMalay ? "Daripada Pemikiran Reka Bentuk kepada Sistem Digital" : "From Design Thinking to Digital Systems"}
                    </h3>
                    <p className="text-[calc(2.5vh-5px)] leading-snug text-slate-700">
                      {isMalay ? "Lama-kelamaan, pemikiran reka bentuk saya berkembang kepada kerja digital. Saya menggunakan prinsip struktur dan aliran pengguna dalam antara muka, reka bentuk sistem dan pembangunan fullstack untuk menghasilkan penyelesaian yang jelas, praktikal dan berfokuskan pengguna." : <>Over time, my design thinking naturally evolved into
                      digital work, where I began applying principles of
                      structure and user flow into interfaces, system design,
                      and fullstack development. I focus on creating solutions
                      that are not only functional, but also clear and easy for
                      users to navigate. Today, I work on real world systems
                      including healthcare platforms, national scale water
                      management solutions, and my own project, EzDrive. My
                      background in architecture, visual design, and software
                      development allows me to approach problems from both
                      technical and user perspectives, helping me build systems
                      that are structured, practical, and user-focused</>}
                    </p>
                  </div>

                  {/* Transition Picture 1 */}
                  <div className="w-full sm:w-2/3 md:w-3/4 rounded-2xl border border-slate-300 bg-white overflow-hidden shadow-sm">
                    <div
                      className="relative w-full min-h-full overflow-hidden rounded-xl bg-slate-100"
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                    >
                      {transitionIdentityImages &&
                      transitionIdentityImages.length > 0 ? (
                        <>
                          {transitionIdentityImages.map((item, index) => (
                            <Image
                              key={`${item.src}-${index}`}
                              src={item.src}
                              alt={item.title}
                              fill
                              sizes="100vw"
                              className={`absolute inset-0 object-cover transition-opacity duration-700 ${
                                index === transitionIndex
                                  ? "opacity-100 animate-zoomSlow"
                                  : "opacity-0"
                              }`}
                            />
                          ))}

                          <div className="absolute bottom-4 right-4 z-10 max-w-[75%] rounded-xl bg-black/50 px-4 py-2 text-right backdrop-blur-sm">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                              {isMalay ? "Projek" : "Project"}
                            </p>
                            <h4 className="text-sm font-bold text-white md:text-base">
                              {transitionIdentityImages[transitionIndex]?.title}
                            </h4>
                          </div>

                          {transitionIdentityImages.length > 1 && (
                            <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-2 rounded-full bg-black/35 px-3 py-2 backdrop-blur-sm">
                              {transitionIdentityImages.map((_, index) => (
                                <button
                                  key={index}
                                  type="button"
                                  onClick={() => setTransitionIndex(index)}
                                  aria-label={isMalay ? `Pergi ke imej peralihan ${index + 1}` : `Go to transition image ${index + 1}`}
                                  className={`h-2 rounded-full transition-all ${
                                    transitionIndex === index
                                      ? "w-5 bg-white"
                                      : "w-2 bg-white/60 hover:bg-white/80"
                                  }`}
                                />
                              ))}
                            </div>
                          )}
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center text-center text-slate-500">
                          <IoImagesOutline className="mb-3 h-9 w-9" />
                          <p className="text-sm font-semibold">
                            {isMalay ? "Imej Peralihan 1" : "Transition Picture 1"}
                          </p>
                          <p className="mt-1 max-w-xs text-xs leading-6">
                            {isMalay ? "Letakkan potret, ruang kerja, pratonton UI atau visual peribadi anda di sini." : "Place your portrait, workspace, UI preview, or personal visual here."}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quote */}
                <div className="rounded-2xl border border-slate-300 bg-gradient-to-r from-slate-800 to-slate-700 px-5 py-6 text-center shadow-sm">
                  <p className="text-[calc(4vh-6px)] font-semibold italic leading-8 tracking-wide text-white">
                    {isMalay ? "“Pengguna tidak sepatutnya perlu berfikir; reka bentuk seharusnya sudah memahami mereka.”" : <>“Users shouldn&apos;t have to think, the Design should
                    already understand them.”</>}
                  </p>
                  <p className="text-[calc(2vh-3px)] text-slate-400 mt-1 leading-tight">
                    {isMalay ? "Reka bentuk yang baik mengurangkan geseran dengan menjangka keperluan pengguna melalui struktur, petunjuk visual dan aliran yang intuitif." : <>A good design removes friction by anticipating user needs,
                    allowing them to interact with the system effortlessly
                    without stopping to think. It guides actions naturally
                    through clear structure, visual cues, and intuitive flow,
                    creating an experience that feels smooth, familiar, and easy
                    to use.</>}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Body;
