import { screen, fireEvent } from '@testing-library/react';

import Product from '../product.component';
import { renderWithProviders } from '../../../utils/test-utils';

const mockParams = { category: 'crusade', productId: '2' };

vi.mock('react-router', async () => ({
  ...(await vi.importActual('react-router')),
  useParams: () => mockParams,
}));

const categories = [
  {
    title: 'Crusade',
    items: [
      { id: 1, name: 'Soldier bangle', price: 329, imageUrl: 'bangle.jpg' },
      { id: 2, name: 'Crusade necklace', price: 1250, imageUrl: 'necklace.jpg' },
    ],
  },
];

const renderProduct = (categoriesState, cartItems = []) =>
  renderWithProviders(<Product />, {
    preloadedState: {
      categories: { isLoading: false, error: null, ...categoriesState },
      cart: { isCartOpen: false, cartItems },
    },
  });

describe('Product page tests', () => {
  beforeEach(() => {
    mockParams.productId = '2';
  });

  test('It should render the product and other pieces from its collection', () => {
    renderProduct({ categories });

    expect(
      screen.getByRole('heading', { level: 1, name: 'Crusade necklace' })
    ).toBeInTheDocument();
    expect(screen.getByText('£1,250')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'More from Crusade' })
    ).toBeInTheDocument();
    expect(screen.getByText('Soldier bangle')).toBeInTheDocument();
  });

  test('It should add the product to the cart', () => {
    const { store } = renderProduct({ categories });

    fireEvent.click(screen.getAllByRole('button', { name: 'Add to cart' })[0]);

    expect(store.getState().cart.cartItems).toEqual([
      expect.objectContaining({ id: 2, quantity: 1 }),
    ]);
    expect(screen.getByText(/1 in your cart/)).toBeInTheDocument();
  });

  test('It should show the description and only the details it has', () => {
    const withDetails = [
      {
        title: 'Crusade',
        items: [
          {
            ...categories[0].items[1],
            description: 'A cross built from tiny cast soldiers.',
            details: { material: 'Silver', stones: '', care: 'Keep dry' },
          },
        ],
      },
    ];
    renderProduct({ categories: withDetails });

    expect(
      screen.getByText('A cross built from tiny cast soldiers.')
    ).toBeInTheDocument();
    expect(screen.getByText('Material')).toBeInTheDocument();
    expect(screen.getByText('Silver')).toBeInTheDocument();
    expect(screen.getByText('Care')).toBeInTheDocument();
    expect(screen.queryByText('Stones')).not.toBeInTheDocument();
    expect(screen.queryByText('Size')).not.toBeInTheDocument();
  });

  test('It should leave out the details list when there are none', () => {
    renderProduct({ categories });

    expect(screen.queryByText('Material')).not.toBeInTheDocument();
  });

  test('It should show a spinner until the catalogue has loaded', () => {
    renderProduct({ categories: [] });

    expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });

  test('It should say when a product does not exist', () => {
    mockParams.productId = '99';
    renderProduct({ categories });

    expect(screen.getByText('Piece not found')).toBeInTheDocument();
  });
});
