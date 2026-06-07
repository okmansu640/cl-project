import { useRef } from "react";
import { useLocalQuery } from "@/hooks/useLocalQuery";
import { HeroSlide } from "@/sections/HeroCarousel/components/HeroSlide";
import { useCarousel } from "@/hooks/useCarousel";

const FALLBACK_SLIDES = [
  {
    id: "1",
    ariaLabel: "1 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/9131f6166ee5b41cecd3b085710fc8b8.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/45386aa38ea251c751bf1c91bd305704.jpg",
    title: "Restoring the Natural Rhythm",
    description: "당신의 발이 기억하는 가장 자연스러운 리듬을 되찾다",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "2",
    ariaLabel: "2 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0bca2146f2a3fddb58220265e981f1d9.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/adb5d0fc5a434bcbae68ce803dfae50d.jpg",
    title: "Every step of your routine, a special recovery with Xlipper.",
    description: "매일의 걸음, 엑슬리퍼로 만드는 특별한 회복.",
    buttonText: "More View",
    position: "center" as const,
    textAlign: "center" as const,
  },
  {
    id: "3",
    ariaLabel: "3 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/44f89336d9dda1d331b3444abba092e5.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/7460499e64d26479e85c9b64036a8be3.jpg",
    title: "Recovery for Every Step",
    description: "지친 발에 전하는 완벽한 휴식의 시작",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "4",
    ariaLabel: "4 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b2e4dd7f861e42e4096b25c71ce6f05a.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0604359a99905811fa75ef379150410d.jpg",
    title: "Rediscover Your Foot&#39;s Potential",
    description: "발바닥 통증 뒤에 숨겨진 진정한 편안함을 다시 발견하다",
    buttonText: "Explore Now",
    position: "left" as const,
    textAlign: "left" as const,
  },
  {
    id: "5",
    ariaLabel: "5 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/9347b5835e034f6517c745899fab679d.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/8453eb0a6ef631dcce6fb135e17eab2f.jpg",
    title: "The Science of Body Balance",
    description: "무너진 아치에서 전신 균형의 답을 찾다",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "6",
    ariaLabel: "6 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/4d70fd15986080e73e79e01b64d2e282.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/f0916584cf4eea561062d147bd2d0f75.jpg",
    title: "Professional Care in Your Home",
    description: "집과 사무실 어디서나 누리는 전문가급 발 관리",
    buttonText: "Explore Now",
    position: "left" as const,
    textAlign: "left" as const,
  },
  {
    id: "7",
    ariaLabel: "7 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/474398ecaabeb267ae145e4311a71d5b.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/fd674fd657afd13f20ae621a9b2aecbb.jpg",
    title: "The Science of Restoring Body Balance",
    description: "무너진 아치의 균형을 되찾는 과학",
    buttonText: "More View",
    position: "center" as const,
    textAlign: "center" as const,
  },
  {
    id: "8",
    ariaLabel: "8 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/f82f6551e550e58c1c2702758e289be4.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/3b7fbcabf029ae3646e26080a23042f0.jpg",
    title: "Turning Back the Health of Your Feet",
    description: "지친 발의 컨디션을 되돌리다",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "9",
    ariaLabel: "9 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0193586d03bbc5353df6c0ab8f6b40de.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b41bbab68451db9b8edb8244569d2d81.jpg",
    title: "Reset Your Foot Condition",
    description: "어제보다 가벼운 발걸음으로 되돌리는 컨디션",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "10",
    ariaLabel: "10 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/ba39eb983cc0f4b45e9e93bb1537f0a7.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0e0693d546cc842872212697d96990fd.jpg",
    title: "Engineered for Your Arches",
    description: "1mm의 정밀한 설계로 완성한 맞춤형 아치 서포트",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "11",
    ariaLabel: "11 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/03d03112a8b6f77ae11ab17bff802630.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/5a3d39a495ecb92568fe777173293567.jpg",
    title: "The New Standard of Walking",
    description: "엑슬리퍼가 제안하는 건강한 보행의 새로운 기준",
    buttonText: "Explore Now",
    position: "right" as const,
    textAlign: "right" as const,
  },
  {
    id: "12",
    ariaLabel: "12 / 12",
    href: "",
    primaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/a7d8ec89f31ab4fee15648f961af72ec.jpg",
    secondaryImageUrl:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1168f3f7f7e4b245b2e25054626da688.jpg",
    title: "Optimal Relief for Your Sole",
    description: "매일 수고하는 당신의 발바닥에 선사하는 최적의 완화",
    buttonText: "Explore Now",
    position: "left" as const,
    textAlign: "left" as const,
  },
];

