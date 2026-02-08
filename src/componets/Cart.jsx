


const Cart = ({url,urlName,onDlt}) => {
  return (
    <div className="relative" >

        <a href={url} target="_blank" className="flex flex-col  p-6 max-w-30 rounded-3xl shadow items-center cursor-pointer bg-gray-600 justify-center">
            <div className=" rounded w-10 h-10 p-2">
            <img src={url+"/favicon.ico"} alt={url} className="w-full object-fit" />
            {/* <img src="https://facebook.com/favicon.ico" alt="" /> */}
            
        </div>

        <p className="text-white font-bold text-center">{urlName}</p>



        </a>
        <span onClick={onDlt} className="absolute top-2 right-4 text-gray-400 cursor-pointer hover:text-red-400">X</span>
      
    </div>
  )
}

export default Cart
