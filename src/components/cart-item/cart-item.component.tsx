import { memo } from 'react';
import { CartItemContainer, ItemDetails } from './cart-item.styles';

import { formatPrice, optimizeImage } from '../../utils/format.utils';
import { CartItem as TCartItem } from '../../store/cart/cart.types';

type CartItemProps = {
  cartItem: TCartItem;
};

const CartItem = memo(({ cartItem }: CartItemProps) => {
  const { name, imageUrl, price, quantity } = cartItem;
  return (
    <CartItemContainer>
      <img src={optimizeImage(imageUrl, 200)} alt={`${name}`} />
      <ItemDetails>
        <span>{name}</span>
        <span>
          {quantity} × {formatPrice(price)}
        </span>
      </ItemDetails>
    </CartItemContainer>
  );
});

export default CartItem;
