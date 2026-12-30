import { screen } from '@testing-library/react';

import FeaturedProducts from '../featured-products.component';
import { renderWithProviders } from '../../../utils/test-utils';

const renderFeatured = (categoriesState) =>
  renderWithProviders(<FeaturedProducts />, {
    preloadedState: {
      categories: {
        categories: [],
        isLoading: false,
        error: null,
        ...categoriesState,
      },
    },
  });

describe('Featured products tests', () => {
  test('It should show a spinner while products load', () => {
    renderFeatured({ isLoading: true });

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  test('It should show the last piece of each collection', () => {
    renderFeatured({
      categories: [
        {
          title: 'Crusade',
          items: [
            { id: 1, name: 'Soldier bangle', price: 329 },
            { id: 3, name: 'Crusade necklace', price: 2300 },
          ],
        },
        { title: 'Hunting', items: [{ id: 7, name: 'Earrings', price: 125 }] },
      ],
    });

    expect(screen.queryByTestId('spinner')).toBeNull();
    expect(screen.getByText('Crusade necklace')).toBeInTheDocument();
    expect(screen.getByText('Earrings')).toBeInTheDocument();
    expect(screen.queryByText('Soldier bangle')).toBeNull();
  });

  test('It should hide the section if products fail to load', () => {
    const { container } = renderFeatured({ error: new Error('offline') });

    expect(container).toBeEmptyDOMElement();
  });
});
