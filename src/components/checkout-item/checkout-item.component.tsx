import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  clearItemFromCart,
  addItemToCart,
  removeItemFromCart,
} from '../../store/cart/cart.action';

import { selectCartItems } from '../../store/cart/cart.selector';

import { formatPrice, optimizeImage } from '../../utils/format.utils';

import {
  CheckoutItemContainer,
  ImageContainer,
  Details,
  Name,
  Quantity,
  Arrow,
  Value,
  RemoveButton,
} from './checkout-item.styles';

import { CartItem } from '../../store/cart/cart.types';

type CheckoutItemProps = {
  cartItem: CartItem;
};

const CheckoutItem = memo(({ cartItem }: CheckoutItemProps) => {
  const { name, imageUrl, price, quantity } = cartItem;
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const clearItemHandler = () =>
    dispatch(clearItemFromCart(cartItems, cartItem));
  const addItemHandler = () =>
    dispatch(addItemToCart(cartItems, cartItem));
  const removeItemHandler = () =>
    dispatch(removeItemFromCart(cartItems, cartItem));

  return (
    <CheckoutItemContainer>
      <ImageContainer>
        <img src={optimizeImage(imageUrl, 300)} alt={name} />
      </ImageContainer>
      <Details>
        <Name>{name}</Name>
        <span>{formatPrice(price)}</span>
        <RemoveButton type="button" onClick={clearItemHandler}>
          Remove
        </RemoveButton>
      </Details>
      <Quantity>
        <Arrow
          type="button"
          onClick={removeItemHandler}
          aria-label={`Decrease quantity of ${name}`}
        >
          &minus;
        </Arrow>
        <Value>{quantity}</Value>
        <Arrow
          type="button"
          onClick={addItemHandler}
          aria-label={`Increase quantity of ${name}`}
        >
          +
        </Arrow>
      </Quantity>
    </CheckoutItemContainer>
  );
});

export default CheckoutItem;
