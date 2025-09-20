import React from "react";
import ScrollAnimation from "../_components/ScrollAnimation";
import CategorySection from "../_components/categorySection";
import TrendingSection from "./_components/trendingSection";
import ShopByAge from "./_components/shopByAge";
import NextUnlimited from "./_components/nextUnlimited";
import GirlsBedroom from "./_components/girlsBedroom";
import DiscoverBrand from "./_components/discoverBrand";
import BrandMarquee from "./_components/brandMarquee";
import ForEveryMore from "./_components/forEveryMore";
import NewSeason from "./_components/newSeason";
import Feachers from "./_components/feachers";

export default function Girls() {
  return (
    <div>
      <ScrollAnimation delay={0} animation="slideUp">
        <NewSeason />
      </ScrollAnimation>

      <ScrollAnimation delay={100} animation="slideUp">
        <CategorySection />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <TrendingSection />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <ShopByAge />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <NextUnlimited />
      </ScrollAnimation>

      <ScrollAnimation delay={100} animation="slideUp">
        <Feachers />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <GirlsBedroom />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <DiscoverBrand />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <BrandMarquee />
      </ScrollAnimation>
      
      <ScrollAnimation delay={100} animation="slideUp">
        <ForEveryMore />
      </ScrollAnimation>
    </div>
  );
}
