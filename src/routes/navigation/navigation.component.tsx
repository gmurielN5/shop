import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

import CartIcon from '../../components/cart-icon/cart-icon.component';
import CartDropdown from '../../components/cart-dropdown/cart-dropdown.component';

import Footer from '../../components/footer/footer.component';
import Spinner from '../../components/spinner/spinner.component';

import { selectCurrentUser } from '../../store/user/user.selector';
import { selectIsCartOpen } from '../../store/cart/cart.selector';

import { setIsCartOpen } from '../../store/cart/cart.action';
import { signOutStart } from '../../store/user/user.action';

import logo from '../../assets/logo.png';

import {
  NavigationContainer,
  NavLinks,
  NavLink,
  NavButton,
  PageContainer,
  LogoContainer,
} from './navigation.styles';

const Navigation = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const isCartOpen = useSelector(selectIsCartOpen);

  const { pathname } = useLocation();
  const previousPathname = useRef(pathname);

  useEffect(() => {
    if (previousPathname.current === pathname) return;
    previousPathname.current = pathname;
    dispatch(setIsCartOpen(false));
    window.scrollTo(0, 0);
  }, [pathname, dispatch]);

  const signOutUser = () => dispatch(signOutStart());
  return (
    <PageContainer>
      <NavigationContainer>
        <LogoContainer to="/">
          <img
            src={logo}
            alt="gisele ganne"
            width="150"
            height="24"
          />
        </LogoContainer>
        <NavLinks>
          <NavLink to="/shop">SHOP</NavLink>
          {currentUser ? (
            <NavButton type="button" onClick={signOutUser}>
              SIGN OUT
            </NavButton>
          ) : (
            <NavLink to="/auth">SIGN IN</NavLink>
          )}
          <CartIcon />
        </NavLinks>
        {isCartOpen && <CartDropdown />}
      </NavigationContainer>
      <main>
        <Suspense fallback={<Spinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </PageContainer>
  );
};

export default Navigation;
