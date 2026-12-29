import { capitalize, formatPrice, optimizeImage } from '../format.utils';

describe('format utils', () => {
  test('formatPrice should format prices in pounds', () => {
    expect(formatPrice(1250)).toBe('£1,250');
  });

  test('optimizeImage should add a transformation to cloudinary urls', () => {
    expect(
      optimizeImage(
        'https://res.cloudinary.com/demo/image/upload/v1/ring.jpg',
        700
      )
    ).toBe(
      'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_700/v1/ring.jpg'
    );
  });

  test('optimizeImage should leave other urls untouched', () => {
    expect(optimizeImage('https://example.com/ring.jpg', 700)).toBe(
      'https://example.com/ring.jpg'
    );
  });
});

describe('capitalize', () => {
  test('should uppercase only the first letter', () => {
    expect(capitalize('crusade necklace')).toBe('Crusade necklace');
  });
});
