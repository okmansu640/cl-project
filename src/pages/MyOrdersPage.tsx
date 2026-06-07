import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const MENU_ITEMS = [
  { label: "마이페이지 홈", href: "/mypage" },
  { label: "주문 내역", href: "/mypage/orders", active: true },
  { label: "취소/반품/교환 내역", href: "/mypage/returns" },
  { label: "위시리스트", href: "/mypage/wishlist" },
  { label: "쿠폰", href: "/mypage/coupons" },
  { label: "적립금", href: "/mypage/points" },
  { label: "상품 리뷰", href: "/mypage/reviews" },
  { label: "회원정보 수정", href: "/mypage/profile" },
  { label: "배송지 관리", href: "/mypage/addresses" },
];

const ORDER_STATUS_MAP: Record<string, string> = {
  all: "전체",
  pending: "입금대기",
  confirmed: "결제완료",
  preparing: "배송준비",
  shipping: "배송중",
  delivered: "배송완료",
  cancelled: "취소/반품",
};

export const MyOrdersPage = () => {
  const [status, setStatus] = useState("all");
  const [period, setPeriod] = useState("3m");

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
          <span className="text-zinc-600">주문 내역</span>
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
                    className={`block w-full text-left px-5 py-2.5 text-sm transition-colors ${item.active ? "text-zinc-900 font-bold bg-white" : "text-zinc-500 hover:text-zinc-900 hover:bg-white"}`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <div className="flex-1">
            <div className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200 flex flex-wrap items-center gap-3">
                <h2 className="text-sm font-bold text-zinc-900 mr-2">
                  주문 내역
                </h2>
                <div className="flex gap-1 text-xs">
                  {[
                    ["3m", "3개월"],
                    ["6m", "6개월"],
                    ["1y", "1년"],
                  ].map(([val, label]) => (
                    <button
                      key={val}
                      onClick={() => setPeriod(val)}
                      className={`px-3 py-1.5 border transition-colors ${period === val ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-300 text-zinc-500 hover:border-zinc-600"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="px-5 py-3 border-b border-zinc-100 flex gap-2 overflow-x-auto text-xs">
                {Object.entries(ORDER_STATUS_MAP).map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setStatus(key)}
                    className={`whitespace-nowrap px-3 py-1.5 rounded-full border transition-colors ${status === key ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 text-zinc-500 hover:border-zinc-500"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="text-center py-20 text-zinc-400">
                <p className="text-4xl mb-4">📦</p>
                <p className="text-sm font-semibold text-zinc-500 mb-1">
                  주문 내역이 없습니다
                </p>
                <p className="text-xs mb-5">
                  엑슬리퍼의 다양한 제품을 만나보세요
                </p>
                <Link
                  to="/product/list"
                  className="inline-block px-6 py-2.5 bg-zinc-900 text-white text-xs font-semibold rounded hover:bg-zinc-700 transition-colors"
                >
                  쇼핑하러 가기
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
