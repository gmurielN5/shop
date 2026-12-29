import ProductCard from '../product-card/product-card.component';
import { ProductGrid } from '../product-card/product-card.styles';

import {
  CategoryPreviewContainer,
  Heading,
  Title,
  ViewAll,
} from './category-preview.styles';

import { CategoryItem } from '../../store/categories/category.types';
import { getTint } from '../../data/collections';

type CategoryPreviewProps = {
  title: string;
  products: CategoryItem[];
};

const CategoryPreview = ({
  title,
  products,
}: CategoryPreviewProps) => {
  return (
    <CategoryPreviewContainer>
      <Heading>
        <h2>
          <Title to={`/shop/${title}`}>{title}</Title>
        </h2>
        <ViewAll to={`/shop/${title}`}>View the collection</ViewAll>
      </Heading>
      <ProductGrid>
        {products.slice(0, 4).map((product) => (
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

export default CategoryPreview;
