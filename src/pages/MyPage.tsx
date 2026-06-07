import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const MENU_ITEMS = [
  { label: "마이페이지 홈", href: "/mypage", active: true },
  { label: "주문 내역", href: "/mypage/orders" },
  { label: "취소/반품/교환 내역", href: "/mypage/returns" },
  { label: "위시리스트", href: "/mypage/wishlist" },
  { label: "쿠폰", href: "/mypage/coupons" },
  { label: "적립금", href: "/mypage/points" },
  { label: "상품 리뷰", href: "/mypage/reviews" },
  { label: "회원정보 수정", href: "/mypage/profile" },
  { label: "배송지 관리", href: "/mypage/addresses" },
];

const ORDER_STEPS = [
  { key: "pending", label: "입금대기" },
  { key: "confirmed", label: "결제완료" },
  { key: "preparing", label: "배송준비중" },
  { key: "shipping", label: "배송중" },
  { key: "delivered", label: "배송완료" },
];

export const MyPage = () => {
  const [activeMenu, setActiveMenu] = useState("마이페이지 홈");

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">마이페이지</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          마이페이지
        </h1>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-52 shrink-0">
            <div className="bg-zinc-50 rounded-lg overflow-hidden">
              {/* Profile summary */}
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
                  <button
                    key={item.label}
                    onClick={() => setActiveMenu(item.label)}
                    className={`w-full text-left px-5 py-2.5 text-sm transition-colors ${activeMenu === item.label ? "text-zinc-900 font-bold bg-white" : "text-zinc-500 hover:text-zinc-900 hover:bg-white"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main content */}
          <div className="flex-1">
            {/* Order status bar */}
            <section className="border border-zinc-200 rounded-lg p-6 mb-6">
              <h2 className="text-sm font-bold text-zinc-900 mb-5">
                나의 주문 현황
              </h2>
              <div className="flex items-center">
                {ORDER_STEPS.map((step, i) => (
                  <div
                    key={step.key}
                    className="flex-1 flex flex-col items-center relative"
                  >
                    {i < ORDER_STEPS.length - 1 && (
                      <div className="absolute top-4 left-1/2 w-full h-px bg-zinc-200 z-0" />
                    )}
                    <div className="relative z-10 w-8 h-8 rounded-full border-2 border-zinc-200 bg-white flex items-center justify-center text-sm font-bold text-zinc-400 mb-2">
                      0
                    </div>
                    <span className="text-[11px] text-zinc-500 text-center leading-tight">
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Summary cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: "보유 쿠폰", value: "0개" },
                { label: "적립금", value: "0원" },
                { label: "위시리스트", value: "0개" },
                { label: "최근 리뷰", value: "0개" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="border border-zinc-200 rounded-lg p-4 text-center"
                >
                  <p className="text-lg font-bold text-zinc-900 mb-1">
                    {item.value}
                  </p>
                  <p className="text-xs text-zinc-400">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Recent orders */}
            <section className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 flex items-center justify-between border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">
                  최근 주문 내역
                </h2>
                <Link
                  to="/mypage/orders"
                  className="text-xs text-zinc-400 hover:text-zinc-700"
                >
                  전체보기 {">"}
                </Link>
              </div>
              <div className="text-center py-16 text-zinc-400">
                <p className="text-3xl mb-3">📦</p>
                <p className="text-sm font-semibold text-zinc-500 mb-1">
                  주문 내역이 없습니다
                </p>
                <p className="text-xs">엑슬리퍼의 다양한 제품을 만나보세요</p>
                <Link
                  to="/product/list"
                  className="inline-block mt-4 px-6 py-2.5 bg-zinc-900 text-white text-xs font-semibold rounded hover:bg-zinc-700 transition-colors"
                >
                  쇼핑하러 가기
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
