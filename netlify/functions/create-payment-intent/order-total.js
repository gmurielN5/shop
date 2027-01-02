// Works out what to charge from the catalogue's prices, never from prices
// sent by the browser. Returns the total in pence.

const MAX_QUANTITY = 20;

class OrderError extends Error {}

const validateItems = (items) => {
  if (!Array.isArray(items) || items.length === 0) {
    throw new OrderError('The cart is empty.');
  }

  for (const item of items) {
    if (
      !item ||
      !Number.isInteger(item.id) ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > MAX_QUANTITY
    ) {
      throw new OrderError('The cart has an invalid item.');
    }
  }
};

// `prices` maps each product id to its price in pounds
const getOrderTotal = (items, prices) => {
  validateItems(items);

  return items.reduce((total, { id, quantity }) => {
    const price = prices.get(id);
    if (typeof price !== 'number') {
      throw new OrderError('A product in the cart is no longer for sale.');
    }
    return total + Math.round(price * 100) * quantity;
  }, 0);
};

module.exports = { getOrderTotal, OrderError, MAX_QUANTITY };
