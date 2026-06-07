import { SectionHeader } from "@/components/SectionHeader";
import { ShortsCard } from "@/sections/YoutubeShortsSection/components/ShortsCard";
import { useCarousel } from "@/hooks/useCarousel";

const SHORTS = [
  {
    id: "1",
    href: "https://www.youtube.com/shorts/n68BBsTV5xc",
    firstImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/6ef4e0a17082fdfc4671cd9331da7ac4.jpg",
    secondImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1f1d63c3ec0cb16a47fd15a9ef75ddfc.jpg",
    iframeSrc:
      "https://www.youtube.com/embed/n68BBsTV5xc?autoplay=1&mute=1&controls=1&loop=1&playlist=n68BBsTV5xc&rel=0",
  },
  {
    id: "2",
    href: "https://www.youtube.com/shorts/dpbqphLAr3c",
    firstImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/8e1b1fecbcf3a7aafad8b54c054b3e01.jpg",
    secondImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/6389cf483da4cf3e802efbf3fe004510.jpg",
    iframeSrc:
      "https://www.youtube.com/embed/dpbqphLAr3c?autoplay=1&mute=1&controls=1&loop=1&playlist=dpbqphLAr3c&rel=0",
  },
  {
    id: "3",
    href: "https://www.youtube.com/shorts/LdUTQG5owC8",
    firstImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/bf5e72db21d42590a0370c220fb991d6.jpg",
    secondImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/5040b3ea2ece27e93e2158f5715493d4.jpg",
    iframeSrc:
      "https://www.youtube.com/embed/LdUTQG5owC8?autoplay=1&mute=1&controls=1&loop=1&playlist=LdUTQG5owC8&rel=0",
  },
  {
    id: "4",
    href: "https://www.youtube.com/shorts/45wVh5VRQDA",
    firstImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/4e2c6262f65b7d223611943c4b1ba370.jpg",
    secondImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/e4e2747987e0fceb44e16eb6dc47e4ac.jpg",
    iframeSrc:
      "https://www.youtube.com/embed/45wVh5VRQDA?autoplay=1&mute=1&controls=1&loop=1&playlist=45wVh5VRQDA&rel=0",
  },
  {
    id: "5",
    href: "https://www.youtube.com/shorts/fiZemkExYus",
    firstImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/bd32453b54135c6a888ba6d27face07c.jpg",
    secondImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/fbe01535b534d3478d175697d7389f8a.jpg",
    iframeSrc:
      "https://www.youtube.com/embed/fiZemkExYus?autoplay=1&mute=1&controls=1&loop=1&playlist=fiZemkExYus&rel=0",
  },
];

// 데스크탑 3개, 모바일 2개
const VISIBLE_DESKTOP = 3;
const VISIBLE_MOBILE = 2;

export const YoutubeShortsSection = () => {
  const total = SHORTS.length;

  const desk = useCarousel({
    total: Math.max(1, total - VISIBLE_DESKTOP + 1),
    autoPlayInterval: 0,
  });

  const mobile = useCarousel({
    total: Math.max(1, total - VISIBLE_MOBILE + 1),
    autoPlayInterval: 0,
  });

  // 데스크탑 중앙 활성 카드
  const deskActive = desk.current + 1;

  return (
    <section className="caret-transparent outline-[3px] no-underline mt-[100px] md:mt-[150px]">
      <div className="box-border caret-transparent max-w-full outline-[3px] no-underline w-[1600px] mx-auto px-[9.375px] md:px-8">
        <SectionHeader
          variant="default"
          title="Youtube Shorts"
          subtitle="전문가 Pick !!"
          linkHref=""
          linkText=""
          imageSrc=""
          imageAlt=""
        />

        <div className="relative">
          {/* Desktop slider — 3 visible */}
          <div className="hidden md:block overflow-hidden px-8">
            <div
              className="flex transition-transform duration-500 ease-in-out items-center"
              style={{
                transform: `translateX(-${desk.current * (100 / VISIBLE_DESKTOP)}%)`,
              }}
            >
              {SHORTS.map((s, i) => {
                const isActive = i === deskActive;
                return (
                  <div
                    key={s.id}
                    className={`shrink-0 px-3 transition-all duration-500`}
                    style={{ width: `${100 / VISIBLE_DESKTOP}%` }}
                  >
                    <div
                      className={`transition-all duration-500 ${
                        isActive
                          ? "scale-110 z-10 relative"
                          : "scale-95 opacity-75"
                      }`}
                    >
                      <ShortsCard
                        ariaLabel={`${i + 1} / ${SHORTS.length}`}
                        href={s.href}
                        firstImageSrc={s.firstImageSrc}
                        secondImageSrc={s.secondImageSrc}
                        cardVariantClassName="h-full"
                        mediaWrapperClassName={
                          isActive
                            ? "opacity-0 caret-transparent outline-[3px] no-underline"
                            : "caret-transparent outline-[3px] no-underline"
                        }
                        iframeSrc={isActive ? s.iframeSrc : undefined}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile slider */}
          <div className="block md:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out items-center"
              style={{
                transform: `translateX(-${mobile.current * (100 / VISIBLE_MOBILE)}%)`,
              }}
            >
              {SHORTS.map((s, i) => (
                <div key={s.id} className="shrink-0 w-1/2 px-1.5">
                  <ShortsCard
                    ariaLabel={`${i + 1} / ${SHORTS.length}`}
                    href={s.href}
                    firstImageSrc={s.firstImageSrc}
                    secondImageSrc={s.secondImageSrc}
                    cardVariantClassName="h-full"
                    mediaWrapperClassName="caret-transparent outline-[3px] no-underline"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => {
              desk.next();
              mobile.next();
            }}
            aria-label="Next slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow right-0 top-1/2"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-9.svg"
              alt="Next"
              className="h-4 w-4 object-contain"
            />
          </button>
          <button
            onClick={() => {
              desk.prev();
              mobile.prev();
            }}
            aria-label="Previous slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-1/2 z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow left-0 top-1/2"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-10.svg"
              alt="Prev"
              className="h-4 w-4 object-contain"
            />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-8">
            {Array.from({
              length: Math.max(1, total - VISIBLE_DESKTOP + 1),
            }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  desk.go(i);
                  mobile.go(i);
                }}
                aria-label={`Slide ${i + 1}`}
                className={`h-1.5 rounded-full border border-zinc-900 transition-all duration-300 ${
                  i === desk.current ? "bg-zinc-900 w-4" : "bg-white w-1.5"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
