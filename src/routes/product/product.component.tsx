import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router';

import {
  selectCategories,
  selectCategoriesMap,
  selectCategoriesIsLoading,
} from '../../store/categories/category.selector';
import { capitalize } from '../../utils/format.utils';
import { getCategoryPath } from '../../utils/routes.utils';
import ProductDetails from '../../components/product-details/product-details.component';
import ProductCard from '../../components/product-card/product-card.component';
import { ProductGrid } from '../../components/product-card/product-card.styles';
import Spinner from '../../components/spinner/spinner.component';

import {
  Breadcrumbs,
  Missing,
  MoreFrom,
  ProductContainer,
} from './product.styles';

const DEFAULT_TITLE = document.title;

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
