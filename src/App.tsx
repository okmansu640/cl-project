import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UIProvider } from "@/contexts/UIContext";
import { SkipLinks } from "@/components/navigation/SkipLinks";
import { PageShell } from "@/components/layout/PageShell";
import { Footer } from "@/sections/Footer";
import { BrandPage } from "@/pages/BrandPage";
import { ProductListPage } from "@/pages/ProductListPage";
import { SizeGuidePage } from "@/pages/SizeGuidePage";
import { CrewPage } from "@/pages/CrewPage";
import { EventPage } from "@/pages/EventPage";
import { FAQPage } from "@/pages/FAQPage";
import { TermsPage } from "@/pages/TermsPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { GuidePage } from "@/pages/GuidePage";
import { ProductDetailPage } from "@/pages/ProductDetailPage";
import { LoginPage } from "@/pages/LoginPage";
import { MyPage } from "@/pages/MyPage";
import { MyOrdersPage } from "@/pages/MyOrdersPage";
import { MyReturnsPage } from "@/pages/MyReturnsPage";
import { MyCouponsPage } from "@/pages/MyCouponsPage";
import { MyPointsPage } from "@/pages/MyPointsPage";
import { MyReviewsPage } from "@/pages/MyReviewsPage";
import { MyProfilePage } from "@/pages/MyProfilePage";
import { MyAddressesPage } from "@/pages/MyAddressesPage";
import { CartPage } from "@/pages/CartPage";
import { OrderPage } from "@/pages/OrderPage";
import { OrderCompletePage } from "@/pages/OrderCompletePage";
import { OrderLookupPage } from "@/pages/OrderLookupPage";
import { NoticePage } from "@/pages/NoticePage";
import { WishlistPage } from "@/pages/WishlistPage";
import { FindAccountPage } from "@/pages/FindAccountPage";

const HomePage = () => (
  <body className="accent-auto bg-transparent caret-transparent text-black block text-[13px] not-italic normal-nums font-normal h-[calc(100%_+_100px)] tracking-[normal] leading-[normal] list-outside list-none max-w-none min-w-0 outline-[3px] pointer-events-auto absolute text-start no-underline indent-[0px] normal-case translate-x-[-50.0%] translate-y-[-50.0%] visible w-[calc(100%_+_100px)] z-[-1] overflow-clip border-separate left-2/4 top-2/4 font-pretendard md:bg-white md:h-auto md:list-disc md:max-w-[1480px] md:min-w-full md:static md:transform-none md:w-auto md:z-auto md:overflow-visible md:left-auto md:top-auto">
    <SkipLinks />
    <PageShell />
    <Footer />
    <span className="caret-transparent list-disc outline-[3px] no-underline"></span>
    <div className="caret-transparent hidden list-disc outline-[3px] no-underline"></div>
    <div className="caret-transparent list-disc outline-[3px] no-underline"></div>
  </body>
);

export const App = () => {
  return (
    <UIProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/brand" element={<BrandPage />} />
          <Route path="/product/list" element={<ProductListPage />} />
          <Route path="/size-guide" element={<SizeGuidePage />} />
          <Route path="/crew" element={<CrewPage />} />
          <Route path="/event" element={<EventPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/guide" element={<GuidePage />} />
          <Route path="/product/detail/:id" element={<ProductDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/find-account" element={<FindAccountPage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/orders" element={<MyOrdersPage />} />
          <Route path="/mypage/returns" element={<MyReturnsPage />} />
          <Route path="/mypage/coupons" element={<MyCouponsPage />} />
          <Route path="/mypage/points" element={<MyPointsPage />} />
          <Route path="/mypage/reviews" element={<MyReviewsPage />} />
          <Route path="/mypage/profile" element={<MyProfilePage />} />
          <Route path="/mypage/addresses" element={<MyAddressesPage />} />
          <Route path="/mypage/wishlist" element={<WishlistPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/order/complete" element={<OrderCompletePage />} />
          <Route path="/order/lookup" element={<OrderLookupPage />} />
          <Route path="/notice" element={<NoticePage />} />
        </Routes>
      </BrowserRouter>
    </UIProvider>
  );
};
