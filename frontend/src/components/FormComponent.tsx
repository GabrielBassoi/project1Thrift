import type { FormComponentProps } from "../types/authTypes";
import type { Fit, ClothingCategory, ClothingSize } from "../data/data";

const fit: Fit[] = ["men", "women", "kids"];
const clothingCategory: ClothingCategory[] = [
    "hoodie",
    "pants",
    "shirt",
    "shorts",
    "t-shirt",
];
const clothingSize: ClothingSize[] = ["L", "M", "S", "XL", "XS", "XXL"];

export default function FormComponent({
    clothesArticle,
    responseMessage,
    handleOnSubmit,
    handleOnChange,
}: FormComponentProps) {
    return (
        <div className="FormComponent">
            <form action="" onSubmit={handleOnSubmit}>
                <label htmlFor="name">Name </label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={clothesArticle.name}
                    onChange={handleOnChange}
                />
                <br />

                <label htmlFor="image">Image </label>
                <input
                    type="text"
                    name="image"
                    id="image"
                    value={clothesArticle.image}
                    onChange={handleOnChange}
                />
                <br />

                <label htmlFor="fit">Fit </label>
                <select
                    name="fit"
                    id="fit"
                    value={clothesArticle.fit}
                    onChange={handleOnChange}
                >
                    {fit.map((f) => (
                        <option key={f} value={f}>
                            {f}
                        </option>
                    ))}
                </select>
                <br />

                <label htmlFor="category">Category </label>
                <select
                    name="category"
                    id="category"
                    value={clothesArticle.category}
                    onChange={handleOnChange}
                >
                    {" "}
                    {clothingCategory.map((c) => (
                        <option key={c} value={c}>
                            {c}
                        </option>
                    ))}
                </select>
                <br />

                <label htmlFor="size">Size </label>
                <select
                    name="size"
                    id="size"
                    value={clothesArticle.size}
                    onChange={handleOnChange}
                >
                    {clothingSize.map((s) => (
                        <option key={s} value={s}>
                            {s}
                        </option>
                    ))}
                </select>
                <br />

                <label htmlFor="color">Color </label>
                <input
                    type="text"
                    name="color"
                    id="color"
                    value={clothesArticle.color}
                    onChange={handleOnChange}
                />
                <br />

                <label htmlFor="description">Description </label>
                <textarea
                    style={{display:"inline", margin:0, marginBottom:16}}
                    name="description"
                    id="description"
                    value={clothesArticle.description}
                    onChange={handleOnChange}
                ></textarea>
                <br />

                <label htmlFor="price">Price </label>
                <input
                    type="number"
                    name="price"
                    id="price"
                    value={clothesArticle.price}
                    onChange={handleOnChange}
                    min="0"
                    step="0.5"
                />
                <br />

                <label htmlFor="quantity">Quantity </label>
                <input
                    type="number"
                    name="quantity"
                    id="quantity"
                    value={clothesArticle.quantity}
                    onChange={handleOnChange}
                    min="0"
                    step="0.5"
                />
                <br />

                <label htmlFor="itemQuantity">Item Quantity</label>
                <input
                    type="number"
                    name="itemQuantity"
                    id="itemQuantity"
                    value={clothesArticle.itemQuantity}
                    onChange={handleOnChange}
                    min="0"
                    step="0.5"
                />
                <br />
                
                <button className="AuthButton" >Submit</button>
            </form>
            <p>{responseMessage}</p>
        </div>
    );
}
