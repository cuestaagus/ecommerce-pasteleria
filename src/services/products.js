import { collection, getDocs, doc, getDoc, query, where } from "firebase/firestore";
import { db } from "../firebase/config";

export const getProducts = async (category) => {
    const productsCollection = collection(db, "products");

    const q = category
        ? query(productsCollection, where("category", "==", category))
        : productsCollection;

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data()
    }));
};

export const getProductById = async (productId) => {
    const productRef = doc(db, "products", productId);

    const snapshot = await getDoc(productRef);

    if (!snapshot.exists()) {
        throw new Error("Producto no encontrado");
    }

    return {
        id: snapshot.id,
        ...snapshot.data()
    };
};
