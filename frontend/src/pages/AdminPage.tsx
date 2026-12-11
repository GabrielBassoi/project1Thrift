import useInventory from "../hooks/useInventory";
import FormComponent from "../components/FormComponent";
import ItemsContainer from "../components/ItemsContainer";
import NavBar from "../components/NavBar";

export default function AdminPage() {
    const {
        products,
        clothesArticle,
        responseMessage,
        handleDeleteItem,
        handleEditItem,
        handleOnChange,
        handleOnSubmit,
    } = useInventory();

    return (
        <div>
            <NavBar />
            <h1>Inventory Management</h1>
            <div className="MainContent">
                <ItemsContainer
                    data={products}
                    mode="admin"
                    handleDeleteItem={handleDeleteItem}
                    handleEditItem={handleEditItem}
                />
                <FormComponent
                    clothesArticle={clothesArticle}
                    responseMessage={responseMessage}
                    handleOnChange={handleOnChange}
                    handleOnSubmit={handleOnSubmit}
                />
            </div>
        </div>
    );
}
