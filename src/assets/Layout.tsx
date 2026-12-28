import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AnnouncementBar from "../components/AnnouncementBar";
import Navbar from "../assets/common/Navbar";
import Footer from "../assets/common/Footer";
import CartDrawer from "../components/CartDrawer";
import WhatsAppButton from "../components/WhatsAppButton";
import BottomNav from "../components/BottomNav";

export default function Layout() {
  const { pathname } = useLocation();

  // رجّع الصفحة لفوق عند التنقل
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-white text-black pb-16 md:pb-0">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BottomNav />
      <CartDrawer />
      <WhatsAppButton />
    </div>
  );
}