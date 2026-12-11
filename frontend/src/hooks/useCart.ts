import { useState } from "react";
import type { CheckoutItem, ItemInfo } from "../types/authTypes";
import type { ClothingProduct } from "../data/data";

export default function useCart(products: ClothingProduct[]) {
    const [checkout, setCheckout] = useState<CheckoutItem[]>([]);
    const [itemsInfo, setItemsInfo] = useState<ItemInfo[]>([]);
    const [previousProducts, setPreviousProducts] = useState(products);

    function createQuantities() {
        return products.map((product) => ({
            id: product.id,
            quantity: product.quantity,
            itemQuantity: 0,
        }));
    }

    if (products !== previousProducts) {
        setPreviousProducts(products);
        setItemsInfo(createQuantities());
    }

    // Handles the addtion and subtraction of the counter for each item
    function handleQuantityAdjust(id: number, delta: number) {
        setItemsInfo((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    let total = item.itemQuantity + delta;
                    if (total <= item.quantity && total >= 0)
                        return { ...item, itemQuantity: total };
                }
                return { ...item };
            }),
        );
    }

    // Adds the item to the checkout list
    function handleAddCheckout(newItem: CheckoutItem) {
        if (newItem.itemQuantity === 0) return; // out of stock

        // Adds the quantity if the item exists already
        if (checkout.find((item) => item.itemId === newItem.itemId)) {
            setCheckout((prev) =>
                prev.map((item) =>
                    item.itemId === newItem.itemId
                        ? {
                              ...item,
                              itemQuantity:
                                  item.itemQuantity + newItem.itemQuantity,
                          }
                        : { ...item },
                ),
            );
        } else {
            // Adds the new item
            setCheckout((prev) => [...prev, newItem]);
        }

        // Update the quantity available in the Item
        setItemsInfo((prev) =>
            prev.map((item) =>
                item.id === newItem.itemId
                    ? {
                          ...item,
                          quantity: item.quantity - newItem.itemQuantity,
                          itemQuantity: 0,
                      }
                    : { ...item },
            ),
        );
    }

    // Removes the item from checkout and restore the item's quantity
    function handleRemoveItemCheckout(
        id: string,
        itemId: number,
        quantity: number,
    ) {
        setCheckout((prev) => prev.filter((item) => item.id !== id));

        setItemsInfo((prev) =>
            prev.map((item) =>
                item.id === itemId
                    ? { ...item, quantity: item.quantity + quantity }
                    : { ...item },
            ),
        );
    }

    // Removes all the items from checkout and restore all the item's quantities
    function handleEmptyCheckout() {
        checkout.forEach((item) =>
            handleRemoveItemCheckout(item.id, item.itemId, item.itemQuantity),
        );
        setCheckout([]);
    }

    const checkoutTotal = checkout.reduce(
        (total, item) => total + item.price * item.itemQuantity,
        0,
    );

    return {
        checkout,
        itemsInfo,
        checkoutTotal,
        handleAddCheckout,
        handleRemoveItemCheckout,
        handleQuantityAdjust,
        handleEmptyCheckout,
    };
}
