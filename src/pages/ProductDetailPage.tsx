import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useLocalQuery, useLocalQueryById } from "@/hooks/useLocalQuery";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const FALLBACK_PRODUCTS = [
  {
    id: "55",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/b30a60cffcde48fbbf801e7cdb85795c.png",
    productName:
      "[ Hit✨맥스 , 시그니처 1+1 교차선택 ] 엑슬리퍼 맥스 아치쿠션 슬리퍼 Xlipper MAX, 엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 Xlipper Signature",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "124,800원",
    salePrice: "69,900원",
    discountRate: "44%",
    reviewCount: "17",
    description:
      "엑슬리퍼 맥스 아치쿠션 슬리퍼와 시그니처 슬리퍼를 1+1으로 교차 선택하실 수 있는 특별 구성입니다.",
    sizes: [
      "230",
      "235",
      "240",
      "245",
      "250",
      "255",
      "260",
      "265",
      "270",
      "275",
      "280",
    ],
    colors: ["블랙", "화이트", "네이비"],
  },
  {
    id: "50",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
    productName: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "99,900원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "894",
    description:
      "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 구성입니다. 고밀도 발포 소재와 정밀 설계된 아치 지지대가 발의 피로를 최소화합니다.",
    sizes: [
      "230",
      "235",
      "240",
      "245",
      "250",
      "255",
      "260",
      "265",
      "270",
      "275",
      "280",
    ],
    colors: ["블랙", "화이트"],
  },
  {
    id: "14",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/1a6657a3cf468caab0a79c2b7dd0ad84.png",
    productName:
      "엑슬리퍼 시그니처 족저근막 아치쿠션 슬리퍼 1+1 Xlipper Signature",
    feature: "👍오래 서 있거나, 족저근막염 강력 추천‼️",
    consumerPrice: "79,000원",
    salePrice: "1원",
    discountRate: "100%",
    reviewCount: "1103",
    description:
      "엑슬리퍼 시그니처 슬리퍼 1+1 구성입니다. 특허 받은 아치쿠션 기술로 족저근막염을 예방하고 발의 올바른 정렬을 도와줍니다.",
    sizes: [
      "230",
      "235",
      "240",
      "245",
      "250",
      "255",
      "260",
      "265",
      "270",
      "275",
      "280",
    ],
    colors: ["블랙", "화이트", "베이지"],
  },
  {
    id: "15",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/54519376b3e526fdfebecb56f02fc748.png",
    productName: "[🏅특허] 자세&족저근막염&스트레칭 1+1 웨일슬리퍼",
    feature: "아치 지지로 퉁퉁 부은 다리와 작별하세요!",
    consumerPrice: "89,900원",
    salePrice: "49,800원",
    discountRate: "45%",
    reviewCount: "515",
    description:
      "특허 받은 웨일슬리퍼는 착용만으로도 발과 다리 스트레칭 효과를 주며, 올바른 자세 교정과 족저근막염 완화에 도움을 줍니다.",
    sizes: [
      "230",
      "235",
      "240",
      "245",
      "250",
      "255",
      "260",
      "265",
      "270",
      "275",
      "280",
    ],
    colors: ["블랙", "화이트"],
  },
  {
    id: "20",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/a412ba9ff611ad82c3fee51179fe6867.png",
    productName: "엑슬리퍼 플로지 Flozy 아치 지지 쪼리 1+1",
    feature: "가볍다 이쁘다 거기다 착용감까지 완벽!",
    consumerPrice: "79,000원",
    salePrice: "49,800원",
    discountRate: "37%",
    reviewCount: "183",
    description:
      "플로지 아치 지지 쪼리는 가볍고 세련된 디자인에 아치쿠션 기능까지 갖춘 프리미엄 쪼리 슬리퍼입니다.",
    sizes: [
      "230",
      "235",
      "240",
      "245",
      "250",
      "255",
      "260",
      "265",
      "270",
      "275",
      "280",
    ],
    colors: ["블랙", "베이지", "핑크"],
  },
  {
    id: "39",
    imageSrc:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/7fa013f42ba901220e01902aef570bc6.png",
    productName:
      "엑슬리퍼 Xlipper 밸런스 패드 고기능성 소재 그래핀 함유! FITIS",
    feature: "운동 시 편하게 사용할 수 있는 기능성 패드",
    consumerPrice: "59,900원",
    salePrice: "29,900원",
    discountRate: "50%",
    reviewCount: "0",
    description:
      "그래핀이 함유된 고기능성 소재의 밸런스 패드입니다. 운동 시 발의 균형을 잡아주고 충격을 흡수하여 무릎과 발목 부담을 줄여줍니다.",
    sizes: ["S (230-250)", "M (255-270)", "L (275-290)"],
    colors: ["블랙"],
  },
];

