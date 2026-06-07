import { Link } from "react-router-dom";
import { SharedPageLayout } from "@/components/layout/SharedPageLayout";

export const WishlistPage = () => {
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
          <span className="text-zinc-600">위시리스트</span>
        </nav>

        <h1 className="text-xl md:text-2xl font-bold text-zinc-900 mb-8 pb-4 border-b border-zinc-200">
          위시리스트
        </h1>

        <div className="text-center py-24">
          <p className="text-5xl mb-5">🤍</p>
          <p className="font-semibold text-zinc-600 mb-2">
            위시리스트가 비어있습니다
          </p>
          <p className="text-sm text-zinc-400 mb-6">
            마음에 드는 상품의 하트 버튼을 눌러 위시리스트에 담아보세요
          </p>
          <Link
            to="/product/list"
            className="inline-block px-8 py-3 bg-zinc-900 text-white text-sm font-bold hover:bg-zinc-700 transition-colors rounded"
          >
            상품 보러 가기
          </Link>
        </div>
      </div>
    </SharedPageLayout>
  );
};
