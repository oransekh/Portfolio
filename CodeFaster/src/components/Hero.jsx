import React from "react";
import assets from "../assets/assets";

const Hero = () => {
  return (
    <div className="flex flex-col items-center gap-6 py-20 sm:px-12 lg:px-24 lx:px-40 text-center overflow-hidden text-gray-700 dark:text-white w-full">
      <div className="inline-flex items-center border-2 border-gray-300 rounded-full gap-2 pr-4 p-1.5">
        <img className="w-20" src={assets.group_profile} alt="" />
        <p className="text-xs font-medium">Trusted by 10k people</p>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-[84px] font-medium xl:leading-[95px] max-w-5xl ">
        Turning imgination into{" "}
        <span className="bg-gradient-to-r from-[#5544e5] to-[#4d8cea] bg-clip-text text-transparent">
          ditial
        </span>{" "}
        impact.
      </h1>

      <p className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/500 max-sm-4/5 sm:max-w-lg pb-3">
        Creating meaningful connections and turning big ideas into interactive
        digital experiences.
      </p>

      <div className="relative">
        <img className="w-full max-w-6xl" src={assets.hero_img} alt="" />
        <img
          className="absolute -z-1 -top-40 -right-40 sm:-top-100 sm:-right-70 dark:hidden"
          src={assets.bgImage1}
          alt=""
        />
      </div>
    </div>
  );
};

export default Hero;
