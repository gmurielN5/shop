import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { selectCartItems } from '../../store/cart/cart.selector';
import { addItemToCart } from '../../store/cart/cart.action';
import { CategoryItem } from '../../store/categories/category.types';
import { formatPrice, optimizeImage } from '../../utils/format.utils';
import { colors } from '../../theme';

import Button from '../button/button.component';
import { BUTTON_TYPE_CLASSES } from '../button/button.types';

import {
  ProductCartContainer,
  ImageTile,
  Footer,
} from './product-card.styles';

type ProductCardProps = {
  product: CategoryItem;
  tint?: string;
};

const ProductCard = ({
  product,
  tint = colors.neutral,
}: ProductCardProps) => {
  const { name, price, imageUrl } = product;
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const [addedCount, setAddedCount] = useState(0);

  useEffect(() => {
    if (!addedCount) return;
    const timeout = setTimeout(() => setAddedCount(0), 1500);
    return () => clearTimeout(timeout);
  }, [addedCount]);

  const addProductToCart = () => {
    dispatch(addItemToCart(cartItems, product));
    setAddedCount((count) => count + 1);
  };

  return (
    <ProductCartContainer>
      <ImageTile $tint={tint}>
        {imageUrl && (
          <img
            src={optimizeImage(imageUrl, 800)}
            alt={name}
            loading="lazy"
          />
        )}
      </ImageTile>
      <Footer>
        <h3>{name}</h3>
        <p>{formatPrice(price)}</p>
      </Footer>
      <Button
        buttonType={BUTTON_TYPE_CLASSES.inverted}
        onClick={addProductToCart}
      >
        <span aria-live="polite">
          {addedCount ? 'Added' : 'Add to cart'}
        </span>
      </Button>
    </ProductCartContainer>
  );
};

export default ProductCard;
