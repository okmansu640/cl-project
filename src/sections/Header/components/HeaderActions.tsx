import { Link } from "react-router-dom";
import { useUI } from "@/contexts/UIContext";

export const HeaderActions = () => {
  const { setSearchOpen } = useUI();
  return (
    <div className="items-center caret-transparent gap-x-3 grid grid-flow-col h-[43.9844px] justify-end min-h-[auto] min-w-[auto] outline-[3px] gap-y-3 no-underline md:gap-x-6 md:h-[48.9844px] md:gap-y-6">
      {/* Search */}
      <div className="items-center caret-transparent flex h-[43.9844px] min-h-[auto] min-w-[auto] outline-[3px] relative no-underline md:h-[48.9844px]">
        <p className="caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline">
          <button
            onClick={() => setSearchOpen(true)}
            className="items-center caret-transparent flex outline-[3px] no-underline bg-transparent p-0"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-3.svg"
              alt="검색"
              className="box-border caret-transparent text-zinc-900 h-[25px] outline-[3px] no-underline align-baseline w-[25px]"
            />
          </button>
        </p>
      </div>
      {/* Login (mobile) */}
      <div className="items-center caret-transparent flex h-[43.9844px] min-h-[auto] min-w-[auto] outline-[3px] relative no-underline md:hidden md:h-[48.9844px]">
        <Link
          to="/login"
          className="items-center caret-transparent flex outline-[3px] no-underline"
        >
          <svg
            className="w-[25px] h-[25px] text-zinc-900"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </Link>
      </div>
      {/* MyPage (desktop) */}
      <div className="items-center caret-transparent hidden h-[43.9844px] min-h-0 min-w-0 outline-[3px] relative no-underline md:flex md:h-[48.9844px] md:min-h-[auto] md:min-w-[auto]">
        <p className="caret-transparent text-zinc-900 text-base font-semibold leading-[22.4px] min-h-0 min-w-0 outline-[3px] no-underline md:min-h-[auto] md:min-w-[auto]">
          <Link
            to="/mypage"
            className="items-center caret-transparent flex outline-[3px] no-underline"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-4.svg"
              alt="마이페이지"
              className="box-border caret-transparent h-[25px] outline-[3px] no-underline align-baseline w-[25px]"
            />
          </Link>
        </p>
      </div>
      {/* Cart */}
      <div className="items-center caret-transparent flex h-[43.9844px] min-h-[auto] min-w-[auto] outline-[3px] relative no-underline md:h-[48.9844px]">
        <p className="caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline">
          <Link
            to="/cart"
            className="items-center caret-transparent flex outline-[3px] relative no-underline"
          >
            <img
              src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-5.svg"
              alt="장바구니"
              className="box-border caret-transparent text-zinc-900 h-[25px] outline-[3px] no-underline align-baseline w-[25px]"
            />
            <span className="bg-zinc-900 box-border caret-transparent text-white block text-[10px] font-semibold h-[15px] leading-[13px] outline-[3px] absolute text-center no-underline w-[15px] border border-zinc-900 rounded-[50%] border-solid right-0 -bottom-1">
              0
            </span>
          </Link>
        </p>
      </div>
    </div>
  );
};
