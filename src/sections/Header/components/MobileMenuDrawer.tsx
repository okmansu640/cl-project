import { MobileMenuHeader } from "@/sections/Header/components/MobileMenuHeader";
import { MobileMenuLinks } from "@/sections/Header/components/MobileMenuLinks";
import { MobileAccountLinks } from "@/sections/Header/components/MobileAccountLinks";
import { MobileSubMenuPanel } from "@/sections/Header/components/MobileSubMenuPanel";
import { useUI } from "@/contexts/UIContext";

export const MobileMenuDrawer = () => {
  const { menuOpen, setMenuOpen } = useUI();
  return (
    <>
      {/* Backdrop */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[197]"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        className={`bg-white border-t-zinc-200 box-border caret-transparent h-full list-disc max-w-full outline-[3px] fixed no-underline w-full z-[198] border-r-black border-r-0 border-t top-[83.9844px] transition-[left] duration-300 md:border-r-zinc-200 md:max-w-[500px] md:w-[480px] md:z-[200] md:border-r md:top-0 ${menuOpen ? "left-0" : "-left-full"}`}
      >
        <div className="caret-transparent h-full outline-[3px] no-underline w-full">
          <div className="caret-transparent h-full outline-[3px] no-underline w-full">
            <div className="box-border caret-transparent h-full max-h-[calc(100%_-_50px)] outline-[3px] overflow-x-hidden overflow-y-auto relative no-underline pt-3 pb-6 px-[9.375px] md:px-8">
              <MobileMenuHeader />
              <MobileMenuLinks />
              <MobileAccountLinks />
              <MobileSubMenuPanel
                rootVariant="closed"
                spacingVariant="desktopOffset"
                items={[
                  {
                    href: "/product/list.html?cate_no=24",
                    label: "엑슬리퍼 (Xlipper)",
                    variant: "productActive",
                  },
                ]}
              />
              <MobileSubMenuPanel
                rootVariant="open"
                spacingVariant="default"
                items={[
                  {
                    href: "/product/list.html?cate_no=24",
                    label: "엑슬리퍼 (Xlipper)",
                    variant: "product",
                  },
                ]}
              />
              <MobileSubMenuPanel
                rootVariant="open"
                spacingVariant="default"
                items={[
                  {
                    href: "/product/list.html?cate_no=24",
                    label: "엑슬리퍼 (Xlipper)",
                    variant: "link",
                  },
                ]}
              />
              <MobileSubMenuPanel
                rootVariant="open"
                spacingVariant="desktopOffset"
                title="COMMUNITY"
                items={[
                  {
                    href: "/board/gallery/list.html?board_no=12",
                    label: "Xlipper crew",
                    variant: "section",
                  },
                  {
                    href: "/board/free/list.html?board_no=1",
                    label: "공지사항",
                    variant: "section",
                  },
                  {
                    href: "/board/review/list.html?board_no=4",
                    label: "사용후기",
                    variant: "section",
                  },
                  {
                    href: "/board/product/list.html?board_no=6",
                    label: "문의하기",
                    variant: "section",
                  },
                  {
                    href: "/board/gallery/list.html?board_no=8",
                    label: "사이즈 가이드",
                    variant: "section",
                  },
                  {
                    href: "/board/free/list.html?board_no=2",
                    label: "이벤트",
                    variant: "section",
                  },
                  {
                    href: "/board/faq/list.html?board_no=3",
                    label: "FAQ",
                    variant: "section",
                  },
                ]}
              />
              <MobileSubMenuPanel
                rootVariant="open"
                spacingVariant="desktopOffset"
                title="BRAND"
                items={[
                  { href: "/brand", label: "ABOUT", variant: "section" },
                  { href: "/map", label: "STOCKIST", variant: "section" },
                ]}
              />
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
