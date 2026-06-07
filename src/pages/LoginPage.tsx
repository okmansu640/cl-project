import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const LoginPage = () => {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPw, setShowPw] = useState(false);

  return (
    <SharedPageLayout>
      <div className="max-w-[480px] mx-auto px-4 py-14">
        {/* Breadcrumb */}
        <nav className="text-xs text-zinc-400 mb-8 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">로그인</span>
        </nav>

        {/* Tab switcher */}
        <div className="flex border-b border-zinc-200 mb-8">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "login" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            로그인
          </button>
          <button
            onClick={() => setTab("register")}
            className={`flex-1 py-3 text-sm font-semibold border-b-2 transition-colors ${tab === "register" ? "border-zinc-900 text-zinc-900" : "border-transparent text-zinc-400"}`}
          >
            회원가입
          </button>
        </div>

        {tab === "login" ? (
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
            <div className="relative">
              <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
                비밀번호
              </label>
              <input
                type={showPw ? "text" : "password"}
                placeholder="비밀번호를 입력해주세요"
                className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded pr-12"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-4 bottom-3 text-zinc-400 text-xs"
              >
                {showPw ? "숨김" : "보기"}
              </button>
            </div>

            <button className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors">
              로그인
            </button>

            <div className="flex items-center gap-2 text-xs text-zinc-400 justify-center pt-1">
              <Link to="/find-account" className="hover:text-zinc-700">
                아이디 찾기
              </Link>
              <span>|</span>
              <Link to="/find-account" className="hover:text-zinc-700">
                비밀번호 찾기
              </Link>
              <span>|</span>
              <button
                onClick={() => setTab("register")}
                className="hover:text-zinc-700"
              >
                회원가입
              </button>
            </div>

            <div className="pt-4 border-t border-zinc-100">
              <p className="text-xs text-center text-zinc-400 mb-3">
                간편 로그인
              </p>
              <div className="flex gap-3">
                <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors">
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/78b0e0416fcd518d38cf3f9f5fa96bce.png"
                    className="w-5 h-5"
                    alt="kakao"
                  />
                  카카오 로그인
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded border border-zinc-200 text-xs font-semibold text-zinc-700 hover:bg-zinc-50 transition-colors">
                  <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px] font-black">
                    N
                  </span>
                  네이버 로그인
                </button>
              </div>
            </div>

            <div className="pt-4">
              <Link
                to="/order/lookup"
                className="block w-full py-3 text-center border border-zinc-200 text-xs font-semibold text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 transition-colors rounded"
              >
                비회원 주문조회
              </Link>
            </div>
          </div>
        ) : (
          <RegisterForm />
        )}
      </div>
    </SharedPageLayout>
  );
};

const RegisterForm = () => {
  const [agreed, setAgreed] = useState({
    all: false,
    terms: false,
    privacy: false,
    marketing: false,
  });

  const toggleAll = () => {
    const val = !agreed.all;
    setAgreed({ all: val, terms: val, privacy: val, marketing: val });
  };

  return (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          이름 <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="이름을 입력해주세요"
          className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          아이디 <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="영문/숫자 4~20자"
            className="flex-1 border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
          />
          <button className="px-4 py-3 border border-zinc-900 text-xs font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors rounded whitespace-nowrap">
            중복확인
          </button>
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          비밀번호 <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          placeholder="영문/숫자/특수문자 포함 8~20자"
          className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          비밀번호 확인 <span className="text-red-500">*</span>
        </label>
        <input
          type="password"
          placeholder="비밀번호를 다시 입력해주세요"
          className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          이메일 <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          placeholder="이메일 주소를 입력해주세요"
          className="w-full border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-zinc-600 mb-1.5">
          휴대폰번호 <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-2">
          <input
            type="tel"
            placeholder="- 없이 숫자만 입력"
            className="flex-1 border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-zinc-600 rounded"
          />
          <button className="px-4 py-3 border border-zinc-900 text-xs font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors rounded whitespace-nowrap">
            인증번호 발송
          </button>
        </div>
      </div>

      {/* Agreements */}
      <div className="pt-2 border-t border-zinc-100 space-y-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed.all}
            onChange={toggleAll}
            className="w-4 h-4 accent-zinc-900"
          />
          <span className="text-sm font-bold text-zinc-900">전체 동의</span>
        </label>
        {[
          {
            key: "terms" as const,
            label: "이용약관 동의",
            href: "/terms",
            required: true,
          },
          {
            key: "privacy" as const,
            label: "개인정보처리방침 동의",
            href: "/privacy",
            required: true,
          },
          {
            key: "marketing" as const,
            label: "마케팅 정보 수신 동의",
            href: "#",
            required: false,
          },
        ].map((item) => (
          <label
            key={item.key}
            className="flex items-center gap-3 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={agreed[item.key]}
              onChange={() =>
                setAgreed((prev) => ({
                  ...prev,
                  [item.key]: !prev[item.key],
                  all: false,
                }))
              }
              className="w-4 h-4 accent-zinc-900"
            />
            <span className="text-xs text-zinc-600 flex-1">
              {item.required ? (
                <span className="text-red-500 mr-1">[필수]</span>
              ) : (
                <span className="text-zinc-400 mr-1">[선택]</span>
              )}
              {item.label}
            </span>
            <Link
              to={item.href}
              className="text-xs text-zinc-400 underline hover:text-zinc-600"
            >
              보기
            </Link>
          </label>
        ))}
      </div>

      <button className="w-full bg-zinc-900 text-white py-3.5 text-sm font-bold rounded hover:bg-zinc-700 transition-colors">
        회원가입 완료
      </button>
    </div>
  );
};
