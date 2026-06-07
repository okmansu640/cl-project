import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const OrderLookupPage = () => {
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState<"member" | "guest">("member");

  return (
    <SharedPageLayout>
      <div className="max-w-[480px] mx-auto px-4 py-14">
        <nav className="text-xs text-zinc-400 mb-8 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">주문조회</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          주문조회
        </h1>

        {/* Tab */}
        <div className="flex border-b border-zinc-200 mb-8">
          <button
            onClick={() => setTab("member")}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "member" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            회원 로그인
          </button>
          <button
            onClick={() => setTab("guest")}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "guest" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            비회원 조회
          </button>
        </div>

        {!submitted ? (
          tab === "member" ? (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  아이디
                </label>
                <input
                  type="text"
                  placeholder="아이디를 입력해주세요"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  비밀번호
                </label>
                <input
                  type="password"
                  placeholder="비밀번호를 입력해주세요"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors"
              >
                로그인 후 조회
              </button>
              <div className="text-center pt-2">
                <Link
                  to="/login"
                  className="text-xs text-zinc-400 underline hover:text-zinc-700"
                >
                  회원가입 / 아이디・비밀번호 찾기
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-zinc-50 rounded-lg p-4 text-xs text-zinc-500 leading-relaxed mb-2">
                비회원 주문 시 받으신 주문번호와 주문 시 입력하신 비밀번호를
                입력해주세요.
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  주문번호
                </label>
                <input
                  type="text"
                  placeholder="주문번호를 입력해주세요"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  주문 비밀번호
                </label>
                <input
                  type="password"
                  placeholder="주문 시 설정한 비밀번호"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors"
              >
                주문조회
              </button>
            </div>
          )
        ) : (
          <div className="text-center py-12">
            <p className="text-4xl mb-4">📦</p>
            <p className="font-semibold text-zinc-700 mb-2">
              조회된 주문이 없습니다
            </p>
            <p className="text-xs text-zinc-400 mb-6">
              주문번호 또는 비밀번호를 다시 확인해주세요
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 border border-zinc-900 text-sm font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors rounded"
            >
              다시 조회
            </button>
          </div>
        )}
      </div>
    </SharedPageLayout>
  );
};
