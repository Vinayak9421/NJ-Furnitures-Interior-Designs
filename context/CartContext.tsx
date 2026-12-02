"use client";

import React, { createContext, useContext, useState } from "react";

export interface CartItem {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  image: string;
  finish?: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, qty?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: "modular-linen-ottoman",
      name: "MODULAR LINEN OTTOMAN",
      price: "Custom Quote",
      numericPrice: 0,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCCbjmIqRAJYcB_0mS5ubm06ILWIeARnxX_JVDpwI3LYTfviP0TJdXk6-z_qFZ--NlxKXVFcdKqMXZOjCY0oKInyQ5Vch9CgQskE4-Z9olXfDbaWjdlWntZVINn8BSzCua-BnQRW-H61CY5i26KaVSIxiiAl_uE57F6Rk5CKDsXNLvA_HT09091NmLwcE8O9PIk_LJcSN4q2o7ZfVV8lQKYhC5ju4fRb5gZhMXzNdw",
      finish: "Oatmeal Belgian Linen",
      quantity: 1,
    },
    {
      id: "krokus-oak-chair",
      name: "KROKUS OAK CHAIR",
      price: "Custom Quote",
      numericPrice: 0,
      image:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDLEAntwkgwffdnbCv8VVdVc9AOjbD2YTdY7J-DfEUW0xeQah0p3L_fC_krlrYqCWbISBlRjmjXcMsmYPBOSIyex0CzYe5eM-SAI30tiVk60ZD3dQD95kCavSlkvLaH8JOC2KZH0qiiuvzJ56xaknl96bhwkiE2adNghSF3C5bbLfBne4ZthSQQcFWfFKcbMz7MV9kSAC-AvfIixHW-ncERJ46MqbifGIgh5QbeG5c",
      finish: "Natural Brushed Oak",
      quantity: 1,
    },
  ]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((prev) => !prev);

  const addItem = (item: Omit<CartItem, "quantity">, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { ...item, quantity: qty }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const nextQty = i.quantity + delta;
            return nextQty > 0 ? { ...i, quantity: nextQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setItems([]);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.numericPrice * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        toggleCart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

