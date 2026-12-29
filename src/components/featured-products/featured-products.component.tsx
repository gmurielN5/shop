import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchCategoriesStart } from '../../store/categories/category.action';
import { selectCategoriesMap } from '../../store/categories/category.selector';
import { getTint } from '../../data/collections';

import ProductCard from '../product-card/product-card.component';
import { ProductGrid } from '../product-card/product-card.styles';
import {
  CategoryPreviewContainer,
  Heading,
  Title,
  ViewAll,
} from '../category-preview/category-preview.styles';

const FeaturedProducts = () => {
  const dispatch = useDispatch();
  const categoriesMap = useSelector(selectCategoriesMap);

  useEffect(() => {
    dispatch(fetchCategoriesStart());
  }, [dispatch]);

  // The last piece of each collection
  const featured = Object.entries(categoriesMap).flatMap(
    ([title, products]) =>
      products.slice(-1).map((product) => ({ title, product }))
  );

  if (!featured.length) return null;

  return (
    <CategoryPreviewContainer>
      <Heading>
        <h2>
          <Title to="/shop">One from each</Title>
        </h2>
        <ViewAll to="/shop">Shop all jewellery</ViewAll>
      </Heading>
      <ProductGrid>
        {featured.map(({ title, product }) => (
          <ProductCard
            key={product.id}
            product={product}
            tint={getTint(title)}
          />
        ))}
      </ProductGrid>
    </CategoryPreviewContainer>
  );
};

export default FeaturedProducts;
