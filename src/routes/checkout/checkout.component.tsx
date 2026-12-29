import { useSelector } from 'react-redux';

import {
  selectCartItems,
  selectCartTotal,
} from '../../store/cart/cart.selector';
import { formatPrice } from '../../utils/format.utils';

import CheckoutItem from '../../components/checkout-item/checkout-item.component';
import PaymentForm from '../../components/payment-form/payment-form.component';

import {
  CheckoutContainer,
  CheckoutLayout,
  EmptyCart,
  ShopLink,
  Summary,
  Total,
} from './checkout.styles';

const Checkout = () => {
  const cartItems = useSelector(selectCartItems);
  const cartTotal = useSelector(selectCartTotal);

  return (
    <CheckoutContainer>
      <h1>Checkout</h1>
      {cartItems.length ? (
        <CheckoutLayout>
          <div>
            {cartItems.map((cartItem) => (
              <CheckoutItem key={cartItem.id} cartItem={cartItem} />
            ))}
          </div>
          <Summary>
            <Total>
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </Total>
            <PaymentForm />
          </Summary>
        </CheckoutLayout>
      ) : (
        <EmptyCart>
          <p>Your cart is empty.</p>
          <ShopLink to="/shop">Shop all jewellery</ShopLink>
        </EmptyCart>
      )}
    </CheckoutContainer>
  );
};

export default Checkout;
