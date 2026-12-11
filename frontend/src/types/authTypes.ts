import type { JwtPayload } from "jwt-decode";
import type { ChangeEvent, SubmitEvent } from "react";
import type { ClothingProduct } from "../data/data";

export interface AuthFormData {
    username: string;
    password: string;
}

export type AuthMode = "login" | "register";

export interface AuthResponse {
    message: string;
    token?: string;
}

export interface useAuthFormReturn {
    formData: AuthFormData;
    postResponse: string;
    loading: boolean;
    handleOnChange: (e: ChangeEvent<HTMLInputElement>) => void;
    handleOnSubmit: (e: ChangeEvent<HTMLFormElement>) => void;
}

export interface AuthFormComponentProps extends useAuthFormReturn {
    currentPage: string;
    nextPage: AuthMode;
}

export type UserRole = "admin" | "customer" | "public";

export interface AuthToken extends JwtPayload {
    id: string;
    username: string;
    role: UserRole;
}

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
    responseMessage: string;
    handleOnChange: (
        e: ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >,
    ) => void;
}

export interface ItemsContainerProps {
    mode: CardMode;
    data: ClothingProduct[];
    itemsInfo?: ItemInfo[];

    handleQuantityAdjust?: (id: number, delta: number) => void;
    handleAddCheckout?: (newItem: CheckoutItem) => void;
    handleDeleteItem?: (id: number) => void;
    handleEditItem?: (id: number) => void;
}

export interface CheckoutContainerProps {
    items: CheckoutItem[];
    handleRemoveItemCheckout: (
        id: string,
        itemId: number,
        quantity: number,
    ) => void;
    handleEmptyCheckout: () => void;
}

export type CardMode = "public" | "admin" | "customer";
