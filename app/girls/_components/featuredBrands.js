"use client";

import Image from "next/image";

const brands = [
  {
    name: "SELF",
    image:
      "https://www.next.co.uk/cms/resource/blob/1244576/7518e6b1d817e4c8a9bbc33f4c3fb1fe/self-min-data.jpg",
  },
  {
    name: "LAURA ASHLEY",
    image:
      "https://www.next.co.uk/cms/resource/blob/1244582/1447cf37a0503550813ba38e3ed0cead/laura-ashley-min-data.jpg",
  },
  {
    name: "NEVER FULLY DRESSED",
    image:
      "https://www.next.co.uk/cms/resource/blob/1247454/dce6ada12592ed100413510d418d1a1d/never-fully-dressed-2-min-data.jpg",
  },
  {
    name: "ROCKETT ST GEORGE",
    image:
      "https://www.next.co.uk/cms/resource/blob/1244596/0f52e8d6d19e6cd34262045e66da352d/rockett-st-george-min-data.jpg",
  },
  {
    name: "CASTORE KIDS",
    image:
      "https://www.next.co.uk/cms/resource/blob/1247460/2daebff54ce6b4eab09ac1fb5c8c30e8/castore-kids-1-min-data.jpg",
  },
  {
    name: "SMALLSAINTS",
    image:
      "https://www.next.co.uk/cms/resource/blob/1246712/8e30a685e7dc3a77f6a1d63596ab4644/smallsaints-min-data.jpg",
  },
  {
    name: "MADE",
    image:
      "https://www.next.co.uk/cms/resource/blob/1244598/6101ffce48db40d2c7835dad52d29fd1/made-min-data.jpg",
  },
  {
    name: "NARS",
    image:
      "https://www.next.co.uk/cms/resource/blob/1244600/c312635d172aec01a93ac8f6d60d9059/nars-min-data.jpg",
  },
];

export default function FeaturedBrands() {
  return (
    <section className="py-8 px-5">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-medium text-gray-600 mb-6 tracking-wider">
          FEATURED BRANDS
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden "
            >
              <img
                src={brand.image || "/placeholder.svg"}
                alt={`${brand.name} brand`}
                fill
                className="object-cover transition-transform"
              />
              <div className="absolute inset-0 " />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
