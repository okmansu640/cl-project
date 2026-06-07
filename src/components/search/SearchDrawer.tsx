import { SearchForm } from "@/components/search/SearchForm";
import { SearchKeywordSection } from "@/components/search/SearchKeywordSection";
import { useUI } from "@/contexts/UIContext";

export const SearchDrawer = () => {
  const { searchOpen, setSearchOpen } = useUI();
  return (
    <>
      {searchOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[1001]"
          onClick={() => setSearchOpen(false)}
        />
      )}
      <div
        className={`bg-white border-r-zinc-200 border-t-zinc-200 caret-transparent h-full list-disc max-w-full outline-[3px] fixed no-underline w-full z-[1002] border-r border-t top-auto transition-[right] duration-300 md:w-[480px] md:border-t-black md:border-t-0 md:top-0 ${searchOpen ? "right-0" : "-right-full md:right-[-480px]"}`}
      >
        <div className="box-border caret-transparent h-full outline-[3px] no-underline py-5 md:py-10">
          <div className="caret-transparent h-full outline-[3px] no-underline">
            <div className="caret-transparent gap-x-8 grid grid-cols-[1fr] max-h-[calc(100%_-_120px)] outline-[3px] gap-y-8 no-underline overflow-auto md:max-h-full">
              <div className="items-center box-border caret-transparent flex justify-between min-h-[auto] min-w-[auto] outline-[3px] no-underline px-[9.375px] md:px-8">
                <h2 className="caret-transparent text-zinc-900 text-lg font-semibold leading-[25.2px] min-h-[auto] min-w-[auto] outline-[3px] no-underline md:text-2xl md:leading-[33.6px]">
                  검색
                </h2>
                <button
                  onClick={() => setSearchOpen(false)}
                  className="caret-transparent min-h-[auto] min-w-[auto] outline-[3px] no-underline bg-transparent p-0"
                  aria-label="Close search"
                >
                  <img
                    src="https://c.animaapp.com/mq38aucc9K75Xv/assets/icon-6.svg"
                    alt="Icon"
                    className="box-border caret-transparent text-zinc-900 inline h-[30px] outline-[3px] no-underline align-baseline w-[30px]"
                  />
                </button>
              </div>
              <SearchForm />
              <SearchKeywordSection
                title="인기 검색어"
                contentWrapperClassName="caret-transparent outline-[3px] no-underline"
                listClassName="border-b-zinc-200 caret-transparent gap-x-3 grid grid-cols-[repeat(2,1fr)] outline-[3px] gap-y-[18px] no-underline pl-0 pb-10 border-b"
                variant="popular"
                href="/product/search.html?keyword="
                emptyText=""
              />
              <SearchKeywordSection
                title="최근 검색어"
                contentWrapperClassName="caret-transparent outline-[3px] no-underline"
                listClassName="border-b-gray-200 caret-transparent gap-x-3 grid grid-cols-[repeat(3,auto)] outline-[3px] gap-y-[18px] no-underline pl-0 pb-10 border-b"
                variant="recent"
                href=""
                emptyText="최근 검색어가 없습니다."
              />
              <SearchKeywordSection
                title="최근 본 상품"
                contentWrapperClassName="caret-transparent hidden outline-[3px] no-underline"
                listClassName="border-b-zinc-200 caret-transparent gap-x-3 grid grid-cols-[repeat(1,1fr)] outline-[3px] gap-y-3 no-underline pl-0 pb-10 border-b"
                variant=""
                href=""
                emptyText=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
