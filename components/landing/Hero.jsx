"use client";
import Image from "next/image";
import React from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Button } from "../ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";

const Hero = () => {
  useGSAP(() => {
    gsap.to("#shopnow", {
      opacity: 1,
      y: -150,
      ease: "power3.Out",
      duration: 1,
    });
    gsap.to("#shopnow1", {
      opacity: 1,
      y: -150,
      ease: "power3.Out",
      duration: 1,
    });
  });
  return (
    <div className="relative  flex flex-col md:flex-row justify-center  md:-mt-[40px] items-center gap-10 overflow-hidden py-10 pt-32 sm:py-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/6 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
        <div className="absolute md:bottom-20 bottom-30  right-1/6 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent sm:to-purple-300/40 to-purple-100/20 dark:to-gray-900/50"></div>
      </div>
      <div>
        <div className="micarlo  md:font-medium lg:text-start sm:w-[50vw] mx-auto text-center tracking-tight leading-tight xl:text-[85px]  md:text-[80px] text-[42px] text-[#774fb8] -mt-3 sm:mb-10 mb-3 md:mb-20 lg:mb-0">
          Elegance For <br className="sm:hidden " />
          Your Skin All Day
          {/* Your skin's daily dose of elegance. */}
        </div>
        <div className="flex items-start mx-1">
          <div
            id="shopnow1"
            className=" hidden md:flex flex-col justify-start opacity-0 items-start"
          >
            <p className="  text-[#7e61ae] font-semibold md:font-medium text-[14px] sm:text-[18px] md:w-[30vw] sm:w-[50vw] sm:mt-50 mt-7 mb-3 w-[83vw] leading-tight">
              We believe in skincare that's as honest as your reflection.
              Powered by nature, our products nourish deeply without any
              harshness — because real beauty starts with real care.
            </p>
            <Button
              className="group  mt-6 flex items-center bg-[#9378c0] group-hover:bg-[#9378c0] hover:bg-[#9378c0] text-white rounded-full px-6 py-8 font-semibold shadow-xl w-fit"
              asChild
            >
              <Link href={"/shop"}>
                Shop Now
                <span className="ml-2 bg-white text-black p-2 rounded-full transition-all duration-300 ease-in-out group-hover:translate-x-2">
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-row relative">
        <div
          id="sunscreen"
          className="relative z-4 w-[300px] sm:w-[450px] h-[420px] sm:h-[650px] xl:-mt-40 md:-mt-30 sm:-mt-10 -mt-14 mb-20 sm:mb-0 "
        >
          <Image
            src="/suncreenimg3.png"
            alt="Kosmo Logo"
            fill
            className="object-contain lg:ml-0"
            priority
          />
          {/* <div id='circle' className='absolute inset-0 m-auto z-0 rounded-full bg-[#b49ed7] w-[250px] h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] drop-shadow-2xl lg:h-[320px]'/> */}
          <div
            id="circle"
            className="absolute inset-0 m-auto -z-10 rounded-full bg-[#b49ed7] w-[250px] h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] drop-shadow-2xl lg:h-[320px]"
          />
        </div>
      </div>
      <div
        id="shopnow"
        className="md:hidden md:mt-0 mt-5 flex flex-col justify-center items-center"
      >
        <p className="text-center font-medium text-[#7e61ae] text-shadow text-[14px] sm:text-[18px] sm:w-[50vw] sm:mt-10 mt-7 mb-3 w-[83vw] leading-tight">
          We believe in skincare that's as honest as your reflection. Powered by
          nature, our products nourish deeply without any harshness — because
          real beauty starts with real care.
        </p>
        <Button
          className="group mx-auto mt-5 flex items-center bg-[#9378c0] group-hover:bg-[#9378c0] hover:bg-[#9378c0] text-white rounded-full px-5 py-7 font-semibold shadow-xl w-fit"
          asChild
        >
          <Link href={"/shop"}>
            Shop Now
            <span className="ml-2 bg-white text-black p-2 rounded-full transition-all duration-300 ease-in-out group-hover:translate-x-2">
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default Hero;
