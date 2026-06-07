import { useState, useEffect } from "react";
import { useLocalQuery } from "@/hooks/useLocalQuery";
import { PromoPopup } from "@/components/promo/PromoPopup";
import { HeroCarousel } from "@/sections/HeroCarousel";
import { YoutubeShortsSection } from "@/sections/YoutubeShortsSection";
import { BrandMessageSection } from "@/sections/BrandMessageSection";
import { CategoryShortcutSection } from "@/sections/CategoryShortcutSection";
import { BestProductsSection } from "@/sections/BestProductsSection";
import { BannerCarouselSection } from "@/sections/BannerCarouselSection";
import { VideoProductsSection } from "@/sections/VideoProductsSection";
import { HiddenCarouselSection } from "@/sections/HiddenCarouselSection";
import { PhotoReviewSection } from "@/sections/PhotoReviewSection";
import { InstagramSection } from "@/sections/InstagramSection";

export const MainContent = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const { data: popups } = useLocalQuery<{
    id: string;
    title: string;
    description: string;
    primaryImageSrc: string;
    secondaryImageSrc: string;
    href: string;
    linkText: string;
  }>("PromoPopup");

  useEffect(() => {
    const hiddenUntil = localStorage.getItem("promoPopupHiddenUntil");
    if (!hiddenUntil || Date.now() > Number(hiddenUntil)) {
      setIsPopupOpen(true);
    }
  }, []);

  const popup = popups && popups.length > 0 ? popups[0] : null;

  return (
    <div className="caret-transparent list-disc max-w-full outline-[3px] relative no-underline w-full mx-auto">
      <div className="caret-transparent outline-[3px] no-underline mx-auto">
        {isPopupOpen && (
          <PromoPopup
            onClose={() => setIsPopupOpen(false)}
            popupData={popup ?? undefined}
          />
        )}
        <HeroCarousel />
        <YoutubeShortsSection />
        <BrandMessageSection />
        <CategoryShortcutSection />
        <BestProductsSection />
        <section className="caret-transparent outline-[3px] no-underline mt-[100px] md:mt-[150px]"></section>
        <BannerCarouselSection />
        <VideoProductsSection />
        <HiddenCarouselSection />
        <PhotoReviewSection />
        <InstagramSection />
      </div>
    </div>
  );
};
