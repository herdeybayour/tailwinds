import { useState } from "react";
import desserts from "../Data/dessert.js";

import DessertCard from "../component/DessertCard";
import Cart from "../component/Cart";
import OrderModal from "../component/OrderModal";
import { NameContext } from '../context/NameContext';
import { useContext } from 'react'
export default function DessertShop() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const { name } = useContext(NameContext)

  const addToCart = (dessert) => {
    const exist = cart.find((item) => item.id === dessert.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === dessert.id ? { ...item, qty: item.qty + 1 } : item,
        ),
      );
    } else {
      setCart([...cart, { ...dessert, qty: 1 }]);
    }
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) => {
          if (item.id !== id) return item
          return { ...item, qty: item.qty - 1 }
        })
        .filter((item) => item.qty > 0),
    )
  }
  const total = cart
    .reduce((acc, item) => acc + item.price * item.qty, 0)
    .toFixed(2);
  const [selected, setSelected] = useState(null);

  return (
    <div
      className="
bg-[#faf7f5] 
min-h-screen 
p-4 
sm:p-6 
lg:p-10
"
    >
      <div
        className="max-w-7xl mx-auto 
grid 
grid-cols-1 
md:grid-cols-2 
lg:grid-cols-3 
gap-10"
      >
        <div className="col-span-2">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
            Desserts
          </h1>
<h1>Welcome, {name}!</h1>
          <div
            className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-6
"
          >
            {desserts.map((item) => (
              <DessertCard
                key={item.id}
                item={item}
                cart={cart}
                addToCart={addToCart}
                decreaseQty={decreaseQty}
                setSelected={setSelected}
              />
            ))}
          </div>
        </div>

        <Cart cart={cart} total={total} setShowModal={setShowModal} />
      </div>

      {showModal && (
        <OrderModal
          cart={cart}
          total={total}
          setCart={setCart}
          setShowModal={setShowModal}
        />
      )}
      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-[90%] sm:w-100 p-6 rounded-xl">
            <img src={selected.image} className="rounded-lg mb-4" />

            <h2 className="text-xl font-bold">{selected.name}</h2>
            <h1>welcome, {name}!</h1>

            <p className="text-gray-500 mt-2">{selected.description}</p>

            <p className="text-orange-600 font-bold mt-3">${selected.price}</p>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full bg-orange-600 text-white py-2 rounded-full"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
