import { FooterContainer, SourceLink } from './footer.styles';

const Footer = () => (
  <FooterContainer>
    <p>
      A portfolio project built with React, TypeScript, Redux-Saga,
      styled-components, Firebase and Stripe.
    </p>
    <SourceLink
      href="https://github.com/gmurielN5/shop"
      target="_blank"
      rel="noreferrer"
    >
      View the source on GitHub
    </SourceLink>
  </FooterContainer>
);

export default Footer;
