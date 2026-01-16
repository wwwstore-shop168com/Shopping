import React, { useState, createContext } from "react";

export const CardContext = createContext();

export const Provider = ({ children }) => {
  const [card, setcard] = useState([]);
  const [toast, setToast] = useState(false);

   // 🔍 SEARCH STATE
  const [search, setSearch] = useState("");

  const Addtocard = (result) => {
    setcard([...card, result]); 
    setToast(true); // show toast
    // Hide toast after 2 seconds
    setTimeout(() => setToast(false), 2000);
  };

//  Remove function  
 const Removeitem =(id)=>{
    const newCard = card.filter(item => item.id !== id);
    setcard(newCard) 
 }

 //check out 

  const clearCart = () => {
    alert("order Successful!")
     setcard([]);
  };

 const totalPrice = card.reduce((total, item) => {
  const price = parseFloat(item.price.replace("$", ""));
  return total + price;
   }, 0);

  return (
    <CardContext.Provider value={{ card, Addtocard,Removeitem ,clearCart,totalPrice,toast, search,
        setSearch}}>
      {children}
    </CardContext.Provider>
  )
};
