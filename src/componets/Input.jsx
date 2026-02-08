import { useState } from "react";



const Input = ({addToCart}) => {
     const [siteName, setSiteName] = useState("");
  const [siteUrl, setSiteUrl] = useState("");
    const [showForm,setShowForm]=useState(false);
    


    const handleSubmit=(e) => {
        e.preventDefault()
        if(!siteName || !siteUrl) return


        addToCart(siteName,siteUrl);

        setSiteName("")
        setSiteUrl("")
        setShowForm(false)
    }
    
    return (
    <div>

        <button className="text-4xl cursor-pointer bg-indigo-400 w-10 h-10 rounded-full fixed  bottom-10 right-10 flex items-center justify-center leading-0  shadow " onClick={()=>setShowForm(prev=>!prev)}>+</button>
     {showForm && (
        <div>
             <form className="bg-white  max-w-fit rounded-xl p-4 fixed top-1/2  left-1/2 -translate-y-1/2 -translate-x-1/2" onSubmit={handleSubmit}>
        <h1 className="text-gray-900 text-xl mb-4">
          Enter your shortcut detailes
        </h1>
        <input
          className="outline-0 border border-gray-900 w-full mb-4 rounded placeholder:text-gray-600 px-4 py-1 text-sm text-gray-500"
          type="name"
          placeholder="Site Name"
          value={siteName}
          onChange={(e)=>setSiteName(e.target.value)}
        />
        <input
          className="outline-0 border border-gray-900 w-full mb-4 rounded placeholder:text-gray-600 px-4 py-1 text-sm text-gray-500"
          type="url"
          placeholder="Site Url"
          value={siteUrl}
          onChange={(e)=>setSiteUrl(e.target.value)}
        />
        <button className="px-4 py-2 w-full bg-gray-900 rounded cursor-pointer font-semibold">
          Add
        </button>

        <span onClick={()=>setShowForm(prev=>!prev)} className="cursor-pointer text-xl text-red-500 absolute top-2 right-3"> X </span>
      </form>
        </div>
     )}
    </div>
  );
};

export default Input;