const DEFAULT_SIZES = [
  "230",
  "235",
  "240",
  "245",
  "250",
  "255",
  "260",
  "265",
  "270",
  "275",
  "280",
];
const DEFAULT_COLORS = ["블랙", "화이트"];

export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  const { data: dbProduct, isPending } = useLocalQueryById<{
    id: string;
    productName: string;
    summary?: string;
    consumerPrice: number;
    salePrice: number;
    discountRate: string;
    imageSrc: string;
    reviewCount: number;
    description?: string;
    sizes?: string[];
    colors?: string[];
  }>("Product", id ?? "");

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "detail" | "review" | "qna" | "delivery"
  >("detail");

  const product = dbProduct
    ? {
        id: dbProduct.id,
        imageSrc: dbProduct.imageSrc,
        productName: dbProduct.productName,
        feature: dbProduct.summary ?? "",
        consumerPrice:
          typeof dbProduct.consumerPrice === "number"
            ? `${dbProduct.consumerPrice.toLocaleString()}원`
            : String(dbProduct.consumerPrice),
        salePrice:
          typeof dbProduct.salePrice === "number"
            ? `${dbProduct.salePrice.toLocaleString()}원`
            : String(dbProduct.salePrice),
        discountRate: dbProduct.discountRate,
        reviewCount: String(dbProduct.reviewCount),
        description:
          (dbProduct as { description?: string }).description ??
          dbProduct.summary ??
          "",
        sizes: (dbProduct as { sizes?: string[] }).sizes ?? DEFAULT_SIZES,
        colors: (dbProduct as { colors?: string[] }).colors ?? DEFAULT_COLORS,
      }
    : FALLBACK_PRODUCTS[0];

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <Link to="/product/list" className="hover:text-zinc-700">
            엑슬리퍼 (Xlipper)
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600 line-clamp-1">
            {product.productName}
          </span>
        </nav>

        {/* Top section: image + info */}
        <div className="flex flex-col md:flex-row gap-10 mb-16">
          {/* Product image */}
          <div className="w-full md:w-[480px] shrink-0">
            <div className="rounded-xl overflow-hidden border border-zinc-100">
              <img
                src={product.imageSrc}
                alt={product.productName}
                className="w-full object-cover"
              />
            </div>
          </div>

          {/* Product info */}
          <div className="flex-1">
            <h1 className="text-lg md:text-xl font-bold text-zinc-900 leading-snug mb-4">
              {product.productName}
            </h1>
            <p className="text-sm text-zinc-500 mb-6">{product.feature}</p>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-100">
              <span className="text-2xl font-bold text-zinc-900">
                {product.salePrice}
              </span>
              <span className="text-sm text-zinc-400 line-through">
                {product.consumerPrice}
              </span>
              <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">
                {product.discountRate} OFF
              </span>
            </div>

            {/* Color */}
            <div className="mb-5">
              <p className="text-sm font-semibold text-zinc-700 mb-2">색상</p>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-1.5 rounded-full border text-sm transition-all ${
                      selectedColor === color
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-zinc-700">사이즈</p>
                <Link
                  to="/size-guide"
                  className="text-xs text-zinc-400 underline hover:text-zinc-600"
                >
                  사이즈 가이드
                </Link>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-[52px] h-9 rounded border text-sm transition-all ${
                      selectedSize === size
                        ? "border-zinc-900 bg-zinc-900 text-white font-semibold"
                        : "border-zinc-200 text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <p className="text-sm font-semibold text-zinc-700">수량</p>
              <div className="flex items-center border border-zinc-200 rounded">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 text-lg"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm font-semibold text-zinc-900">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-zinc-600 hover:bg-zinc-50 text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3">
              <button className="flex-1 h-12 rounded-lg bg-zinc-900 text-white font-semibold text-sm hover:bg-zinc-700 transition-colors">
                바로 구매
              </button>
              <button className="flex-1 h-12 rounded-lg border-2 border-zinc-900 text-zinc-900 font-semibold text-sm hover:bg-zinc-50 transition-colors">
                장바구니 담기
              </button>
              <button className="w-12 h-12 rounded-lg border border-zinc-200 flex items-center justify-center hover:bg-zinc-50 transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5 text-zinc-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            <p className="mt-4 text-xs text-zinc-400">
              리뷰{" "}
              <span className="font-semibold text-zinc-600">
                {product.reviewCount}
              </span>
              개
            </p>
          </div>
        </div>

        {/* Tab navigation */}
        <div className="border-b border-zinc-200 mb-8">
          <div className="flex gap-0">
            {(
              [
                { key: "detail", label: "상품상세" },
                { key: "review", label: `리뷰 (${product.reviewCount})` },
                { key: "qna", label: "Q&A" },
                { key: "delivery", label: "배송/교환/환불" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-3 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-zinc-900 text-zinc-900"
                    : "border-transparent text-zinc-400 hover:text-zinc-600"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        {activeTab === "detail" && (
          <div className="max-w-3xl">
            <div className="bg-zinc-50 rounded-xl p-6 mb-6">
              <h2 className="font-bold text-zinc-900 mb-2">상품 설명</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {product.description}
              </p>
            </div>
            <img
              src={product.imageSrc}
              alt="상품 상세"
              className="w-full rounded-xl"
            />
          </div>
        )}

        {activeTab === "review" && (
          <ProductReviewTab
            productId={product.id}
            reviewCount={product.reviewCount}
          />
        )}

        {activeTab === "qna" && (
          <div className="max-w-3xl">
            <div className="text-center py-16 text-zinc-400">
              <p className="text-4xl mb-3">💬</p>
              <p className="font-semibold text-zinc-600 mb-1">
                등록된 문의가 없습니다
              </p>
              <p className="text-sm">궁금한 점을 문의해보세요.</p>
            </div>
          </div>
        )}

        {activeTab === "delivery" && (
          <div className="max-w-3xl space-y-4 text-sm text-zinc-600">
            <div className="bg-zinc-50 rounded-xl p-6">
              <h3 className="font-bold text-zinc-900 mb-3">배송 안내</h3>
              <ul className="space-y-1.5 list-disc list-inside">
                <li>배송 방법: 택배</li>
                <li>배송 지역: 전국 (제주/도서산간 추가 요금 발생)</li>
                <li>배송 비용: 3,000원 (30,000원 이상 무료배송)</li>
                <li>배송 기간: 2~5일 (주말/공휴일 제외)</li>
              </ul>
            </div>
            <div className="bg-zinc-50 rounded-xl p-6">
              <h3 className="font-bold text-zinc-900 mb-3">교환/환불 안내</h3>
              <ul className="space-y-1.5 list-disc list-inside">
                <li>교환/반품 신청: 상품 수령 후 7일 이내</li>
                <li>단순 변심의 경우 왕복 배송비 고객 부담</li>
                <li>상품 불량/오배송의 경우 전액 엑슬리퍼 부담</li>
                <li>착용 후에는 교환/반품이 불가합니다</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </SharedPageLayout>
  );
};

function ProductReviewTab({
  productId,
  reviewCount,
}: {
  productId: string;
  reviewCount: string;
}) {
  const { data: reviews } = useLocalQuery<{
    id: string;
    title: string;
    content: string;
    author: string;
    date: string;
    ratingImage: string;
    productImage: string;
  }>("ProductReview");

  if (!reviews || reviews.length === 0) {
    return (
      <div className="max-w-3xl">
        <div className="text-center py-16 text-zinc-400">
          <p className="text-4xl mb-3">📝</p>
          <p className="font-semibold text-zinc-600 mb-1">
            총 {reviewCount}개의 리뷰
          </p>
          <p className="text-sm">첫 리뷰를 작성해보세요!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-4">
      {reviews.map((r) => (
        <div key={r.id} className="border border-zinc-100 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={r.ratingImage}
              alt="rating"
              className="h-4 object-contain"
            />
            <span className="text-xs text-zinc-400">{r.author}</span>
            <span className="text-xs text-zinc-300">
              {new Date(r.date).toLocaleDateString("ko-KR")}
            </span>
          </div>
          <p className="text-sm font-semibold text-zinc-800 mb-1">{r.title}</p>
          <p className="text-sm text-zinc-600 leading-relaxed">{r.content}</p>
          {r.productImage && (
            <img
              src={r.productImage}
              alt="리뷰 이미지"
              className="mt-3 w-20 h-20 object-cover rounded-lg border border-zinc-100"
            />
          )}
        </div>
      ))}
    </div>
  );
}
