import { Link } from 'react-router';

import { CategoryItem } from '../../store/categories/category.types';
import { getTint } from '../../data/collections';
import { useAddToCart } from '../../hooks/use-add-to-cart';
import {
  capitalize,
  formatPrice,
  optimizeImage,
} from '../../utils/format.utils';
import { getCategoryPath } from '../../utils/routes.utils';

import Button from '../button/button.component';

import {
  Details,
  ImagePanel,
  InCart,
  Layout,
  Price,
} from './product-details.styles';

type ProductDetailsProps = {
  product: CategoryItem;
  category: string;
};

const ProductDetails = ({ product, category }: ProductDetailsProps) => {
  const { name, price, imageUrl } = product;
  const { addToCart, isAdded, quantityInCart } = useAddToCart(product);

  return (
    <Layout>
      <ImagePanel $tint={getTint(category)}>
        {imageUrl && <img src={optimizeImage(imageUrl, 1000)} alt={name} />}
      </ImagePanel>
      <Details>
        <Link to={getCategoryPath(category)}>
          {capitalize(category)} collection
        </Link>
        <h1>{capitalize(name)}</h1>
        <Price>{formatPrice(price)}</Price>
        <Button onClick={addToCart}>
          <span aria-live="polite">{isAdded ? 'Added' : 'Add to cart'}</span>
        </Button>
        {quantityInCart > 0 && (
          <InCart>
            {quantityInCart} in your cart. <Link to="/checkout">Checkout</Link>
          </InCart>
        )}
      </Details>
    </Layout>
  );
};

export default ProductDetails;
