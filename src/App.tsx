import {createBrowserRouter , RouterProvider} from'react-router-dom';
import Layout from './assets/Layout';
import Home from './assets/pages/Home';
import About from './assets/pages/About';
import { CartProvider } from "./assets/context/CartContext";
import Shop from './assets/pages/Shop';
import { FavoritesProvider } from './assets/context/FavoritesContext';
import ProductDetails from './assets/pages/ProductDetails';
import Cart from './assets/pages/Cart';
import Checkout from './assets/pages/Checkout';
import OrderSuccess from './assets/pages/OrderSuccess';
import Contact from './assets/pages/Contact';
import FAQ from './assets/pages/FAQ';
import Shipping from './assets/pages/Shipping';
import Login from './assets/pages/Login';
import Register from './assets/pages/Register';
import SplashScreen from "./components/SplashScreen";
import Favorites from "./assets/pages/Favorites";
import NotFound from "./assets/pages/NotFound";
import { ThemeProvider } from "./assets/context/ThemeContext";
import { LanguageProvider } from "./assets/context/LanguageContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
       { path: "shop", element: <Shop /> },
        { path: "shop/:category", element: <Shop /> },
        { path: "product/:id", element: <ProductDetails /> },
        { path: "cart", element: <Cart /> },
        { path: "faq", element: <FAQ /> },
{ path: "shipping", element: <Shipping /> },
{ path: "login", element: <Login /> },
{ path: "register", element: <Register /> },
        { path: "contact", element: <Contact /> },
{ path: "checkout", element: <Checkout /> },
{ path: "order-success", element: <OrderSuccess /> },
      { path: "about", element: <About /> },
      { path: "favorites", element: <Favorites /> },
{ path: "*", element: <NotFound /> },
    ],
  },
]);
  return (
     <LanguageProvider>
    <ThemeProvider>
    <ToastContainer
  position="top-right"
  autoClose={2500}
  hideProgressBar
  closeButton={false}
  toastClassName="lulita-toast"
  pauseOnHover={false}
  limit={3}
/>
    <CartProvider>
      <FavoritesProvider>
        <SplashScreen />
        <RouterProvider router={router} />
      </FavoritesProvider>
    </CartProvider>
    </ThemeProvider>
    </LanguageProvider>
  );
}

