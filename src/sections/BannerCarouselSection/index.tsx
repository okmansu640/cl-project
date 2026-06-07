import { BannerSlide } from "@/sections/BannerCarouselSection/components/BannerSlide";
import { useCarousel } from "@/hooks/useCarousel";

const SLIDES = [
  {
    ariaLabel: "1 / 2",
    href: "mailto://coremakers@coremakers.kr",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/06de580756a029522f56ac4798aee814.png",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/db7ff06627c0e27d768ba2d657d2f3e4.png",
  },
  {
    ariaLabel: "2 / 2",
    href: "tel://8211-1914",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/36fc65e6d46dca074f146ae27c4134a5.png",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1691bec1dec4fb3d1fd3356ca63078ea.png",
  },
];

export const BannerCarouselSection = () => {
  const { current, next, prev, go } = useCarousel({
    total: SLIDES.length,
    autoPlayInterval: 6000,
  });

  return (
    <section className="caret-transparent outline-[3px] no-underline mt-[100px] md:mt-[150px]">
      <div className="box-border caret-transparent max-w-full outline-[3px] no-underline w-[1600px] mx-auto px-[9.375px] md:px-8">
        <div className="relative overflow-hidden rounded-2xl">
          {/* Track */}
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {SLIDES.map((slide, i) => (
              <div key={i} className="shrink-0 w-full">
                <BannerSlide
                  ariaLabel={slide.ariaLabel}
                  href={slide.href}
                  primaryImageSrc={slide.primaryImageSrc}
                  secondaryImageSrc={slide.secondaryImageSrc}
                />
              </div>
            ))}
          </div>

          {/* Next */}
          <button
            onClick={next}
            aria-label="Next slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-white/40 bg-black/25 hover:bg-black/45 transition-colors right-3 top-1/2 md:right-5"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-12.svg"
              alt="Next"
              className="h-4 w-4 object-contain block"
            />
          </button>

          {/* Prev */}
          <button
            onClick={prev}
            aria-label="Previous slide"
            className={`items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-white/40 bg-black/25 hover:bg-black/45 transition-colors left-3 top-1/2 md:left-5 ${current === 0 ? "opacity-35 pointer-events-none" : "opacity-100"}`}
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-13.svg"
              alt="Prev"
              className="h-4 w-4 object-contain block"
            />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 absolute bottom-3 w-full">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full border border-white/60 transition-all duration-300 ${
                  i === current ? "bg-white w-4" : "bg-white/50 w-1.5"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
