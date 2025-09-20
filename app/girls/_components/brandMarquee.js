"use client";
import React from "react";

export default function BrandMarquee() {
  const brands = [
    {
      logo: "https://www.next.co.uk/cms/resource/blob/698436/0bb5c6e9f874f0ca84bd306621112172/lipsygirl-girls-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/350020/27ca86edfeb67142f6b0b43bf3383449/gap-logo-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/680440/380558842bc0f0cb7b328739bff6c372/monsoon-girls-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/474070/b24e20b2d2f25bd3edcf1f28c150378e/adidas-girls-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/474074/6c18a97022324a4e7444c33da4196b83/character-girls-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/479938/8b81998c364754cf2bc3169b3e9fe61a/nike-mens-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/474060/95bedec1fe9458e5c2f47223a181fe58/smallsaints-girls-data.png"
    },
    {
      logo: "https://www.next.co.uk/cms/resource/blob/680434/ba453a2ec6d968f475f0f16d09f96591/reiss-girls-data.png"
    }
  ];

  return (
    <div className="bg-gray-100 py-5 overflow-hidden">
      <div className="flex whitespace-nowrap items-center marquee-container" style={{
        animation: 'marquee 20s linear infinite'
      }}>
        {/* First set of brands */}
        {brands.map((brand, index) => (
          <div
            key={`first-${index}`}
            className="mx-4 flex-shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img
              src={brand.logo}
              alt="Brand logo"
              className="h-8 sm:h-10 md:h-12 w-auto object-contain"
            />
          </div>
        ))}
        {/* Duplicate set for seamless loop */}
        {brands.map((brand, index) => (
          <div
            key={`second-${index}`}
            className="mx-4 flex-shrink-0 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <img
              src={brand.logo}
              alt="Brand logo"
              className="h-8 sm:h-10 md:h-12 w-auto object-contain"
            />
          </div>
        ))}
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        @media (max-width: 640px) {
          .marquee-container {
            animation: marquee 10s linear infinite;
          }
        }
        
        @media (min-width: 641px) {
          .marquee-container {
            animation: marquee 20s linear infinite;
          }
        }
        
        .marquee-container:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}