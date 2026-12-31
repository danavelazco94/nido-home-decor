import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";

export const getProductById = async (productId) => {
  const productRef = doc(db, "products", productId);

  const res = await getDoc(productRef);

  if (res.exists()) {
    return {
      id: res.id,
      ...res.data(),
    };
  } else {
    throw new Error("Producto no encontrado");
  }
};