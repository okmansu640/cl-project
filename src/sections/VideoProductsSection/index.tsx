import { useState } from "react";
import { ProductVideo } from "@/sections/VideoProductsSection/components/ProductVideo";
import { CompactProductCard } from "@/components/product/CompactProductCard";
import { useCarousel } from "@/hooks/useCarousel";

const PRODUCTS = [
  {
    ariaLabel: "1 / 6",
    detailHref: "/product/detail/14",
    anchorName: "anchorBoxName_14",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1a6657a3cf468caab0a79c2b7dd0ad84.png",
    productHref: "#",
    productName:
      "엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 1+1 Xlipper Signature",
    summary: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "79,000원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "1103",
    hasGlobalIcon: false,
    showColorOptions: false,
  },
  {
    ariaLabel: "2 / 6",
    detailHref: "/product/detail/15",
    anchorName: "anchorBoxName_15",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/54519376b3e526fdfebecb56f02fc748.png",
    productHref: "#",
    productName: "[🏅특허] 자세&족저근막염&스트레칭 1+1 웨일슬리퍼",
    summary: "아치 지지로 퉁퉁 부은 다리와 작별하세요!",
    consumerPrice: "89,900원",
    salePrice: "49,800원",
    discountRate: "45%",
    reviewCount: "515",
    hasGlobalIcon: false,
    showColorOptions: false,
  },
  {
    ariaLabel: "3 / 6",
    detailHref: "/product/detail/20",
    anchorName: "anchorBoxName_20",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/a412ba9ff611ad82c3fee51179fe6867.png",
    productHref: "#",
    productName: "엑슬리퍼 플로지 Flozy 아치 지지 쪼리 1+1",
    summary: "가볍다 이쁘다 거기다 착용감까지 완벽!",
    consumerPrice: "79,000원",
    salePrice: "49,800원",
    discountRate: "37%",
    reviewCount: "183",
    hasGlobalIcon: true,
    showColorOptions: false,
  },
  {
    ariaLabel: "4 / 6",
    detailHref: "/product/detail/39",
    anchorName: "anchorBoxName_39",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/7fa013f42ba901220e01902aef570bc6.png",
    productHref: "#",
    productName:
      "엑슬리퍼 Xlipper 밸런스 패드 고기능성 소재 그래핀 함유! FITIS",
    summary: "운동 시 편하게 사용할 수 있는 기능성 패드",
    consumerPrice: "59,900원",
    salePrice: "29,900원",
    discountRate: "50%",
    reviewCount: "0",
    hasGlobalIcon: false,
    showColorOptions: true,
  },
  {
    ariaLabel: "5 / 6",
    detailHref: "/product/detail/50",
    anchorName: "anchorBoxName_50",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
    productHref: "#",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
    summary: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "99,900원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "894",
    hasGlobalIcon: false,
    showColorOptions: false,
  },
  {
    ariaLabel: "6 / 6",
    detailHref: "/product/detail/55",
    anchorName: "anchorBoxName_55",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b30a60cffcde48fbbf801e7cdb85795c.png",
    productHref: "#",
    productName:
      "[ Hit✨맥스 , 시그니처 1+1 교차선택 ] 엑슬리퍼 맥스 아치쿠션 슬리퍼 Xlipper MAX, 엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 Xlipper Signature",
    summary: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "124,800원",
    salePrice: "69,900원",
    discountRate: "44%",
    reviewCount: "17",
    hasGlobalIcon: false,
    showColorOptions: false,
  },
];

const ITEM_HEIGHT = 90; // px per compact card row
const VISIBLE = 4;

