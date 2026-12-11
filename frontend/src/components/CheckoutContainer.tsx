import CheckoutCard from "./CheckoutCard";
import type { CheckoutItem } from "../types/authTypes";

export interface CheckoutContainerProps {
  items: CheckoutItem[];
  handleRemoveItemCheckout: (id:string, itemId:number, quantity: number) => void;
  handleEmptyCheckout: () => void;
  checkoutTotal: number;
}

export default function CheckoutContainer({
  items,
  handleRemoveItemCheckout,
  handleEmptyCheckout,
  checkoutTotal,
}: CheckoutContainerProps) {
  return (
    <div className="CheckoutContainer">
      <h3>Checkout</h3>
      {items.map((item) => (
        <CheckoutCard
          key={item.id}
          {...item}
          handleRemoveItemCheckout={(quantity: number) =>
            handleRemoveItemCheckout(item.id, item.itemId, quantity)
          }
        />
      ))}

      {items.length === 0 
        ? <h3>Cart is empty</h3>
        : <>
          <h3>Total: CA${checkoutTotal.toFixed(2)}</h3>
          <button id="emptyCheckout" onClick={handleEmptyCheckout}>EMPTY CHECKOUT</button>
        </>
      }
    </div>
  );
}
