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
  { label: "회원정보 수정", href: "/mypage/profile", active: true },
  { label: "배송지 관리", href: "/mypage/addresses" },
];

export const MyProfilePage = () => {
  const [showPwChange, setShowPwChange] = useState(false);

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
          <span className="text-zinc-600">회원정보 수정</span>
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
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">
                  회원정보 수정
                </h2>
              </div>
              <div className="px-5 py-6 space-y-5">
                {[
                  {
                    label: "이름",
                    placeholder: "이름",
                    type: "text",
                    readOnly: false,
                  },
                  {
                    label: "아이디",
                    placeholder: "아이디",
                    type: "text",
                    readOnly: true,
                  },
                  {
                    label: "이메일",
                    placeholder: "이메일 주소",
                    type: "email",
                    readOnly: false,
                  },
                  {
                    label: "휴대폰번호",
                    placeholder: "- 없이 숫자만 입력",
                    type: "tel",
                    readOnly: false,
                  },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-4">
                    <label className="w-28 text-xs font-semibold text-zinc-600 shrink-0">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      readOnly={f.readOnly}
                      className={`flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none rounded ${f.readOnly ? "bg-zinc-50 text-zinc-400 cursor-not-allowed" : "focus:border-zinc-600"}`}
                    />
                  </div>
                ))}

                {/* Password change toggle */}
                <div className="flex items-center gap-4">
                  <label className="w-28 text-xs font-semibold text-zinc-600 shrink-0">
                    비밀번호
                  </label>
                  <button
                    onClick={() => setShowPwChange(!showPwChange)}
                    className="text-xs text-zinc-500 border border-zinc-300 px-3 py-2 rounded hover:border-zinc-600 hover:text-zinc-800 transition-colors"
                  >
                    {showPwChange ? "취소" : "비밀번호 변경"}
                  </button>
                </div>
                {showPwChange && (
                  <div className="ml-32 space-y-3">
                    {["현재 비밀번호", "새 비밀번호", "새 비밀번호 확인"].map(
                      (label) => (
                        <div key={label}>
                          <label className="block text-xs text-zinc-500 mb-1">
                            {label}
                          </label>
                          <input
                            type="password"
                            placeholder={label}
                            className="w-full border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                          />
                        </div>
                      ),
                    )}
                  </div>
                )}

                <div className="pt-4 flex gap-3">
                  <button className="flex-1 py-3 bg-zinc-900 text-white text-sm font-bold rounded hover:bg-zinc-700 transition-colors">
                    저장하기
                  </button>
                </div>

                {/* Withdraw */}
                <div className="pt-4 border-t border-zinc-100 text-center">
                  <button className="text-xs text-zinc-400 underline hover:text-zinc-600 transition-colors">
                    회원 탈퇴
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
