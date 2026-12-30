import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchCategoriesStart } from '../../store/categories/category.action';
import {
  selectCategoriesMap,
  selectCategoriesError,
} from '../../store/categories/category.selector';

import ProductCard from '../product-card/product-card.component';
import Spinner from '../spinner/spinner.component';
import { ProductGrid } from '../product-card/product-card.styles';
import {
  CategoryPreviewContainer,
  Heading,
  ViewAll,
} from '../category-preview/category-preview.styles';

const FeaturedProducts = () => {
  const dispatch = useDispatch();
  const categoriesMap = useSelector(selectCategoriesMap);
  const error = useSelector(selectCategoriesError);

  useEffect(() => {
    dispatch(fetchCategoriesStart());
  }, [dispatch]);

  // The last piece of each collection
  const featured = Object.entries(categoriesMap).flatMap(
    ([title, products]) =>
      products.slice(-1).map((product) => ({ title, product }))
  );

  // The home page works without this section, so hide it if loading fails
  if (error && !featured.length) return null;

  return (
    <CategoryPreviewContainer>
      <Heading>
        <ViewAll to="/shop">Shop all jewellery</ViewAll>
      </Heading>
      {!featured.length ? (
        // About the height of a row of cards, so the page doesn't jump
        <Spinner height="clamp(420px, 40vw, 520px)" />
      ) : (
        <ProductGrid>
          {featured.map(({ title, product }) => (
            <ProductCard
              key={product.id}
              product={product}
              category={title}
            />
          ))}
        </ProductGrid>
      )}
    </CategoryPreviewContainer>
  );
};

export default FeaturedProducts;
