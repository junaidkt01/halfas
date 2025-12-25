'use client'

import Aurora from "@/components/Aurora";
import BlurText from "@/components/BlurText";
import { BannerHeader } from "@/components/Header";
import WorksList from "@/components/WorksList";
import Image from "next/image";

export default function Home() {
  const scrollToNextSection = () => {
    const nextSection = document.querySelector(".page");
    if (!nextSection) return;

    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      <div className="home_page" >
        <div className="home_banner h-dvh">
          <Aurora
            colorStops={["#7cff67", "#b19eef", "#5227ff"]}
            blend={0.5}
            amplitude={1.0}
            speed={0.5}
          />
          <BannerHeader />

          <div className="flex flex-col justify-center items-center h-full gap-12" >
            <Image width={160} height={160} src="/profile.png" alt="profile" />
            <div className="text-center" >
              <BlurText
                text="Digital Product Designer, Crafting Intuitive Identities and Meaningful Experiences."
                delay={150} animateBy="words" direction="bottom" className="text-2xl text-center font_playfair" />
            </div>
            <button
              className=" border border-white/40 text-[14px] px-4 py-2.5 bg-white/30
    rounded-2xl font-normal leading-none h-8.75 grid place-items-center cursor-pointer
    transition-all duration-200 ease-out hover:bg-white/40 hover:border-white/60
    hover:scale-[1.02] active:scale-[0.98]">Get in Touch</button>

            <div onClick={scrollToNextSection}
              className="absolute bottom-8.25 left-1/2 -translate-x-1/2 grid place-items-center gap-2 text-white cursor-pointer transition-opacity duration-500 ease-out group">
              <p className=" text-[14px] opacity-100 tracking-wide ">Scroll Down</p>
              <Image alt="scroll_down" src="/scroll_down.svg" width={24} height={24}
                className="transition-transform duration-500 ease-out group-hover:translate-y-1 animate-bounce"
              />
            </div>

          </div>
        </div>

      </div>
      <div className="page" >
        <WorksList />
      </div>
    </>
  );
}
