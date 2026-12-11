import useCart from "../hooks/useCart";
import useProducts from "../hooks/useProducts";
import CheckoutContainer from "../components/CheckoutContainer";
import ItemsContainer from "../components/ItemsContainer";
import NavBar from "../components/NavBar";

export default function CustomerPage() {
    const { products } = useProducts();
    const {
        itemsInfo,
        checkout,
        checkoutTotal,
        handleAddCheckout,
        handleQuantityAdjust,
        handleRemoveItemCheckout,
        handleEmptyCheckout,
    } = useCart(products);

    return (
        <div>
            <NavBar />
            <h1>Welcome to Thrift Happens</h1>
            <div className="MainContent">
                <ItemsContainer
                    data={products}
                    mode="customer"
                    itemsInfo={itemsInfo}
                    handleAddCheckout={handleAddCheckout}
                    handleQuantityAdjust={handleQuantityAdjust}
                />
                <CheckoutContainer
                    items={checkout}
                    checkoutTotal={checkoutTotal}
                    handleRemoveItemCheckout={handleRemoveItemCheckout}
                    handleEmptyCheckout={handleEmptyCheckout}
                />
            </div>
        </div>
    );
}
