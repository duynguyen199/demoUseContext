import { createContext, useState, type ReactNode } from "react";

export type productType = {
  id: number;
  name: string;
  price: number;
  quantity?: number;
};

export const ProductContext = createContext({});

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [product, setProduct] = useState<productType[]>([
    { id: 1, name: "iPhone 15", price: 99 },
    { id: 2, name: "Samsung Galaxy S24", price: 899 },
    { id: 3, name: "Macbook Pro", price: 2399 },
    { id: 4, name: "iPad Air", price: 599 },
  ]);

  const [cart, setCart] = useState<productType[]>([]);

  const handleAddToCart = (id: number) => {
    setCart((prev) => {
      const existingItem = prev.some((item) => item.id === id);
      if (existingItem) {
        return prev.map((item) =>
          item.id === id
            ? { ...item, quantity: (item.quantity || 0) + 1 }
            : item
        );
      } else {
        const newData = {
          ...product.find((item: productType) => item.id === id),
          quantity: 1,
        };
        return [...prev, newData];
      }
    });
  };

  const handleRemoveItem = (id: number) => {
    setCart(cart.filter((item: productType) => item.id !== id));
  };
  const total = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );
  const datas = {
    product,
    setProduct,
    handleAddToCart,
    cart,
    total,
    handleRemoveItem,
  };

  return (
    <ProductContext.Provider value={datas}>
      {" "}
      {children}{" "}
    </ProductContext.Provider>
  );
};
