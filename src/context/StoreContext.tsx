"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { Product } from "@/lib/types";
import { useAuth } from "./AuthContext";

interface StoreContextValue {
  cart: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;

  compareList: Product[];
  toggleCompare: (product: Product) => void;
  clearCompare: () => void;
  isInCompare: (productId: string) => boolean;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_KEY = "pixelmart_cart_v1";
const COMPARE_KEY = "pixelmart_compare_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [cart, setCart] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedCompare = localStorage.getItem(COMPARE_KEY);
      if (savedCompare) setCompareList(JSON.parse(savedCompare));
    } catch {
      // Ignore malformed storage
    }
  }, []);

  useEffect(() => {
    if (user?.wishlist) {
      setWishlistIds(user.wishlist);
    } else if (!user) {
      setWishlistIds([]);
    }
  }, [user]);

  const persistCart = (next: Product[]) => {
    setCart(next);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const persistCompare = (next: Product[]) => {
    setCompareList(next);
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addToCart = useCallback(
    (product: Product) => {
      if (cart.some((item) => item._id === product._id)) {
        toast.info("This asset is already in your cart");
        return;
      }
      persistCart([...cart, product]);
      toast.success(`Added "${product.name}" to cart`);
    },
    [cart]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      persistCart(cart.filter((item) => item._id !== productId));
    },
    [cart]
  );

  const clearCart = useCallback(() => {
    persistCart([]);
  }, []);

  const isInCart = useCallback(
    (productId: string) => cart.some((item) => item._id === productId),
    [cart]
  );

  const toggleCompare = useCallback(
    (product: Product) => {
      if (compareList.some((p) => p._id === product._id)) {
        persistCompare(compareList.filter((p) => p._id !== product._id));
        toast.info("Removed from comparison");
        return;
      }
      if (compareList.length >= 3) {
        toast.warning("You can compare up to 3 products at a time");
        return;
      }
      persistCompare([...compareList, product]);
      toast.success("Added to product comparison");
    },
    [compareList]
  );

  const clearCompare = useCallback(() => persistCompare([]), []);
  const isInCompare = useCallback(
    (productId: string) => compareList.some((p) => p._id === productId),
    [compareList]
  );

  const toggleWishlist = useCallback(
    async (productId: string) => {
      if (!user) {
        toast.error("Please log in to save products to your wishlist");
        return;
      }
      const exists = wishlistIds.includes(productId);
      try {
        if (exists) {
          await apiFetch(`/api/users/wishlist/${productId}`, { method: "DELETE", auth: true });
          setWishlistIds((prev) => prev.filter((id) => id !== productId));
          toast.info("Removed from wishlist");
        } else {
          await apiFetch(`/api/users/wishlist/${productId}`, { method: "POST", auth: true });
          setWishlistIds((prev) => [...prev, productId]);
          toast.success("Saved to wishlist");
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Could not update wishlist");
      }
    },
    [user, wishlistIds]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        isInCart,
        compareList,
        toggleCompare,
        clearCompare,
        isInCompare,
        wishlistIds,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
