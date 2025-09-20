"use client";
import { Button } from "@/components/ui/button";

export default function Hero() {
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
          src="https://xcdn.next.co.uk/COMMON/Items/Default/Default/Videos/WOMENS_STREET_DAY_2_OUTFITS_V5_7x3_3_1.mp4"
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
      <div className="absolute inset-x-0 bottom-10 flex flex-col items-center justify-center text-white text-center">
        <p className="text-sm md:text-base font-light">Transitional</p>
        <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-wide">
          WOMENSWEAR
        </h1>
      </div>

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
    </section>
  );
}
