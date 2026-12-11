import ItemsContainer from "../components/ItemsContainer";
import NavBar from "../components/NavBar";
import useProducts from "../hooks/useProducts";

export default function BrowsePage() {
    const {products} = useProducts();
    return (
        <div>
            <NavBar/>
            <h1>Browse Inventory</h1>
            <ItemsContainer data={products} mode="public" />
        </div>
    );
}