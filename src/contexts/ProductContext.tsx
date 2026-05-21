import React, { createContext, ReactNode, useContext, useState } from "react";

import { mockProducts } from "../data/mockProducts";
import { Product, ProductInput } from "../types/Product";

type ProductContextValue = {
  products: Product[];
  addProduct: (product: ProductInput) => void;
  updateProduct: (id: string, product: ProductInput) => void;
  deleteProduct: (id: string) => void;
};

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

type ProductProviderProps = {
  children: ReactNode;
};

const createId = () => `${Date.now()}-${Math.random().toString(16).slice(2)}`;

export function ProductProvider({ children }: ProductProviderProps) {
  const [products, setProducts] = useState<Product[]>(mockProducts);

  const addProduct = (product: ProductInput) => {
    setProducts((currentProducts) => [
      ...currentProducts,
      {
        id: createId(),
        ...product,
      },
    ]);
  };

  const updateProduct = (id: string, product: ProductInput) => {
    setProducts((currentProducts) =>
      currentProducts.map((currentProduct) =>
        currentProduct.id === id ? { ...currentProduct, ...product } : currentProduct,
      ),
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((currentProducts) => currentProducts.filter((product) => product.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProductContext() {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProductContext must be used within ProductProvider");
  }

  return context;
}