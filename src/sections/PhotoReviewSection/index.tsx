import { useQuery } from "@animaapp/playground-react-sdk";
import { SectionHeader } from "@/components/SectionHeader";
import { ReviewCard } from "@/sections/PhotoReviewSection/components/ReviewCard";
import { useCarousel } from "@/hooks/useCarousel";

const FALLBACK_REVIEWS = [
  {
    id: "r1",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/90ad21bceda4b88657d1b50a51869d24.jpg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/c59681799dbd6765ee3b1daf71ac7907.png",
    hasReviewImages: "true" as const,
    title: "작년에 사고 다시 샀어요",
    content:
      "작년에 사고 다시 샀어요. 일년 징하게 신고 근데 같은 사이즌데 약간 헐렁한 느낌 참고하세요.",
    author: "네****",
    date: "2026-06-05",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName:
      "엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 1+1 Xlipper Signature",
  },
  {
    id: "r2",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/8c8d28feabf61c6f0330365112b20a98.jpeg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/d4e6fec3fb9492724ce9a900f7c0e821.png",
    hasReviewImages: "true" as const,
    title: "만족",
    content:
      "신발 편하고 좋아요.! 크** 신다가 ㅠㅠ 비오는날 굽있는데,, 미끄러넘어질뻔해서 버리고, 이거 광고해서 구매해봤어요! ㅎㅎ 신어봤는데 좋더라구용",
    author: "카****",
    date: "2026-06-04",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName: "[ Hit✨맥스 , 시그니처 1+1 교차선택 ] 엑슬리퍼",
  },
  {
    id: "r3",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/db82947f98555b64dac8af622ebe3327.jpeg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b8353c51799418368e489f19e1f5d9b7.png",
    hasReviewImages: "true" as const,
    title: "발이편하네요",
    content: "발이편하네요 가격이 부담되긴 하는데 일단 현재는 편합니다",
    author: "네****",
    date: "2026-06-03",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating4.svg",
    ratingAlt: "4점",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
  },
  {
    id: "r4",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/e3fabc98c776eadcf62593e9187ea64e.jpg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/c59681799dbd6765ee3b1daf71ac7907.png",
    hasReviewImages: "true" as const,
    title: "발이아주편하고 가벼워요",
    content: "발이아주편하고 가벼워요",
    author: "네****",
    date: "2026-06-03",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName:
      "엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 1+1 Xlipper Signature",
  },
  {
    id: "r5",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/ac572ed1990287131a7aa4ab92cdd062.jpg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/0ca75ad6bf221af68390a6115440e9fc.png",
    hasReviewImages: "true" as const,
    title: "너무 편하고 이쁜거같아요!!",
    content: "너무 편하고 이쁜거같아요!!",
    author: "네****",
    date: "2026-06-03",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName: "[🏅특허] 자세&족저근막염&스트레칭 1+1 웨일슬리퍼",
  },
  {
    id: "r6",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/f78d09ec9dafb718694896a97e329019.jpg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b8353c51799418368e489f19e1f5d9b7.png",
    hasReviewImages: "true" as const,
    title: "아버지 엄니 선물로 드렸는데 너무좋아하셨어요",
    content: "아버지 엄니 선물로 드렸는데 너무좋아하셨어요",
    author: "네****",
    date: "2026-06-03",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
  },
  {
    id: "r7",
    href: "#",
    reviewImages: [],
    reviewImageAriaLabels: [],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b8353c51799418368e489f19e1f5d9b7.png",
    hasReviewImages: "false" as const,
    title: "만족",
    content:
      "어머니 가게에서 거의 10시간 일할때가 있는데 다른 슬리퍼는 점심시간만 지나면 발이 아파서 걷기가 힘들고 당일 밤에 발이 아파서 잠이 안왔는데 이걸 신으니까 평발인 제게 딱 맞는지 하루종일 일해도 조금만 아프고 밤에 막 잠안올정도로 발이 아프지 않습니다.",
    author: "네****",
    date: "2026-06-03",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
  },
  {
    id: "r8",
    href: "#",
    reviewImages: [
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/710772387dde64bb005eb08735fcf673.jpg",
    ],
    reviewImageAriaLabels: ["1 / 1"],
    productImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b8353c51799418368e489f19e1f5d9b7.png",
    hasReviewImages: "true" as const,
    title: "만족",
    content:
      "족저근막염때문인지 발이 너무 아파서 이런저런 신발을 많이 사서 신어봤는데 이신발이 최고예요! 강추합니다~",
    author: "카****",
    date: "2026-06-02",
    ratingImage:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
    ratingAlt: "5점",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
  },
];

const VISIBLE_DESKTOP = 4;
const VISIBLE_MOBILE = 2;

