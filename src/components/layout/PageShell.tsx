import { Header } from "@/sections/Header";
import { SearchDrawer } from "@/components/search/SearchDrawer";
import { MobileMenuDrawer } from "@/sections/Header/components/MobileMenuDrawer";
import { MainContent } from "@/components/layout/MainContent";

export const PageShell = () => {
  return (
    <div className="bg-white caret-transparent h-1.5 list-none min-h-[auto] min-w-[auto] opacity-80 outline-[3px] static text-center no-underline w-1.5 border border-zinc-900 mx-0 rounded-[40px] border-solid md:bg-transparent md:h-full md:list-disc md:min-h-0 md:min-w-0 md:opacity-100 md:relative md:text-start md:w-full md:mx-auto md:rounded-none md:border-0 md:border-none md:border-black">
      <div className="bg-white caret-transparent block h-1.5 list-none min-h-[auto] min-w-[auto] opacity-80 outline-[3px] static text-center no-underline w-1.5 z-auto border border-zinc-900 rounded-[40px] border-solid left-auto top-auto md:hidden md:h-full md:list-disc md:min-h-0 md:min-w-0 md:opacity-100 md:fixed md:text-start md:w-full md:z-[1000000] md:rounded-none md:border-0 md:border-none md:border-black md:left-2/4 md:top-2/4"></div>
      <Header />
      <SearchDrawer />
      <MobileMenuDrawer />
      <MainContent />
    </div>
  );
};
