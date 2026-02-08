import Cart from "./Cart";
const CartContainer = ({ carts ,dltFromCart}) => {
  return (
    <>
      {carts.length > 0 && (
        <div className=" flex items-start justify-center w-full p-6">
          <div className="grid grid-cols-2 md:grid-cols-4  p-4  rounded gap-5 ">
            {carts.map((item, index) => {
              return <Cart url={item.url} urlName={item.name} key={index} onDlt={()=>dltFromCart(index)} />;
            })}
          </div>

        </div>
      )}
    </>
  );
};

export default CartContainer;
