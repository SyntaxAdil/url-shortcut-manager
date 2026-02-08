import { useEffect, useState } from "react";
import Input from "./componets/Input";
import CartContainer from "./componets/CartContainer";

const App = () => {
  const [carts, setCarts] = useState(() => {
    try {
      let store = localStorage.getItem("carts");
      return store ? JSON.parse(store) : [];
    } catch (err) {
      console.log(err);
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carts", JSON.stringify(carts));
  }, [carts]);

  function addToCart(name, url) {
    setCarts((prev) => [...prev, { name, url }]);
  }
  function dltFromCart(dltIndex){
    setCarts((prev)=> prev.filter((_,index)=>index!==dltIndex))
  }
  return (
    <div className="bg-indigo-950 min-h-screen w-full text-white">
      <h1 className="text-center pt-20 text-3xl font-bold">
        Your Favourite site
      </h1>
      <Input addToCart={addToCart} />
      <CartContainer carts={carts} dltFromCart={dltFromCart} />


      <small className="text-center block mt-3 select-none  text-neutral-300">&copy;Abdur Rahman Adil</small>
    </div>
  );
};

export default App;
