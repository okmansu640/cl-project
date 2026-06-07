import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

const MENU_ITEMS = [
  { label: "마이페이지 홈", href: "/mypage" },
  { label: "주문 내역", href: "/mypage/orders" },
  { label: "취소/반품/교환 내역", href: "/mypage/returns" },
  { label: "위시리스트", href: "/mypage/wishlist" },
  { label: "쿠폰", href: "/mypage/coupons" },
  { label: "적립금", href: "/mypage/points" },
  { label: "상품 리뷰", href: "/mypage/reviews" },
  { label: "회원정보 수정", href: "/mypage/profile" },
  { label: "배송지 관리", href: "/mypage/addresses", active: true },
];

export const MyAddressesPage = () => {
  const [showForm, setShowForm] = useState(false);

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
          <span className="text-zinc-600">배송지 관리</span>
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
                <h2 className="text-sm font-bold text-zinc-900">배송지 관리</h2>
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="text-xs font-semibold px-3 py-1.5 border border-zinc-900 text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors rounded"
                >
                  + 배송지 추가
                </button>
              </div>

              {showForm && (
                <div className="px-5 py-5 border-b border-zinc-200 bg-zinc-50/30 space-y-4">
                  <h3 className="text-sm font-bold text-zinc-900">
                    새 배송지 추가
                  </h3>
                  {[
                    {
                      label: "배송지명",
                      placeholder: "예: 집, 회사",
                      type: "text",
                    },
                    {
                      label: "받는분",
                      placeholder: "받는 분 이름",
                      type: "text",
                    },
                    {
                      label: "연락처",
                      placeholder: "- 없이 숫자만 입력",
                      type: "tel",
                    },
                  ].map((f) => (
                    <div key={f.label} className="flex items-center gap-4">
                      <label className="w-24 text-xs font-semibold text-zinc-600 shrink-0">
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        className="flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                      />
                    </div>
                  ))}
                  <div className="flex items-start gap-4">
                    <label className="w-24 text-xs font-semibold text-zinc-600 shrink-0 pt-2.5">
                      주소
                    </label>
                    <div className="flex-1 space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="우편번호"
                          readOnly
                          className="flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none rounded bg-zinc-50"
                        />
                        <button className="px-3 py-2.5 border border-zinc-900 text-xs font-semibold rounded whitespace-nowrap hover:bg-zinc-900 hover:text-white transition-colors">
                          우편번호 검색
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="기본 주소"
                        readOnly
                        className="w-full border border-zinc-200 px-3 py-2.5 text-sm outline-none rounded bg-zinc-50"
                      />
                      <input
                        type="text"
                        placeholder="상세 주소"
                        className="w-full border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button className="flex-1 py-2.5 bg-zinc-900 text-white text-sm font-bold rounded hover:bg-zinc-700 transition-colors">
                      저장
                    </button>
                    <button
                      onClick={() => setShowForm(false)}
                      className="flex-1 py-2.5 border border-zinc-300 text-sm text-zinc-600 rounded hover:border-zinc-600 transition-colors"
                    >
                      취소
                    </button>
                  </div>
                </div>
              )}

              <div className="text-center py-20 text-zinc-400">
                <p className="text-4xl mb-4">📍</p>
                <p className="text-sm font-semibold text-zinc-500 mb-1">
                  등록된 배송지가 없습니다
                </p>
                <p className="text-xs">
                  자주 사용하는 배송지를 등록해두면 편리하게 주문할 수 있습니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
