import {createBrowserRouter , RouterProvider} from'react-router-dom';
import Layout from './assets/Layout';
import Home from './assets/pages/Home';
import About from './assets/pages/About';
import { CartProvider } from "./assets/context/CartContext";
export default function App() {
  const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
    ],
  },
]);
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}

