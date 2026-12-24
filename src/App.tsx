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
        { path: "contact", element: <Contact /> },
{ path: "checkout", element: <Checkout /> },
{ path: "order-success", element: <OrderSuccess /> },
      { path: "about", element: <About /> },
    ],
  },
]);
  return (
    <CartProvider>
      <FavoritesProvider>
        <RouterProvider router={router} />
      </FavoritesProvider>
      
    </CartProvider>
  );
}

