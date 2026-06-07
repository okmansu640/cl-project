import { PromoPopupSlide } from "@/components/promo/PromoPopupSlide";
import { useCarousel } from "@/hooks/useCarousel";

type PopupData = {
  title: string;
  description: string;
  primaryImageSrc: string;
  secondaryImageSrc: string;
  href: string;
  linkText: string;
};

type PromoPopupProps = {
  onClose: () => void;
  popupData?: PopupData;
};

const FALLBACK_SLIDES = [
  {
    href: "http://pf.kakao.com/_zbUxfn",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0577a49b09053439f45e25ea2868f4c6.webp",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/f7116fca76b8c4d564d461e2e558f5b9.webp",
    title: "",
    description: "",
    linkText: "link",
  },
  {
    href: "http://pf.kakao.com/_zbUxfn",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1540d38947440561c3f7d6db254f25df.webp",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/bca3989af3487ea79d0561884b81dbe2.webp",
    title: "엑슬리퍼 고객센터",
    description: "CS Center 여기로",
    linkText: "link",
  },
  {
    href: "https://xlipper.com/board/gallery/list.html?board_no=8",
    primaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/bb11c467d207a3fac89278a8267ad44a.webp",
    secondaryImageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0592a9dd2022a266f5b70a6b85d33973.webp",
    title: "엑슬리퍼 사이즈 가이드",
    description: "SIZE Guide 여기로",
    linkText: "link",
  },
];

export const PromoPopup = ({ onClose, popupData }: PromoPopupProps) => {
  const handleSkipToday = () => {
    localStorage.setItem(
      "promoPopupHiddenUntil",
      String(Date.now() + 86400000),
    );
    onClose();
  };

  const slides = popupData
    ? [
        {
          href: popupData.href,
          primaryImageSrc: popupData.primaryImageSrc,
          secondaryImageSrc: popupData.secondaryImageSrc,
          title: popupData.title,
          description: popupData.description,
          linkText: popupData.linkText,
        },
      ]
    : FALLBACK_SLIDES;

  const { current, next, prev, go } = useCarousel({
    total: slides.length,
    autoPlayInterval: 4000,
  });

  return (
    <section className="bg-black/40 fixed inset-0 z-[1002]">
      <div className="max-w-[500px] fixed translate-x-[-50%] translate-y-[-50%] w-[90%] z-[1001] left-1/2 top-1/2 md:w-full">
        <div className="border border-zinc-900 overflow-hidden rounded-xl">
          {/* Slide track */}
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slides.map((slide, i) => (
                <PromoPopupSlide
                  key={i}
                  ariaLabel={`${i + 1} / ${slides.length}`}
                  href={slide.href}
                  primaryImageSrc={slide.primaryImageSrc}
                  secondaryImageSrc={slide.secondaryImageSrc}
                  contentClassName="text-left left-[16.875px] top-[16.875px] md:left-8 md:top-8"
                  contentTextClassName={
                    slide.title ? "text-white" : "text-white hidden"
                  }
                  title={slide.title}
                  description={slide.description}
                  linkContainerClassName="bg-zinc-900 inline-flex"
                  linkText={slide.linkText}
                  linkTextClassName="text-zinc-900 min-h-0 min-w-0 md:min-h-[auto] md:min-w-[auto]"
                  secondaryContentClassName="text-center translate-x-[-50%] left-1/2 bottom-[16.875px] md:transform-none md:bottom-8"
                  secondaryTitle={slide.title}
                  secondaryDescription={slide.description}
                  secondaryLinkText={slide.linkText}
                  secondaryLinkTextClassName="text-zinc-900 min-h-[auto] min-w-[auto] md:min-h-0 md:min-w-0"
                />
              ))}
            </div>

            {/* Nav buttons */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={next}
                  aria-label="Next slide"
                  className="items-center flex h-[25px] justify-center absolute translate-y-[-18.5px] w-[25px] z-10 border p-[5px] rounded-full border-transparent bg-black/20 hover:bg-black/40 transition-colors right-[5.625px] top-1/2"
                >
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-9.svg"
                    alt="Next"
                    className="h-5 w-5 object-contain"
                  />
                </button>
                <button
                  onClick={prev}
                  aria-label="Previous slide"
                  className="items-center flex h-[25px] justify-center absolute translate-y-[-18.5px] w-[25px] z-10 border p-[5px] rounded-full border-transparent bg-black/20 hover:bg-black/40 transition-colors left-[5.625px] top-1/2"
                >
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-10.svg"
                    alt="Prev"
                    className="h-5 w-5 object-contain"
                  />
                </button>

                {/* Dots */}
                <div className="flex justify-center gap-1.5 absolute bottom-2 w-full">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => go(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-1.5 rounded-full border border-white/60 transition-all duration-300 ${i === current ? "bg-white w-4" : "bg-white/50 w-1.5"}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Footer buttons */}
          <div className="items-center bg-white border-t border-gray-100 grid grid-cols-[1fr_1px_1fr]">
            <button
              onClick={handleSkipToday}
              className="items-center bg-white text-zinc-900 flex text-base h-10 justify-center leading-4 w-full cursor-pointer hover:bg-zinc-50 transition-colors"
            >
              오늘 하루 열지 않기
            </button>
            <div className="bg-zinc-900 h-4 w-px" />
            <button
              onClick={onClose}
              className="items-center bg-white text-zinc-900 flex text-base h-10 justify-center leading-4 w-full cursor-pointer hover:bg-zinc-50 transition-colors"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
