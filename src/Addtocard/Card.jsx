import React, { useContext } from "react";
import { CardContext } from "./CardContext";

const Card = () => {
  const { card ,Removeitem,totalPrice, clearCart} = useContext(CardContext);

  if (card.length === 0) {
    return <p className="text-center text-muted">Your cart is empty.</p>;
  }

  return (
    <div className="d-flex flex-column gap-3">
      {card.map((item) => (
        <div  key={item.id} className="d-flex align-items-center justify-content-between p-2 border rounded">
          <div className="d-flex align-items-center gap-3">
            <img
              src={item.img}
              alt={item.name}
              style={{ width: "60px", height: "60px", objectFit: "cover" }}
              className="rounded"
            />
            <div>
              <h6 className="mb-1">{item.name}</h6>
              <p className="mb-0 text-danger">{item.price}</p>
            </div>
          </div>
          {/* Optional: Quantity or remove button */}
          <button className="btn btn-sm btn-danger" onClick={()=>Removeitem(item.id)}>
            Remove
          </button>
        </div>
      ))}
    
       {/* Checkout Section */}
        <div className="border-top pt-3 mt-3 d-flex justify-content-between align-items-center">
        <h5>Total: <span className="text-success">${totalPrice}</span></h5>
        <button className="btn btn-success" onClick={clearCart}>
          order_now
        </button>
      </div>
    </div>
  );
};

export default Card;
