"use client";
import { Button } from "@/components/ui/button";

export default function BackToSchool() {
  return (
    <section className="relative h-[100px] md:h-[400px] lg:h-[200px] overflow-hidden py-5">
      {/* Background Image */}
      <div
        className="absolute  w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url('https://www.next.co.uk/cms/resource/blob/1223188/d0389463043f1d1ec97eeafe2474c540/backtoschool-slim-banner-dt-data.jpg')`,
        }}
      />

      {/* Centered Text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-md lg:2xl md:text-xl font-bold text-white justify-between flex gap-10 lg:gap-64">
          <span>BACK TO</span>
          <span className="lg:ps-20">SCHOOL</span>
        </h1>
      </div>
    </section>
  );
}
