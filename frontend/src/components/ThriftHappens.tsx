import { useEffect, useState, type SubmitEvent, type ChangeEvent } from "react";
import CheckoutContainer from "./CheckoutContainer";
import ItemsContainer from "./ItemsContainer";
import NavBar from "./NavBar";
import { type ClothingProduct } from "../data/data";
import axios from "axios";
import FormComponent from "./FormComponent";

export interface ItemInfo {
    id: number;
    quantity: number;
    itemQuantity: number;
}

export interface CheckoutItem {
    id: string;
    itemId: number;
    image: string;
    name: string;
    itemQuantity: number;
    price: number;
}

export interface FormComponentProps {
    clothesArticle: ClothingProduct;
    handleOnSubmit: (e: SubmitEvent<HTMLFormElement>) => void;
    responseMessage: string,
    handleOnChange: (
        e: ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
    ) => void;
}

export default function ThriftHappens() {
    // States
    const [products, setProducts] = useState<ClothingProduct[]>([]);
    const [checkout, setCheckout] = useState<CheckoutItem[]>([]);
    const [itemsInfo, setItemsInfo] = useState<ItemInfo[]>([]);
    const [responseMessage, setResponseMessage] = useState<string>("");
    const [clothesArticle, setClothesArticle] = useState<ClothingProduct>({
        id: -1,
        name: "",
        image: "",
        fit: "men",
        category: "hoodie",
        size: "M",
        color: "",
        description: "",
        price: 0,
        quantity: 0,
        itemQuantity: 0,
    });

    function resetClothesArticle() {
        setClothesArticle({
            id: -1,
            name: "",
            image: "",
            fit: "men",
            category: "hoodie",
            size: "M",
            color: "",
            description: "",
            price: 0,
            quantity: 0,
            itemQuantity: 0,
        });
    }

    async function getProductsFromDB() {
        try {
            const { data } = await axios.get("http://localhost:3000/data");
            setProducts(
                data.sort(
                    (a: ClothingProduct, b: ClothingProduct) => b.id - a.id,
                ),
            );

            setItemsInfo(
                data.map((item: ClothingProduct) => ({
                    id: item.id,
                    quantity: item.quantity,
                    itemQuantity: item.itemQuantity,
                })),
            );
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        async function getProductsFromDB() {
            try {
                const { data } = await axios.get("http://localhost:3000/data");
                setProducts(
                    data.sort(
                        (a: ClothingProduct, b: ClothingProduct) => b.id - a.id,
                    ),
                );

                setItemsInfo(
                    data.map((item: ClothingProduct) => ({
                        id: item.id,
                        quantity: item.quantity,
                        itemQuantity: item.itemQuantity,
                    })),
                );
            } catch (error) {
                console.log(error);
            }
        }
        getProductsFromDB();
    }, []);

    // Handlers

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

    function handleOnChange(
        e: ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
    ) {
        const { name, value } = e.target;
        const numericFields = ["id", "price", "quantity", "itemQuantity"];

        setClothesArticle((prevArticle) => ({
            ...prevArticle,
            [name]: numericFields.includes(name) ? Number(value) : value,
        }));
    }

    async function handleOnSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        // if the input on the form is a brand new article
        // use the POST route to create a new clothing article
        if (clothesArticle.id === -1) {
            try {
                await axios.post("http://localhost:3000/data", {
                    ...clothesArticle,
                    id: parseInt((Math.random() * 100 + 50).toFixed(0)),
                }).then((response) => setResponseMessage(response.data.message));

                await getProductsFromDB();
                resetClothesArticle();
            } catch (error) {
                console.log(error);
            }
        } else {
            try {
                await axios
                .patch(`http://localhost:3000/data/${clothesArticle.id}`, clothesArticle)
                .then((response) => setResponseMessage(response.data.message))
                .then(() => getProductsFromDB());
                resetClothesArticle();
            } catch(error) {
                console.log(error);
            }
        }
    }

    async function handleDeleteItem(id: number) {
        try {
            await axios
            .delete(`http://localhost:3000/data/${id}`)
            .then((response) => setResponseMessage(response.data.message))
            .then(() => getProductsFromDB());
        } catch (error) {
            console.log(error);
        }
    }

    function handleEditItem(id: number) {
        const itemToEdit: ClothingProduct = products.find((item) => item.id === id) || {...clothesArticle};

        setClothesArticle({...itemToEdit});
    }

    // Main return
    return (
        <div>
            <NavBar />
            <div className="MainContent">
                <ItemsContainer
                    data={products}
                    itemsInfo={itemsInfo}
                    handleQuantityAdjust={handleQuantityAdjust}
                    handleAddCheckout={handleAddCheckout}
                    handleDeleteItem={handleDeleteItem}
                    handleEditItem={handleEditItem}
                />
                <CheckoutContainer
                    items={checkout}
                    handleRemoveItemCheckout={handleRemoveItemCheckout}
                    handleEmptyCheckout={handleEmptyCheckout}
                />
                <FormComponent
                    clothesArticle={clothesArticle}
                    responseMessage={responseMessage}
                    handleOnSubmit={handleOnSubmit}
                    handleOnChange={handleOnChange}
                />
            </div>
        </div>
    );
}
