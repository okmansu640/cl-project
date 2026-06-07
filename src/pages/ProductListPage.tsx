import { useQuery } from "@animaapp/playground-react-sdk";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";
import { ProductCard } from "@/components/product/ProductCard";

const FALLBACK_PRODUCTS = [
  {
    id: "55",
    badgeClassName: "top-1.5 md:top-3",
    detailHref: "/product/detail/55",
    anchorName: "anchorBoxName_55",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b30a60cffcde48fbbf801e7cdb85795c.png",
    productHref: "#",
    productName:
      "[ Hit✨맥스 , 시그니처 1+1 교차선택 ] 엑슬리퍼 맥스 아치쿠션 슬리퍼 Xlipper MAX, 엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 Xlipper Signature",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "124,800원",
    salePrice: "69,900원",
    discountRate: "44%",
    reviewCount: "17",
  },
  {
    id: "50",
    badgeClassName: "top-1.5 md:top-3",
    detailHref: "/product/detail/50",
    anchorName: "anchorBoxName_50",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
    productHref: "#",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "99,900원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "894",
  },
  {
    id: "14",
    badgeClassName: "top-1.5 md:top-3",
    detailHref: "/product/detail/14",
    anchorName: "anchorBoxName_14",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1a6657a3cf468caab0a79c2b7dd0ad84.png",
    productHref: "#",
    productName:
      "엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 1+1 Xlipper Signature",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "79,000원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "1103",
  },
  {
    id: "15",
    badgeClassName: "top-1.5 md:top-3",
    detailHref: "/product/detail/15",
    anchorName: "anchorBoxName_15",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/54519376b3e526fdfebecb56f02fc748.png",
    productHref: "#",
    productName: "[🏅특허] 자세&족저근막염&스트레칭 1+1 웨일슬리퍼",
    feature: "아치 지지로 퉁퉁 부은 다리와 작별하세요!",
    consumerPrice: "89,900원",
    salePrice: "49,800원",
    discountRate: "45%",
    reviewCount: "515",
  },
  {
    id: "20",
    badgeClassName: "top-8",
    detailHref: "/product/detail/20",
    anchorName: "anchorBoxName_20",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/a412ba9ff611ad82c3fee51179fe6867.png",
    globalIconSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon_global_03.gif",
    productHref: "#",
    productName: "엑슬리퍼 플로지 Flozy 아치 지지 쪼리 1+1",
    feature: "가볍다 이쁘다 거기다 착용감까지 완벽!",
    consumerPrice: "79,000원",
    salePrice: "49,800원",
    discountRate: "37%",
    reviewCount: "183",
  },
  {
    id: "39",
    badgeClassName: "top-1.5 md:top-3",
    detailHref: "/product/detail/39",
    anchorName: "anchorBoxName_39",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/7fa013f42ba901220e01902aef570bc6.png",
    productHref: "#",
    productName:
      "엑슬리퍼 Xlipper 밸런스 패드 고기능성 소재 그래핀 함유! FITIS",
    feature: "운동 시 편하게 사용할 수 있는 기능성 패드",
    consumerPrice: "59,900원",
    salePrice: "29,900원",
    discountRate: "50%",
    reviewCount: "0",
  },
];

export const ProductListPage = () => {
  const { data: dbProducts, isPending } = useQuery("Product");

  const products =
    !isPending && dbProducts && dbProducts.length > 0
      ? dbProducts.map((p) => ({
          id: p.id,
          badgeClassName: "top-1.5 md:top-3",
          detailHref: `/product/detail/${p.id}`,
          anchorName: `anchorBoxName_${p.id}`,
          imageSrc: p.imageSrc,
          productHref: "#",
          productName: p.productName,
          feature: p.summary ?? "",
          consumerPrice: `${p.consumerPrice.toLocaleString()}원`,
          salePrice: `${p.salePrice.toLocaleString()}원`,
          discountRate: p.discountRate,
          reviewCount: String(p.reviewCount),
          globalIconSrc: p.hasGlobalIcon
            ? "https://c.animaapp.com/mq38aucc9K75Xv/assets/icon_global_03.gif"
            : undefined,
        }))
      : FALLBACK_PRODUCTS;

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 mb-6">
          <a href="/" className="hover:text-zinc-700">
            홈
          </a>
          <span className="mx-1">{">"}</span>
          <span className="text-zinc-600">엑슬리퍼 (Xlipper)</span>
        </nav>

        {/* Title */}
        <div className="flex items-center justify-between mb-8 border-b border-zinc-200 pb-4">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-zinc-900">
              엑슬리퍼 (Xlipper)
            </h1>
            <p className="text-sm text-zinc-400 mt-1">
              총 {isPending ? "..." : products.length}개 상품
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3 text-xs text-zinc-500">
            {["신상품", "상품명", "낮은가격", "높은가격", "리뷰"].map((s) => (
              <button key={s} className="hover:text-zinc-900 transition-colors">
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid */}
        {isPending ? (
          <div className="flex justify-center items-center py-20 text-zinc-400 text-sm">
            로딩 중...
          </div>
        ) : (
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8">
            {products.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </ul>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-12 gap-2">
          <button className="w-8 h-8 border border-zinc-900 bg-zinc-900 text-white text-sm font-semibold">
            1
          </button>
        </div>
      </div>
    </SharedPageLayout>
  );
};
