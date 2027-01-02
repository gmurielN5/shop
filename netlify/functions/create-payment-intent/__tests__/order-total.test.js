import { getOrderTotal, MAX_QUANTITY } from '../order-total';

const prices = new Map([
  [1, 329],
  [2, 1250],
  [4, 285.5],
]);

describe('getOrderTotal', () => {
  test('It should total the cart in pence from the catalogue prices', () => {
    expect(
      getOrderTotal(
        [
          { id: 1, quantity: 2 },
          { id: 4, quantity: 1 },
        ],
        prices
      )
    ).toBe(329_00 * 2 + 285_50);
  });

  test('It should ignore any price the browser sends', () => {
    expect(getOrderTotal([{ id: 2, quantity: 1, price: 1 }], prices)).toBe(
      1250_00
    );
  });

  test('It should refuse products that are not in the catalogue', () => {
    expect(() => getOrderTotal([{ id: 99, quantity: 1 }], prices)).toThrow(
      'no longer for sale'
    );
  });

  test.each([
    ['an empty cart', []],
    ['no cart', undefined],
    ['a quantity of zero', [{ id: 1, quantity: 0 }]],
    ['a negative quantity', [{ id: 1, quantity: -3 }]],
    ['a fractional quantity', [{ id: 1, quantity: 1.5 }]],
    ['too many of one piece', [{ id: 1, quantity: MAX_QUANTITY + 1 }]],
    ['an id that is not a number', [{ id: '1', quantity: 1 }]],
  ])('It should refuse %s', (_, items) => {
    expect(() => getOrderTotal(items, prices)).toThrow();
  });
});
