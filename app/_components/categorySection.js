"use client";
import Image from "next/image";
import React from "react";

export default function CategorySection() {
  const categories = [
    {
      name: "SETS & OUTFITS",
      image: "https://www.next.co.uk/cms/resource/blob/1209998/06250fb5d53a99c80b775cdccf4e51d5/21-08-25-roundel-1-girls-data.jpg",
    },
    {
      name: "TOPS",
      image: "https://www.next.co.uk/cms/resource/blob/1210002/b42dc27631b9f10513bda82be7fc6e1c/21-08-25-roundel-2-girls-data.jpg",
    },
    {
      name: "LEGGINGS",
      image: "https://www.next.co.uk/cms/resource/blob/1210006/0cc5fb457f2e728bfa501f182dc42fe1/21-08-25-roundel-3-girls-data.jpg",
    },
    {
      name: "FLEECES",
      image: "https://www.next.co.uk/cms/resource/blob/1210000/8c3fb4ca08d12912e9ddb453944d8de5/21-08-25-roundel-4-girls-data.jpg",
    },
    {
      name: "CARDIGANS",
      image: "https://www.next.co.uk/cms/resource/blob/1210030/0aa8b4e0feed86fca30eb52358f099d0/21-08-25-roundel-5-girls-data.jpg",
    },
    {
      name: "TRAINERS",
      image: "https://www.next.co.uk/cms/resource/blob/1210032/f60e90da64b8275256e4feb9f6021a8c/21-08-25-roundel-6-girls-data.jpg",
    },
    {
      name: "COATS & JACKETS",
      image: "https://www.next.co.uk/cms/resource/blob/1209994/f2ff7930a0ec86cd34d7f90ca593f4ae/21-08-25-roundel-7-girls-data.jpg",
    },
    {
      name: "BOOTS",
      image: "https://www.next.co.uk/cms/resource/blob/1209996/7960368491d5f5c6f8bcbf0035399f15/21-08-25-roundel-8-girls-data.jpg",
    },
    {
      name: "PYJAMAS",
      image: "https://www.next.co.uk/cms/resource/blob/1210036/697793f8aed13f7ab1b6bf51c4611b49/21-08-25-roundel-9-girls-data.jpg",
    },
    {
      name: "WELLIES",
      image: "https://www.next.co.uk/cms/resource/blob/1209992/1c08d175d8f954a12fd49907eceb46bb/21-08-25-roundel-10-girls-data.jpg",
    },
  ];
  return (
    <section className="py-10 bg-white">
      <div className="mx-auto px-5 lg:px-10">
        <h2 className="text-xl font-bold mb-8">NEXT GIRLS&apos;</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-10 gap-2 text-center">
          {categories.map((cat, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full flex items-center justify-center border bg-gray-50 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  width={90}
                  height={90}
                  className="object-contain"
                />
              </div>
              <p className="mt-2 text-[10px] font-semibold hover:underline">
                {cat.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
