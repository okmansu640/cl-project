import { useState } from "react";
import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

type CartItem = {
  id: string;
  name: string;
  option: string;
  price: number;
  qty: number;
  image: string;
};

const SAMPLE_ITEMS: CartItem[] = [
  {
    id: "50",
    name: "엑슬리퍼 맥스 아치쿠션 슬리퍼 1+1 Xlipper MAX",
    option: "블랙 / 270",
    price: 1,
    qty: 1,
    image:
      "https://c.animaapp.com/mq38aucc9K75Xv/assets/77643a5dbd6db5d70eca8f02b1646a89.png",
  },
];

export const CartPage = () => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [checked, setChecked] = useState<string[]>([]);

  const total = items
    .filter((i) => checked.includes(i.id))
    .reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = total > 0 && total < 30000 ? 3000 : 0;
  const finalTotal = total + delivery;

  const changeQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i,
      ),
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    setChecked((prev) => prev.filter((c) => c !== id));
  };

  const toggleAll = () => {
    setChecked(checked.length === items.length ? [] : items.map((i) => i.id));
  };

  return (
    <SharedPageLayout>
      <div className="max-w-[1480px] mx-auto px-4 md:px-8 py-10">
        <nav className="text-xs text-zinc-400 mb-6 flex items-center gap-1">
          <Link to="/" className="hover:text-zinc-700">
            홈
          </Link>
          <span>{">"}</span>
          <span className="text-zinc-600">장바구니</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          장바구니
        </h1>

        {/* Purchase steps */}
        <div className="flex items-center justify-center gap-0 md:gap-4 mb-10 text-xs font-semibold">
          {["장바구니", "주문서 작성", "주문 완료"].map((step, i) => (
            <div key={step} className="flex items-center gap-2 md:gap-4">
              <div
                className={`flex items-center gap-2 ${i === 0 ? "text-zinc-900" : "text-zinc-300"}`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${i === 0 ? "bg-zinc-900 text-white" : "bg-zinc-200 text-zinc-400"}`}
                >
                  {i + 1}
                </span>
                <span className="hidden md:inline">{step}</span>
              </div>
              {i < 2 && <span className="text-zinc-300 mx-1">{">"}</span>}
            </div>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-4xl mb-4">🛒</p>
            <p className="font-semibold text-zinc-600 mb-2">
              장바구니가 비어있습니다
            </p>
            <p className="text-sm text-zinc-400 mb-6">
              원하시는 상품을 장바구니에 담아보세요
            </p>
            <Link
              to="/product/list"
              className="inline-block px-8 py-3 bg-zinc-900 text-white text-sm font-bold hover:bg-zinc-700 transition-colors"
            >
              쇼핑 계속하기
            </Link>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-8">
            {/* Cart items */}
            <div className="flex-1">
              <div className="flex items-center gap-3 pb-3 border-b border-zinc-200 mb-4">
                <input
                  type="checkbox"
                  checked={checked.length === items.length}
                  onChange={toggleAll}
                  className="w-4 h-4 accent-zinc-900"
                />
                <span className="text-xs text-zinc-600">
                  전체선택 ({checked.length}/{items.length})
                </span>
                <button className="ml-auto text-xs text-zinc-400 hover:text-zinc-700 border border-zinc-200 px-3 py-1.5">
                  선택삭제
                </button>
              </div>

              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-5 border-b border-zinc-100"
                >
                  <input
                    type="checkbox"
                    checked={checked.includes(item.id)}
                    onChange={() =>
                      setChecked((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((c) => c !== item.id)
                          : [...prev, item.id],
                      )
                    }
                    className="w-4 h-4 accent-zinc-900 mt-1 shrink-0"
                  />
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded border border-zinc-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/detail/${item.id}`}
                      className="text-sm font-semibold text-zinc-900 hover:text-zinc-600 line-clamp-2 leading-snug"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-zinc-400 mt-1">{item.option}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-zinc-200 rounded">
                        <button
                          onClick={() => changeQty(item.id, -1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 text-base"
                        >
                          −
                        </button>
                        <span className="w-8 text-center text-xs font-semibold">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => changeQty(item.id, 1)}
                          className="w-7 h-7 flex items-center justify-center text-zinc-500 hover:bg-zinc-50 text-base"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-sm font-bold text-zinc-900">
                        {(item.price * item.qty).toLocaleString()}원
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-zinc-300 hover:text-zinc-600 shrink-0 self-start"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="w-full md:w-72 shrink-0">
              <div className="border border-zinc-200 rounded-lg overflow-hidden sticky top-24">
                <div className="bg-zinc-50 px-5 py-4 border-b border-zinc-200">
                  <h2 className="text-sm font-bold text-zinc-900">주문 요약</h2>
                </div>
                <div className="px-5 py-5 space-y-3 text-sm">
                  <div className="flex justify-between text-zinc-600">
                    <span>상품금액</span>
                    <span>{total.toLocaleString()}원</span>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <span>배송비</span>
                    <span>
                      {delivery > 0
                        ? `+${delivery.toLocaleString()}원`
                        : "무료"}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold text-zinc-900 pt-3 border-t border-zinc-200 text-base">
                    <span>합계</span>
                    <span>{finalTotal.toLocaleString()}원</span>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <Link
                    to="/order"
                    className="block w-full py-3.5 bg-zinc-900 text-white text-sm font-bold text-center hover:bg-zinc-700 transition-colors rounded"
                  >
                    주문하기 ({checked.length}개)
                  </Link>
                  <Link
                    to="/product/list"
                    className="block w-full py-3 text-center text-xs text-zinc-400 hover:text-zinc-700 mt-2"
                  >
                    쇼핑 계속하기
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SharedPageLayout>
  );
};
