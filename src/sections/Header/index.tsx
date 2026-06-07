import { AnnouncementBar } from "@/sections/Header/components/AnnouncementBar";
import { MainNavigation } from "@/sections/Header/components/MainNavigation";

export const Header = () => {
  return (
    <header className="caret-transparent list-disc outline-[3px] fixed no-underline w-full z-[100] left-0 top-0">
      <div className="caret-transparent outline-[3px] no-underline">
        <AnnouncementBar />
        <MainNavigation />
      </div>
    </header>
  );
};
