import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const MENU_ITEMS = [
  { label: "마이페이지 홈", href: "/mypage" },
  { label: "주문 내역", href: "/mypage/orders" },
  { label: "취소/반품/교환 내역", href: "/mypage/returns" },
  { label: "위시리스트", href: "/mypage/wishlist" },
  { label: "쿠폰", href: "/mypage/coupons" },
  { label: "적립금", href: "/mypage/points", active: true },
  { label: "상품 리뷰", href: "/mypage/reviews" },
  { label: "회원정보 수정", href: "/mypage/profile" },
  { label: "배송지 관리", href: "/mypage/addresses" },
];

export const MyPointsPage = () => {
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
          <span className="text-zinc-600">적립금</span>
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

          <div className="flex-1 space-y-4">
            {/* Point balance */}
            <div className="border border-zinc-200 rounded-lg p-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-zinc-500 mb-1">보유 적립금</p>
                <p className="text-3xl font-black text-zinc-900">
                  0<span className="text-lg font-semibold ml-1">원</span>
                </p>
              </div>
              <div className="text-right text-xs text-zinc-400 space-y-1">
                <p>
                  소멸 예정 적립금: <b className="text-zinc-700">0원</b>
                </p>
                <p>
                  이번달 소멸: <b className="text-zinc-700">0원</b>
                </p>
              </div>
            </div>

            {/* Points policy */}
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">적립금 안내</h2>
              </div>
              <ul className="px-5 py-4 space-y-2 text-xs text-zinc-600">
                {[
                  "상품 구매 시 결제 금액의 1%가 적립됩니다.",
                  "포토 리뷰 작성 시 500원이 추가 적립됩니다.",
                  "적립금은 결제 시 1원 단위로 사용 가능합니다.",
                  "적립금은 현금으로 환급되지 않습니다.",
                  "회원 탈퇴 시 보유 적립금은 모두 소멸됩니다.",
                  "적립금의 유효기간은 마지막 사용일로부터 1년입니다.",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-zinc-400 mt-1.5" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* History */}
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">적립금 내역</h2>
              </div>
              <div className="text-center py-16 text-zinc-400">
                <p className="text-4xl mb-4">💰</p>
                <p className="text-sm font-semibold text-zinc-500 mb-1">
                  적립금 내역이 없습니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
