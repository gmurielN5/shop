import { Link } from 'react-router';

import {
  CategoryItem,
  ProductDetails as ProductDetailsData,
} from '../../store/categories/category.types';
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
  Description,
  Details,
  DetailsList,
  ImagePanel,
  InCart,
  Layout,
  Price,
} from './product-details.styles';

const DETAIL_LABELS: [keyof ProductDetailsData, string][] = [
  ['material', 'Material'],
  ['stones', 'Stones'],
  ['size', 'Size'],
  ['made', 'Made'],
  ['care', 'Care'],
];

type ProductDetailsProps = {
  product: CategoryItem;
  category: string;
};

const ProductDetails = ({ product, category }: ProductDetailsProps) => {
  const { name, price, imageUrl, description, details = {} } = product;
  const detailRows = DETAIL_LABELS.filter(([key]) => details[key]?.trim());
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
        {description && <Description>{description}</Description>}
        <Button onClick={addToCart}>
          <span aria-live="polite">{isAdded ? 'Added' : 'Add to cart'}</span>
        </Button>
        {quantityInCart > 0 && (
          <InCart>
            {quantityInCart} in your cart. <Link to="/checkout">Checkout</Link>
          </InCart>
        )}
        {detailRows.length > 0 && (
          <DetailsList>
            {detailRows.map(([key, label]) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{details[key]}</dd>
              </div>
            ))}
          </DetailsList>
        )}
      </Details>
    </Layout>
  );
};

export default ProductDetails;
