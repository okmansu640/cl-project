import { Header } from "@/sections/Header";
import { SearchDrawer } from "@/components/search/SearchDrawer";
import { MobileMenuDrawer } from "@/sections/Header/components/MobileMenuDrawer";
import { Footer } from "@/sections/Footer";

type Props = { children: React.ReactNode };

export const SharedPageLayout = ({ children }: Props) => {
  return (
    <div className="bg-white md:min-h-screen font-pretendard">
      <Header />
      <SearchDrawer />
      <MobileMenuDrawer />
      <main className="pt-[83.9844px] md:pt-[88.9844px] min-h-[60vh]">
        {children}
      </main>
      <Footer />
    </div>
  );
};
