import { useCart } from "../context/CartContext";

export default function Home() {
  const { addItem } = useCart();
  return (
    <button
      onClick={() =>
        addItem({
          id: "1",
          name: "Hydrating Serum",
          price: 450,
          image: "https://picsum.photos/seed/serum/200/200",
        })
      }
      className="m-6 rounded-lg bg-brand px-6 py-3 hover:bg-brand-dark"
    >
      Test add to cart
    </button>
  );
}
