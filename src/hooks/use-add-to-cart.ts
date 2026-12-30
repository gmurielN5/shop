import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { selectCartItems } from '../store/cart/cart.selector';
import { addItemToCart } from '../store/cart/cart.action';
import { CategoryItem } from '../store/categories/category.types';

const ADDED_FEEDBACK_MS = 1500;

// Adds a product to the cart and reports a brief "added" state for feedback
export const useAddToCart = (product: CategoryItem) => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const [addedCount, setAddedCount] = useState(0);

  useEffect(() => {
    if (!addedCount) return;
    const timeout = setTimeout(() => setAddedCount(0), ADDED_FEEDBACK_MS);
    return () => clearTimeout(timeout);
  }, [addedCount]);

  const addToCart = () => {
    dispatch(addItemToCart(cartItems, product));
    setAddedCount((count) => count + 1);
  };

  const quantityInCart =
    cartItems.find((item) => item.id === product.id)?.quantity ?? 0;

  return { addToCart, isAdded: addedCount > 0, quantityInCart };
};
