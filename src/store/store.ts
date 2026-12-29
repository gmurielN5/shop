import {
  compose,
  createStore,
  applyMiddleware,
  Middleware,
} from 'redux';
import {
  persistStore,
  persistReducer,
  createTransform,
  PersistConfig,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import logger from 'redux-logger';
import createSagaMiddleware from 'redux-saga';

import { rootSaga } from './root-saga';

import { rootReducer } from './root-reducer';
import { CartState } from './cart/cart.reducer';

export type RootState = ReturnType<typeof rootReducer>;

declare global {
  interface Window {
    __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose;
  }
}

type ExtendedPersistConfig = PersistConfig<RootState> & {
  whitelist: (keyof RootState)[];
};

// Keep the cart's contents between visits, but not the open dropdown
const closeCartOnLoad = createTransform<CartState, CartState>(
  null,
  (cart) => ({ ...cart, isCartOpen: false }),
  { whitelist: ['cart'] }
);

const persistConfig: ExtendedPersistConfig = {
  key: 'root',
  storage,
  whitelist: ['cart'],
  transforms: [closeCartOnLoad],
};

const sagaMiddleware = createSagaMiddleware();

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middleWares = [
  import.meta.env.DEV && logger,
  sagaMiddleware,
].filter((middleware): middleware is Middleware =>
  Boolean(middleware)
);

const composeEnhancer =
  (import.meta.env.DEV &&
    window &&
    window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  compose;

const composedEnhancers = composeEnhancer(
  applyMiddleware(...middleWares)
);

export const store = createStore(
  persistedReducer,
  undefined,
  composedEnhancers
);

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);
