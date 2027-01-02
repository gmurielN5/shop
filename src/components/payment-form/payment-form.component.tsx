import { useState, FormEvent } from 'react';
import {
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { StripeCardElement } from '@stripe/stripe-js';
import { useSelector } from 'react-redux';

import {
  selectCartItems,
  selectCartTotal,
} from '../../store/cart/cart.selector';
import { selectCurrentUser } from '../../store/user/user.selector';

import { formatPrice } from '../../utils/format.utils';
import {
  isStripeConfigured,
  isStripeTestMode,
} from '../../utils/stripe/stripe.utils';

import {
  CardField,
  FormContainer,
  Hint,
  PaymentButton,
  Status,
} from './payment-form.styles';

type PaymentStatus = {
  isError: boolean;
  message: string;
};

const ifValidCardElement = (
  card: StripeCardElement | null
): card is StripeCardElement => card !== null;

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const amount = useSelector(selectCartTotal);
  const cartItems = useSelector(selectCartItems);
  const currentUser = useSelector(selectCurrentUser);
  const [isProcessingPayment, setIsProcessingPayment] =
    useState(false);
  const [status, setStatus] = useState<PaymentStatus | null>(null);

  const paymentHandler = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    const cardDetails = elements.getElement(CardElement);

    if (!ifValidCardElement(cardDetails)) return;

    setIsProcessingPayment(true);
    setStatus(null);

    try {
      const response = await fetch(
        '/.netlify/functions/create-payment-intent',
        {
          method: 'post',
          headers: {
            'Content-Type': 'application/json',
          },
          // Only ids and quantities: the function looks up the prices
          body: JSON.stringify({
            items: cartItems.map(({ id, quantity }) => ({ id, quantity })),
          }),
        }
      );

      if (!response.ok) throw new Error('Payment intent failed');

      const { clientSecret } = await response.json();

      const { error, paymentIntent } =
        await stripe.confirmCardPayment(clientSecret, {
          payment_method: {
            card: cardDetails,
            billing_details: {
              name: currentUser ? currentUser.displayName : 'Guest',
            },
          },
        });

      if (error) {
        setStatus({
          isError: true,
          message: error.message ?? 'Your card was not accepted.',
        });
      } else if (paymentIntent.status === 'succeeded') {
        setStatus({ isError: false, message: 'Payment successful.' });
      }
    } catch {
      setStatus({
        isError: true,
        message: 'The payment could not be completed. Try again.',
      });
    } finally {
      setIsProcessingPayment(false);
    }
  };

  if (!isStripeConfigured) {
    return (
      <Hint>Card payments are switched off in this environment.</Hint>
    );
  }

  return (
    <FormContainer onSubmit={paymentHandler}>
      <h2>Pay by card</h2>
      {isStripeTestMode && (
        <Hint>
          This is a demo, so no money is taken. Use card 4242 4242 4242
          4242 with any future date and any CVC.
        </Hint>
      )}
      <CardField>
        <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
      </CardField>
      {status && (
        <Status
          role={status.isError ? 'alert' : 'status'}
          $isError={status.isError}
        >
          {status.message}
        </Status>
      )}
      <PaymentButton isLoading={isProcessingPayment}>
        Pay {formatPrice(amount)}
      </PaymentButton>
    </FormContainer>
  );
};

export default PaymentForm;
