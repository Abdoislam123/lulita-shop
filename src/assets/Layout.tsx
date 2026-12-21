// import { Outlet } from "react-router-dom";
import CartDrawer from "../components/CartDrawer";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";


export default function Layout() {
   const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col bg-white text-black">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
