import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const MENU_ITEMS = [
  { label: "마이페이지 홈", href: "/mypage" },
  { label: "주문 내역", href: "/mypage/orders" },
  { label: "취소/반품/교환 내역", href: "/mypage/returns" },
  { label: "위시리스트", href: "/mypage/wishlist" },
  { label: "쿠폰", href: "/mypage/coupons", active: true },
  { label: "적립금", href: "/mypage/points" },
  { label: "상품 리뷰", href: "/mypage/reviews" },
  { label: "회원정보 수정", href: "/mypage/profile" },
  { label: "배송지 관리", href: "/mypage/addresses" },
];

export const MyCouponsPage = () => {
  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <Link to="/mypage" className="hover:text-zinc-700">
            마이페이지
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">쿠폰</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          마이페이지
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="w-full md:w-52 shrink-0">
            <div className="bg-zinc-50 rounded-lg overflow-hidden">
              <div className="bg-zinc-900 text-white p-5 text-center">
                <div className="w-16 h-16 bg-zinc-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-zinc-300"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-bold">회원님</p>
                <p className="text-xs text-zinc-400 mt-0.5">일반회원</p>
              </div>
              <nav className="py-2">
                {MENU_ITEMS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`block px-5 py-2.5 text-sm transition-colors ${item.active ? "text-zinc-900 font-bold bg-white" : "text-zinc-500 hover:text-zinc-900 hover:bg-white"}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <div className="flex-1">
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-900">쿠폰</h2>
                <span className="text-xs text-zinc-500">
                  보유 쿠폰: <b className="text-zinc-900">0개</b>
                </span>
              </div>
              <div className="px-5 py-3 border-b border-zinc-100 text-xs text-zinc-500 bg-zinc-50/50">
                쿠폰은 결제 페이지에서 적용할 수 있습니다. 쿠폰 유효기간이
                지나면 자동 소멸됩니다.
              </div>

              {/* Coupon download section */}
              <div className="px-5 py-5 border-b border-zinc-200">
                <h3 className="text-xs font-bold text-zinc-700 mb-3">
                  쿠폰 다운로드
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    {
                      name: "신규 가입 축하 쿠폰",
                      discount: "5,000원 할인",
                      condition: "3만원 이상 구매 시",
                      expiry: "발급일로부터 30일",
                    },
                    {
                      name: "생일 축하 쿠폰",
                      discount: "10% 할인",
                      condition: "5만원 이상 구매 시",
                      expiry: "생일 월 말일까지",
                    },
                  ].map((coupon) => (
                    <div
                      key={coupon.name}
                      className="border border-dashed border-zinc-300 rounded-lg p-4 flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm font-bold text-zinc-900 mb-1">
                          {coupon.name}
                        </p>
                        <p className="text-base font-black text-zinc-900">
                          {coupon.discount}
                        </p>
                        <p className="text-xs text-zinc-400 mt-1">
                          {coupon.condition}
                        </p>
                        <p className="text-xs text-zinc-400">
                          유효기간: {coupon.expiry}
                        </p>
                      </div>
                      <button className="shrink-0 px-4 py-2 bg-zinc-900 text-white text-xs font-semibold rounded hover:bg-zinc-700 transition-colors">
                        다운로드
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-center py-16 text-zinc-400">
                <p className="text-4xl mb-4">🎟️</p>
                <p className="text-sm font-semibold text-zinc-500 mb-1">
                  보유한 쿠폰이 없습니다
                </p>
                <p className="text-xs">
                  이벤트 참여 또는 쿠폰 다운로드를 통해 할인 혜택을 받아보세요
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
