import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const FindAccountPage = () => {
  const [tab, setTab] = useState<"id" | "password">("id");
  const [submitted, setSubmitted] = useState(false);

  return (
    <SharedPageLayout>
      <div className="max-w-[480px] mx-auto px-4 py-14">
        <nav className="text-xs text-zinc-400 mb-8 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <Link to="/login" className="hover:text-zinc-700">
            로그인
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">
            {tab === "id" ? "아이디 찾기" : "비밀번호 찾기"}
          </span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          아이디 / 비밀번호 찾기
        </h1>

        {/* Tabs */}
        <div className="flex border-b border-zinc-200 mb-8">
          <button
            onClick={() => {
              setTab("id");
              setSubmitted(false);
            }}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "id" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            아이디 찾기
          </button>
          <button
            onClick={() => {
              setTab("password");
              setSubmitted(false);
            }}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "password" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            비밀번호 찾기
          </button>
        </div>

        {!submitted ? (
          tab === "id" ? (
            <div className="space-y-4">
              <p className="text-xs text-zinc-500 bg-zinc-50 rounded p-4 leading-relaxed">
                가입 시 등록하신 이름과 이메일 주소를 입력해 주세요.
                <br />
                해당 이메일로 아이디를 보내드립니다.
              </p>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  이름
                </label>
                <input
                  type="text"
                  placeholder="이름을 입력해주세요"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  이메일
                </label>
                <input
                  type="email"
                  placeholder="가입 시 입력한 이메일 주소"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors"
              >
                아이디 찾기
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-xs text-zinc-500 bg-zinc-50 rounded p-4 leading-relaxed">
                가입 시 등록하신 아이디와 이메일을 입력해 주세요.
                <br />
                임시 비밀번호를 이메일로 발송해 드립니다.
              </p>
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
                  이름
                </label>
                <input
                  type="text"
                  placeholder="이름을 입력해주세요"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                  이메일
                </label>
                <input
                  type="email"
                  placeholder="가입 시 입력한 이메일 주소"
                  className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
                />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors"
              >
                임시 비밀번호 발송
              </button>
            </div>
          )
        ) : (
          <div className="text-center py-10 space-y-4">
            <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto">
              <svg
                className="w-8 h-8 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <p className="font-semibold text-zinc-800">
              {tab === "id"
                ? "이메일을 발송했습니다"
                : "임시 비밀번호를 발송했습니다"}
            </p>
            <p className="text-xs text-zinc-500 leading-relaxed">
              입력하신 이메일로 {tab === "id" ? "아이디" : "임시 비밀번호"}가
              전송되었습니다.
              <br />
              이메일을 확인해 주세요.
            </p>
            <div className="pt-4 flex flex-col gap-2">
              <button
                onClick={() => setSubmitted(false)}
                className="w-full py-3 border border-zinc-300 text-sm text-zinc-600 rounded hover:border-zinc-600 transition-colors"
              >
                다시 시도
              </button>
              <Link
                to="/login"
                className="block w-full py-3 bg-zinc-900 text-white text-sm font-bold text-center rounded hover:bg-zinc-700 transition-colors"
              >
                로그인 하러가기
              </Link>
            </div>
          </div>
        )}

        <div className="mt-8 pt-6 border-t border-zinc-100 text-center">
          <p className="text-xs text-zinc-400">
            이메일을 받지 못하셨나요?{" "}
            <a
              href="https://pf.kakao.com/_zbUxfn"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-600 underline hover:text-zinc-900"
            >
              카카오톡 문의
            </a>
          </p>
        </div>
      </div>
    </SharedPageLayout>
  );
};
