import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import CartDrawer from "../components/CartDrawer";
import Navbar from "./Navbar";
import Footer from "./Footer";

//********* */


// import React, { useState } from "react";

// import CartDrawer from '../components/CartDrawer';
// import { Outlet } from "react-router-dom";
// import Navbar from "./Navbar";
// import Footer from "./Footer";

const PublicLayout2 = () => {
   const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Elegant Silk Saree",
      image: "/src/assets/images/img1.jpg",
      price: 3499,
      quantity: 1,
    },
    {
      id: 2,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
  
  ]);
  return (
    <>
      <Navbar />
      <main className="">
        <Outlet />
      </main>
      <Footer />

        <header className="bg-white shadow p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Ansari Handloom</h1>
        <button
          onClick={() => setCartOpen(true)}
          className="relative text-gray-700 hover:text-pink-600"
        >
          🛒 Cart
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full px-2">
              {cartItems.length}
            </span>
          )}
        </button>
      </header>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
    </>
  );
};
// export default PublicLayout;


// ***********************

const PublicLayout = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Elegant Silk Saree",
      image: "/src/assets/images/img1.jpg",
      price: 3499,
      quantity: 1,
    },
    {
      id: 2,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
      {
      id: 3,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
    {
      id: 4,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
    {
      id: 5,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
    {
      id: 22,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
    {
      id: 24,
      name: "Chanderi Suit",
      image: "/src/assets/images/img2.jpg",
      price: 2499,
      quantity: 2,
    },
  ]);

  return (
    <>
      {/* Navbar receives props */}
      <Navbar cartItems={cartItems} onCartOpen={() => setCartOpen(true)} />

      <main>
        <Outlet />
      </main>

      <Footer />

      {/* Cart Drawer stays in layout */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />
    </>
  );
};

export default PublicLayout;