export const PhotoReviewSection = () => {
  const { data: dbReviews, isPending } = useQuery("ProductReview", {
    orderBy: { date: "desc" },
    limit: 8,
  });

  const reviews =
    !isPending && dbReviews && dbReviews.length > 0
      ? dbReviews.map((r, i) => ({
          id: r.id,
          href: "#",
          reviewImages: r.productImage ? [r.productImage] : [],
          reviewImageAriaLabels: r.productImage ? ["1 / 1"] : [],
          productImage: r.productImage,
          hasReviewImages: (r.productImage ? "true" : "false") as
            | "true"
            | "false",
          title: r.title,
          content: r.content,
          author: r.author,
          date: new Date(r.date).toISOString().slice(0, 10),
          ratingImage:
            "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-star-rating5.svg",
          ratingAlt: "5점",
          productName: "",
          ariaLabel: `${i + 1} / ${dbReviews.length}`,
        }))
      : FALLBACK_REVIEWS.map((r, i) => ({
          ...r,
          ariaLabel: `${i + 1} / ${FALLBACK_REVIEWS.length}`,
        }));

  const total = reviews.length;
  const { current, next, prev, go } = useCarousel({
    total: Math.max(1, total - VISIBLE_DESKTOP + 1),
    autoPlayInterval: 4000,
  });
  const mobileCarousel = useCarousel({
    total: Math.max(1, total - VISIBLE_MOBILE + 1),
    autoPlayInterval: 4000,
  });

  return (
    <section
      id="review"
      className="box-border caret-transparent max-w-full outline-[3px] no-underline w-[1600px] mt-[100px] mx-auto px-[9.375px] md:mt-[150px] md:px-8"
    >
      <SectionHeader
        variant="review"
        title="PHOTO REVIEW"
        subtitle="엑슬리퍼를 사랑한 고객들의 솔직리뷰 입니다."
        linkHref=""
        linkText=""
        imageSrc=""
        imageAlt=""
      />

      {isPending ? (
        <div className="flex justify-center items-center py-16 text-zinc-400 text-sm">
          로딩 중...
        </div>
      ) : (
        <div className="mt-4 relative">
          {/* Desktop slider */}
          <div className="hidden md:block overflow-hidden mx-5">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${current * (100 / VISIBLE_DESKTOP)}%)`,
              }}
            >
              {reviews.map((r) => (
                <div key={r.id} className="shrink-0 w-1/4 px-2">
                  <ReviewCard
                    ariaLabel={r.ariaLabel}
                    href={r.href}
                    reviewImages={r.reviewImages}
                    reviewImageAriaLabels={r.reviewImageAriaLabels}
                    productImage={r.productImage}
                    hasReviewImages={r.hasReviewImages}
                    title={r.title}
                    content={r.content}
                    author={r.author}
                    date={r.date}
                    ratingImage={r.ratingImage}
                    ratingAlt={r.ratingAlt}
                    productName={r.productName}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Mobile slider */}
          <div className="block md:hidden overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${mobileCarousel.current * (100 / VISIBLE_MOBILE)}%)`,
              }}
            >
              {reviews.map((r) => (
                <div key={r.id} className="shrink-0 w-1/2 px-1">
                  <ReviewCard
                    ariaLabel={r.ariaLabel}
                    href={r.href}
                    reviewImages={r.reviewImages}
                    reviewImageAriaLabels={r.reviewImageAriaLabels}
                    productImage={r.productImage}
                    hasReviewImages={r.hasReviewImages}
                    title={r.title}
                    content={r.content}
                    author={r.author}
                    date={r.date}
                    ratingImage={r.ratingImage}
                    ratingAlt={r.ratingAlt}
                    productName={r.productName}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-6">
            {Array.from({
              length: Math.max(1, total - VISIBLE_DESKTOP + 1),
            }).map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  go(i);
                  mobileCarousel.go(i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`block h-1.5 rounded-full border border-zinc-900 transition-all duration-300 ${
                  i === current ? "bg-zinc-900 w-4" : "bg-white w-1.5"
                }`}
              />
            ))}
          </div>

          {/* Nav buttons */}
          <button
            onClick={() => {
              next();
              mobileCarousel.next();
            }}
            aria-label="Next slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-[calc(50%+16px)] z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow -right-1 top-1/2 md:right-0"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-9.svg"
              alt="Next"
              className="h-4 w-4 object-contain"
            />
          </button>
          <button
            onClick={() => {
              prev();
              mobileCarousel.prev();
            }}
            aria-label="Previous slide"
            className="items-center flex h-9 w-9 justify-center absolute -translate-y-[calc(50%+16px)] z-10 rounded-full border border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow -left-1 top-1/2 md:left-0"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-10.svg"
              alt="Prev"
              className="h-4 w-4 object-contain"
            />
          </button>
        </div>
      )}
    </section>
  );
};
