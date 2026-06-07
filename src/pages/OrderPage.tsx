import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const OrderPage = () => {
  const [payMethod, setPayMethod] = useState("card");
  const [sameAsDefault, setSameAsDefault] = useState(true);

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <Link to="/cart" className="hover:text-zinc-700">
            장바구니
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">주문서 작성</span>
        </nav>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-10 text-xs font-semibold">
          {["장바구니", "주문서 작성", "주문 완료"].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 ${i === 1 ? "text-zinc-900" : "text-zinc-300"}`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${i === 1 ? "bg-zinc-900 text-white" : "bg-zinc-200 text-zinc-400"}`}
                >
                  {i + 1}
                </span>
                <span className="hidden md:inline">{step}</span>
              </div>
              {i < 2 && <span className="text-zinc-300 mx-1">{">"}</span>}
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1 space-y-6">
            {/* Orderer info */}
            <section className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">주문자 정보</h2>
              </div>
              <div className="px-5 py-5 space-y-4">
                {[
                  { label: "이름", placeholder: "이름", type: "text" },
                  {
                    label: "연락처",
                    placeholder: "- 없이 숫자만 입력",
                    type: "tel",
                  },
                  {
                    label: "이메일",
                    placeholder: "주문 확인 이메일",
                    type: "email",
                  },
                ].map((f) => (
                  <div key={f.label} className="flex items-center gap-4">
                    <label className="w-20 text-xs font-semibold text-zinc-600 shrink-0">
                      {f.label}
                    </label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      className="flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Shipping info */}
            <section className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-zinc-900">배송지 정보</h2>
                <label className="flex items-center gap-2 text-xs text-zinc-500 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sameAsDefault}
                    onChange={() => setSameAsDefault(!sameAsDefault)}
                    className="accent-zinc-900 w-4 h-4"
                  />
                  주문자 정보와 동일
                </label>
              </div>
              <div className="px-5 py-5 space-y-4">
                {[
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
                    <label className="w-20 text-xs font-semibold text-zinc-600 shrink-0">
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
                  <label className="w-20 text-xs font-semibold text-zinc-600 shrink-0 pt-2.5">
                    주소
                  </label>
                  <div className="flex-1 space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="우편번호"
                        className="flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                        readOnly
                      />
                      <button className="px-4 py-2.5 border border-zinc-900 text-xs font-semibold text-zinc-900 hover:bg-zinc-900 hover:text-white transition-colors rounded whitespace-nowrap">
                        우편번호 검색
                      </button>
                    </div>
                    <input
                      type="text"
                      placeholder="기본 주소"
                      className="w-full border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                      readOnly
                    />
                    <input
                      type="text"
                      placeholder="상세 주소를 입력해주세요"
                      className="w-full border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <label className="w-20 text-xs font-semibold text-zinc-600 shrink-0">
                    배송 메모
                  </label>
                  <select className="flex-1 border border-zinc-200 px-3 py-2.5 text-sm outline-none focus:border-zinc-600 rounded text-zinc-500">
                    {[
                      "배송 메모를 선택해주세요",
                      "문 앞에 놓아주세요",
                      "경비실에 맡겨주세요",
                      "직접 입력",
                    ].map((opt) => (
                      <option key={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="border border-zinc-200 rounded-lg overflow-hidden">
              <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">결제 수단</h2>
              </div>
              <div className="px-5 py-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {[
                    { key: "card", label: "신용카드" },
                    { key: "bank", label: "무통장 입금" },
                    { key: "kakao", label: "카카오페이" },
                    { key: "naver", label: "네이버페이" },
                  ].map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setPayMethod(m.key)}
                      className={`py-3 text-sm font-semibold rounded border transition-all ${payMethod === m.key ? "border-zinc-900 bg-zinc-900 text-white" : "border-zinc-200 text-zinc-600 hover:border-zinc-400"}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                {payMethod === "bank" && (
                  <div className="bg-zinc-50 rounded p-4 text-xs text-zinc-600 space-y-1">
                    <p className="font-semibold text-zinc-800 mb-2">
                      무통장 입금 계좌 안내
                    </p>
                    <p>은행명: 국민은행</p>
                    <p>계좌번호: 556601-01-491718</p>
                    <p>예금주: 코어메이커스</p>
                    <p className="text-zinc-400 pt-1">
                      주문 후 24시간 이내 입금하지 않을 시 자동 취소됩니다.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Agreement */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agree"
                className="w-4 h-4 mt-0.5 accent-zinc-900"
              />
              <label
                htmlFor="agree"
                className="text-xs text-zinc-600 leading-relaxed cursor-pointer"
              >
                주문 내용을 확인하였으며,{" "}
                <Link to="/terms" className="underline hover:text-zinc-900">
                  이용약관
                </Link>{" "}
                및{" "}
                <Link to="/privacy" className="underline hover:text-zinc-900">
                  개인정보처리방침
                </Link>
                에 동의합니다.
              </label>
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="w-full md:w-72 shrink-0">
            <div className="border border-zinc-200 rounded-lg overflow-hidden sticky top-24">
              <div className="bg-zinc-50 px-5 py-4 border-b border-zinc-200">
                <h2 className="text-sm font-bold text-zinc-900">주문 상품</h2>
              </div>
              <div className="px-5 py-4 text-xs text-zinc-500 border-b border-zinc-100">
                장바구니에서 상품을 선택하고 주문해주세요.
              </div>
              <div className="px-5 py-5 space-y-3 text-sm">
                <div className="flex justify-between text-zinc-600">
                  <span>상품금액</span>
                  <span>0원</span>
                </div>
                <div className="flex justify-between text-zinc-600">
                  <span>배송비</span>
                  <span>0원</span>
                </div>
                <div className="flex justify-between font-bold text-zinc-900 pt-3 border-t border-zinc-200 text-base">
                  <span>합계</span>
                  <span>0원</span>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button className="w-full py-3.5 bg-zinc-900 text-white text-sm font-bold hover:bg-zinc-700 transition-colors rounded">
                  결제하기
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SharedPageLayout>
  );
};
