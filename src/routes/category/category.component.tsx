import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

import {
  selectCategoriesMap,
  selectCategoriesIsLoading,
} from '../../store/categories/category.selector';
import {
  collections,
  findCollection,
  getTint,
} from '../../data/collections';
import { optimizeImage } from '../../utils/format.utils';
import { colors } from '../../theme';

import ProductCard from '../../components/product-card/product-card.component';
import { ProductGrid } from '../../components/product-card/product-card.styles';
import Spinner from '../../components/spinner/spinner.component';

import {
  Banner,
  CategoryContainer,
  CollectionLink,
  CollectionNav,
  Title,
} from './category.styles';

type CategoryRouteParams = {
  category: string;
};

const Category = () => {
  const { category } = useParams<
    keyof CategoryRouteParams
  >() as CategoryRouteParams;
  const categoriesMap = useSelector(selectCategoriesMap);
  const isLoading = useSelector(selectCategoriesIsLoading);
  const products = categoriesMap[category];
  const collection = findCollection(category);

  return (
    <>
      <Banner $color={collection?.color ?? colors.neutral}>
        <Title>{category}</Title>
        {collection && (
          <img src={optimizeImage(collection.imageUrl, 1400)} alt="" />
        )}
      </Banner>
      <CollectionNav aria-label="Collections">
        {collections.map(({ title, route }) => (
          <CollectionLink key={title} to={route}>
            {title}
          </CollectionLink>
        ))}
      </CollectionNav>
      {isLoading ? (
        <Spinner />
      ) : (
        <CategoryContainer>
          {products ? (
            <ProductGrid>
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  tint={getTint(category)}
                />
              ))}
            </ProductGrid>
          ) : (
            <p>There’s nothing in this collection right now.</p>
          )}
        </CategoryContainer>
      )}
    </>
  );
};

export default Category;
