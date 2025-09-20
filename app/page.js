import React from "react";
import Hero from "./_components/hero";
import NewSeason from "./_components/newSeason";
import BackToSchool from "./_components/backToSchool";
import Styled from "./_components/styled";
import FeaturedBrands from "./girls/_components/featuredBrands";
import Newsletter from "./_components/newsletter";
import ShopByAge from "./girls/_components/shopByAge";
import CategorySection from "./_components/categorySection";
import NextUnlimited from "./girls/_components/nextUnlimited";
import TrendingSection from "./girls/_components/trendingSection";
import GirlsBedroom from "./girls/_components/girlsBedroom";
import DiscoverBrand from "./girls/_components/discoverBrand";
import BrandMarquee from "./girls/_components/brandMarquee";

export default function Home() {
  return (
    <div>
      <Hero />
      <BackToSchool />
      <Styled />
      <FeaturedBrands />
      <Newsletter />
      <NewSeason />
    </div>
  );
}
