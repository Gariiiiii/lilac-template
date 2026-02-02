"use client";

import Image from "next/image";
import HeroImage from "../../public/herosection.webp";

export default function HeroSection2() {
  return (
    <section className="bg-[#ebe7df]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center px-8 lg:px-20 gap-6">
          <h1 className="text-[42px] lg:text-[56px] leading-tight font-medium text-[#2f3e1e]">
            Live a fulfilling life.
          </h1>

          <p className="text-[#2f3e1e] text-[16px] max-w-[480px]">
            Life can be challenging—especially when you're trying to balance
            your personal and professional life.
          </p>

          <p className="text-[#2f3e1e] text-[16px] max-w-[480px]">
            It's easy to feel like you're alone in facing these challenges, but
            I want you to know that I'm here to help.
          </p>

          <button className="mt-6 w-fit text-sm tracking-wider text-[#2f3e1e] border-b border-[#2f3e1e] pb-1 hover:opacity-70 transition">
            GET IN TOUCH →
          </button>
        </div>
        {/* RIGHT IMAGE */}{" "}
        <Image
          src={HeroImage}
          alt="Hero"
          className="w-full h-screen object-cover"
        />
      </div>
    </section>
  );
}
