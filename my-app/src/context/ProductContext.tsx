import React, { createContext, useContext, useReducer } from "react";
import { Product } from "../types/Product";
import { initialProducts } from "../data/initialProducts";
import { productReducer, Action } from "./productReducer";

interface ProductContextType {
  products: Product[];
  dispatch: React.Dispatch<Action>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [products, dispatch] = useReducer(productReducer, initialProducts);

  return (
    <ProductContext.Provider value={{ products, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProduct must be used inside ProductProvider");
  return context;
};
