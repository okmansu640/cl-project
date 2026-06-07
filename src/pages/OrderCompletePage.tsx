import { Link, useSearchParams } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const OrderCompletePage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId") || `ORD${Date.now()}`;

  return (
    <SharedPageLayout>
      <div className="max-w-[600px] mx-auto px-4 py-14">
        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12 text-xs font-semibold">
          {["장바구니", "주문서 작성", "주문 완료"].map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <div
                className={`flex items-center gap-2 ${i === 2 ? "text-zinc-900" : "text-zinc-300"}`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${i === 2 ? "bg-zinc-900 text-white" : "bg-zinc-200 text-zinc-400"}`}
                >
                  {i + 1}
                </span>
                <span className="hidden md:inline">{step}</span>
              </div>
              {i < 2 && <span className="text-zinc-300 mx-1">{">"}</span>}
            </div>
          ))}
        </div>

        <div className="text-center">
          <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-zinc-900 mb-2">
            주문이 완료되었습니다
          </h1>
          <p className="text-sm text-zinc-500 mb-8">
            주문해 주셔서 감사합니다. 빠르게 준비하겠습니다!
          </p>
        </div>

        {/* Order info card */}
        <div className="border border-zinc-200 rounded-lg overflow-hidden mb-8">
          <div className="bg-zinc-50 px-5 py-3.5 border-b border-zinc-200">
            <h2 className="text-sm font-bold text-zinc-900">주문 정보</h2>
          </div>
          <div className="px-5 py-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-zinc-500">주문번호</span>
              <span className="font-semibold text-zinc-900">{orderId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">주문일시</span>
              <span className="font-semibold text-zinc-900">
                {new Date().toLocaleDateString("ko-KR")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500">결제상태</span>
              <span className="font-semibold text-green-600">결제완료</span>
            </div>
          </div>
        </div>

        {/* Info box */}
        <div className="bg-zinc-50 rounded-lg p-4 mb-8 text-xs text-zinc-500 space-y-1.5 leading-relaxed">
          <p className="font-semibold text-zinc-700 mb-2">배송 안내</p>
          <p>• 평일 오전 11시 이전 결제 완료 건은 당일 출고됩니다.</p>
          <p>• 배송은 로젠택배 또는 한진택배로 진행됩니다.</p>
          <p>• 출고 후 1~3 영업일 내 수령 가능합니다.</p>
          <p>• 무통장 입금은 24시간 이내 미입금 시 자동 취소됩니다.</p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/mypage/orders"
            className="flex-1 py-3.5 border border-zinc-900 text-sm font-bold text-zinc-900 text-center rounded hover:bg-zinc-50 transition-colors"
          >
            주문 내역 보기
          </Link>
          <Link
            to="/product/list"
            className="flex-1 py-3.5 bg-zinc-900 text-white text-sm font-bold text-center rounded hover:bg-zinc-700 transition-colors"
          >
            계속 쇼핑하기
          </Link>
        </div>
      </div>
    </SharedPageLayout>
  );
};
