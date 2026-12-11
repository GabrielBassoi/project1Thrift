import ItemCard from "./ItemCard";
import type { CheckoutItem, ItemsContainerProps } from "../types/authTypes";

export default function ItemsContainer({
  data,
  mode,
  itemsInfo = [],
  handleQuantityAdjust,
  handleAddCheckout,
  handleDeleteItem,
  handleEditItem
}: ItemsContainerProps) {
  return (
    <div className="ItemContainer">
      {data.map((item) => {
        const info = itemsInfo.find((info) => info.id === item.id);

        return (
        <ItemCard
          key={item.id}
          {...item}
          mode={mode}
          itemInfo={info ?? {id: 0, quantity: item.quantity, itemQuantity: 0}}
          
          handleQuantityAdjust={(delta: number) => handleQuantityAdjust?.(item.id, delta)}
          handleAddCheckout={(newItem: CheckoutItem) => handleAddCheckout?.(newItem)}
          handleDeleteItem={() => handleDeleteItem?.(item.id)}
          handleEditItem={() => handleEditItem?.(item.id)}
        />
      )})}
    </div>
  );
}
