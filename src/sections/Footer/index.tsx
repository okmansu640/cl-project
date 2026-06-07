import { FooterInfoColumns } from "@/sections/Footer/components/FooterInfoColumns";
import { FooterLinksAndCompany } from "@/sections/Footer/components/FooterLinksAndCompany";
import { FloatingQuickNav } from "@/components/navigation/FloatingQuickNav";
import { PaymentOverlay } from "@/sections/Footer/components/PaymentOverlay";

export const Footer = () => {
  return (
    <footer className="caret-transparent list-disc outline-[3px] no-underline mt-[100px] md:mt-[150px]">
      <div className="caret-transparent outline-[3px] no-underline py-8">
        <div className="caret-transparent outline-[3px] no-underline">
          <div className="box-border caret-transparent outline-[3px] no-underline px-[9.375px] md:px-8">
            <div className="caret-transparent gap-x-4 flex flex-col justify-between outline-[3px] gap-y-4 no-underline md:gap-x-[normal] md:flex-row md:gap-y-[normal]">
              <FooterInfoColumns />
              <FooterLinksAndCompany />
            </div>
            <div className="caret-transparent outline-[3px] no-underline"></div>
          </div>
        </div>
        <FloatingQuickNav />
        <PaymentOverlay />
        <div className="bg-black/30 caret-transparent hidden h-full opacity-80 outline-[3px] fixed no-underline w-full z-[1000] inset-0"></div>
      </div>
    </footer>
  );
};