export const VideoProductsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { current, next, prev } = useCarousel({
    total: Math.max(1, PRODUCTS.length - VISIBLE + 1),
    autoPlayInterval: 0,
  });

  const listHeight = VISIBLE * ITEM_HEIGHT;
  const scrollRatio = VISIBLE / PRODUCTS.length;
  const scrollLeft =
    PRODUCTS.length > VISIBLE
      ? (current / (PRODUCTS.length - VISIBLE)) * (1 - scrollRatio) * 100
      : 0;

  return (
    <section className="caret-transparent outline-[3px] no-underline mt-[100px] md:mt-[150px]">
      <div className="bg-neutral-100 py-10">
        <div className="box-border max-w-full w-[1600px] mx-auto px-[9.375px] md:px-8">
          <div className="flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-6">
            {/* Video — left 6 columns */}
            <div className="md:col-span-6">
              <ProductVideo />
            </div>

            {/* Product list — right 6 columns */}
            <div className="md:col-span-6 flex flex-col justify-center">
              {/* Desktop: vertical stack */}
              <div
                className="hidden md:block relative overflow-hidden pr-4"
                style={{ height: `${listHeight}px` }}
              >
                <div
                  className="flex flex-col transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateY(-${current * ITEM_HEIGHT}px)`,
                  }}
                >
                  {PRODUCTS.map((p, i) => (
                    <div
                      key={p.anchorName}
                      onClick={() => setActiveIndex(i)}
                      className={`cursor-pointer transition-colors rounded-lg ${activeIndex === i ? "bg-white/60" : ""}`}
                      style={{ height: `${ITEM_HEIGHT}px` }}
                    >
                      <CompactProductCard
                        ariaLabel={p.ariaLabel}
                        detailHref={p.detailHref}
                        anchorName={p.anchorName}
                        imageSrc={p.imageSrc}
                        productHref={p.productHref}
                        productName={p.productName}
                        summary={p.summary}
                        consumerPrice={p.consumerPrice}
                        salePrice={p.salePrice}
                        discountRate={p.discountRate}
                        reviewCount={p.reviewCount}
                        hasGlobalIcon={p.hasGlobalIcon}
                        showColorOptions={p.showColorOptions}
                      />
                    </div>
                  ))}
                </div>

                {/* Scrollbar indicator */}
                <div className="absolute right-1 top-[1%] h-[98%] w-0.5 bg-zinc-200 rounded-full">
                  <div
                    className="bg-zinc-900 w-full rounded-full transition-all duration-500"
                    style={{
                      height: `${scrollRatio * 100}%`,
                      marginTop: `${scrollLeft}%`,
                    }}
                  />
                </div>

                {/* Up/down nav */}
                <button
                  onClick={prev}
                  aria-label="Scroll up"
                  className="absolute top-0 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-0.5 shadow text-zinc-600 text-xs leading-none"
                >
                  ▲
                </button>
                <button
                  onClick={next}
                  aria-label="Scroll down"
                  className="absolute bottom-0 right-4 z-10 bg-white/80 hover:bg-white rounded-full p-0.5 shadow text-zinc-600 text-xs leading-none"
                >
                  ▼
                </button>
              </div>

              {/* Mobile: horizontal slider */}
              <div className="block md:hidden relative overflow-hidden">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${current * 100}%)` }}
                >
                  {PRODUCTS.map((p) => (
                    <div key={p.anchorName} className="shrink-0 w-full">
                      <CompactProductCard
                        ariaLabel={p.ariaLabel}
                        detailHref={p.detailHref}
                        anchorName={p.anchorName}
                        imageSrc={p.imageSrc}
                        productHref={p.productHref}
                        productName={p.productName}
                        summary={p.summary}
                        consumerPrice={p.consumerPrice}
                        salePrice={p.salePrice}
                        discountRate={p.discountRate}
                        reviewCount={p.reviewCount}
                        hasGlobalIcon={p.hasGlobalIcon}
                        showColorOptions={p.showColorOptions}
                      />
                    </div>
                  ))}
                </div>

                <button
                  onClick={next}
                  aria-label="Next"
                  className="items-center flex h-7 w-7 justify-center absolute -translate-y-1/2 z-10 border rounded-full border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow right-1 top-1/2"
                >
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-12.svg"
                    alt="Next"
                    className="h-4 w-4 object-contain"
                  />
                </button>
                <button
                  onClick={prev}
                  aria-label="Prev"
                  className="items-center flex h-7 w-7 justify-center absolute -translate-y-1/2 z-10 border rounded-full border-zinc-300 bg-white hover:bg-zinc-100 transition-colors shadow left-1 top-1/2"
                >
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-13.svg"
                    alt="Prev"
                    className="h-4 w-4 object-contain"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