export const HeroCarousel = () => {
  const { data: rawSlides } = useLocalQuery<{
    id: string;
    primaryImageUrl: string;
    secondaryImageUrl: string;
    title: string;
    description: string;
    buttonText: string;
    href: string;
    position: "left" | "center" | "right";
    textAlign: "left" | "center" | "right";
  }>("HeroSlide");
  const trackRef = useRef<HTMLDivElement>(null);

  const slides = rawSlides.map((s, i) => ({
    id: s.id,
    ariaLabel: `${i + 1} / ${rawSlides.length}`,
    href: s.href,
    primaryImageUrl: s.primaryImageUrl,
    secondaryImageUrl: s.secondaryImageUrl,
    title: s.title,
    description: s.description,
    buttonText: s.buttonText,
    position: s.position ?? ("right" as const),
    textAlign: s.textAlign ?? ("right" as const),
  }));

  const { current, next, prev, go } = useCarousel({
    total: slides.length,
    autoPlayInterval: 5000,
  });

  return (
    <section className="caret-transparent outline-[3px] no-underline select-none">
      <div className="caret-transparent outline-[3px] no-underline">
        <div className="caret-transparent list-none outline-[3px] relative no-underline z-[1] overflow-hidden mx-auto">
          {/* Track */}
          <div
            ref={trackRef}
            className="flex transition-transform duration-700 ease-in-out will-change-transform"
            style={{
              transform: `translateX(-${(current / slides.length) * 100}%)`,
              width: `${slides.length * 100}%`,
            }}
          >
            {slides.map((slide, i) => (
              <HeroSlide
                key={slide.id}
                ariaLabel={slide.ariaLabel}
                href={slide.href}
                primaryImageUrl={slide.primaryImageUrl}
                secondaryImageUrl={slide.secondaryImageUrl}
                youtubeVideoUrl=""
                vimeoVideoUrl=""
                title={slide.title}
                description={slide.description}
                buttonText={slide.buttonText}
                position={slide.position}
                textAlign={slide.textAlign}
                isActive={i === current}
                total={slides.length}
              />
            ))}
          </div>

          {/* Dot indicators */}
          <div className="items-center caret-transparent gap-x-1.5 flex justify-center outline-[3px] absolute gap-y-1.5 text-center no-underline w-full z-10 bottom-3 inset-x-0">
            {slides.map((slide, i) => (
              <button
                key={slide.id}
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`block h-1.5 w-1.5 rounded-full border border-zinc-900 transition-all duration-300 ${
                  i === current ? "bg-zinc-900 w-4" : "bg-white opacity-80"
                }`}
              />
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={next}
            aria-label="Next slide"
            className="items-center caret-transparent flex h-9 w-9 justify-center outline-[3px] absolute no-underline -translate-y-1/2 z-10 rounded-full border border-white/60 bg-black/25 hover:bg-black/45 transition-colors right-2 top-1/2 md:right-5"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-9.svg"
              alt="Next"
              className="h-4 w-4 object-contain"
            />
          </button>

          {/* Prev button */}
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="items-center caret-transparent flex h-9 w-9 justify-center outline-[3px] absolute no-underline -translate-y-1/2 z-10 rounded-full border border-white/60 bg-black/25 hover:bg-black/45 transition-colors left-2 top-1/2 md:left-5"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-10.svg"
              alt="Prev"
              className="h-4 w-4 object-contain"
            />
          </button>
        </div>
      </div>
    </section>
  );
};
