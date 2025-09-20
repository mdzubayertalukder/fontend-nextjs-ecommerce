"use client";
import React from "react";

export default function DiscoverBrand() {
  const brandItems = [
    {
      title: "Baker by Ted Baker",
      image: "https://www.next.co.uk/cms/resource/blob/1261006/3c095eb69859509f18ca2dfc193d33a6/19-09-25-brands-1-girls-data.jpg"
    },
    {
      title: "Lipsy",
      image: "https://www.next.co.uk/cms/resource/blob/1261008/0da4092ead197502bbac29fa5bfa701c/19-09-25-brands-2-girls-data.jpg"
    },
    {
      title: "MALLSAINTS",
      image: "https://www.next.co.uk/cms/resource/blob/1261010/515c426a612c5899158d9b987325d988/19-09-25-brands-3-girls-data.jpg"
    }
  ];
  return (
    <section className="pt-10 bg-background">
      <div className="px-5 lg:px-10">
        <h2 className="text-xl text-start font-bold mb-5">DISCOVER BRAND</h2>
        <div className="grid md:grid-cols-3 gap-2">
          {brandItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-md font-bold uppercase drop-shadow-lg">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}