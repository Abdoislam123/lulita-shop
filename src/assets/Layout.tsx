import { Outlet } from "react-router-dom";
import CartDrawer from "../components/CartDrawer";
import Navbar from "./common/Navbar";
import Footer from "./common/Footer";

export default function Layout() {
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
