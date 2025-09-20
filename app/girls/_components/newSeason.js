"use client";
import { Button } from "@/components/ui/button";

export default function NewSeason() {
  return (
    <section className="relative h-[400px] md:h-[500px] lg:h-[600px] overflow-hidden">
      {/* Background Video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source
          src="https://xcdn.next.co.uk/COMMON/Items/Default/Default/Videos/ALL-CONTENT-DAY-2-7x3-YOUNGER-GIRLS_3-1mb.mp4"
          type="video/mp4"
        />
        {/* Fallback for browsers that don't support video */}
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/children-in-school-uniforms-in-library-with-books.png')`,
          }}
        />
      </video>
      {/* Centered Text */}
      <div className="absolute inset-x-0 bottom-10 flex flex-col text-white text-start">
        <h1 className="ps-10 text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-wide">
        New Season
        </h1>
        <Button className="px-10 bg-white text-black w-32 ms-10 mt-2 text-xs hover:bg-black hover:text-white">Shop Now</Button>
      </div>

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 "></div>
    </section>
  );
}
