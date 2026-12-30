import { CategoryItem } from '../../store/categories/category.types';
import { formatPrice, optimizeImage } from '../../utils/format.utils';
import { getTint } from '../../data/collections';
import { useAddToCart } from '../../hooks/use-add-to-cart';
import { getProductPath } from '../../utils/routes.utils';

import Button from '../button/button.component';
import { BUTTON_TYPE_CLASSES } from '../button/button.types';

import {
  ProductCartContainer,
  ImageTile,
  Footer,
  ProductLink,
} from './product-card.styles';

type ProductCardProps = {
  product: CategoryItem;
  category: string;
};

const ProductCard = ({ product, category }: ProductCardProps) => {
  const { id, name, price, imageUrl } = product;
  const { addToCart, isAdded } = useAddToCart(product);

  return (
    <ProductCartContainer>
      <ImageTile $tint={getTint(category)}>
        {imageUrl && (
          <img
            src={optimizeImage(imageUrl, 800)}
            alt=""
            loading="lazy"
          />
        )}
      </ImageTile>
      <Footer>
        <h3>
          <ProductLink to={getProductPath(category, id)}>{name}</ProductLink>
        </h3>
        <p>{formatPrice(price)}</p>
      </Footer>
      <Button buttonType={BUTTON_TYPE_CLASSES.inverted} onClick={addToCart}>
        <span aria-live="polite">{isAdded ? 'Added' : 'Add to cart'}</span>
      </Button>
    </ProductCartContainer>
  );
};

export default ProductCard;
