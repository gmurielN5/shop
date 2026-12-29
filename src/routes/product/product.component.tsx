import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';

import {
  selectCategories,
  selectCategoriesMap,
  selectCategoriesIsLoading,
} from '../../store/categories/category.selector';
import { getTint } from '../../data/collections';
import { useAddToCart } from '../../hooks/use-add-to-cart';
import {
  capitalize,
  formatPrice,
  optimizeImage,
} from '../../utils/format.utils';
import { getCategoryPath } from '../../utils/routes.utils';
import { CategoryItem } from '../../store/categories/category.types';

import Button from '../../components/button/button.component';
import ProductCard from '../../components/product-card/product-card.component';
import { ProductGrid } from '../../components/product-card/product-card.styles';
import Spinner from '../../components/spinner/spinner.component';

import {
  Breadcrumbs,
  Details,
  ImagePanel,
  InCart,
  Layout,
  Missing,
  MoreFrom,
  Price,
  ProductContainer,
} from './product.styles';

const DEFAULT_TITLE = document.title;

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

const Product = () => {
  const { category = '', productId } = useParams();
  const categories = useSelector(selectCategories);
  const categoriesMap = useSelector(selectCategoriesMap);
  const isLoading = useSelector(selectCategoriesIsLoading);

  const products = categoriesMap[category.toLowerCase()] ?? [];
  const product = products.find((item) => String(item.id) === productId);
  const others = products.filter((item) => item !== product);

  useEffect(() => {
    if (!product) return;
    document.title = `${capitalize(product.name)} | Gisele Ganne`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [product]);

  // The catalogue loads when the shop opens, so wait for it before deciding
  // that a product doesn't exist
  if (isLoading || (!categories.length && !product)) {
    return <Spinner />;
  }

  if (!product) {
    return (
      <ProductContainer>
        <Missing>
          <h1>Piece not found</h1>
          <p>This piece may have sold out or moved.</p>
          <Link to="/shop">Shop all jewellery</Link>
        </Missing>
      </ProductContainer>
    );
  }

  return (
    <ProductContainer>
      <Breadcrumbs aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li>
            <Link to={getCategoryPath(category)}>
              {capitalize(category)}
            </Link>
          </li>
          <li aria-current="page">{capitalize(product.name)}</li>
        </ol>
      </Breadcrumbs>
      {/* key resets the Added feedback when moving between products */}
      <ProductDetails key={product.id} product={product} category={category} />
      {others.length > 0 && (
        <MoreFrom>
          <h2>More from {capitalize(category)}</h2>
          <ProductGrid>
            {others.map((item) => (
              <ProductCard key={item.id} product={item} category={category} />
            ))}
          </ProductGrid>
        </MoreFrom>
      )}
    </ProductContainer>
  );
};

export default Product;
