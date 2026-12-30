import { createGlobalStyle } from 'styled-components';

import { colors, fonts } from './theme';

export const GlobalStyle = createGlobalStyle`
	*, *::before, *::after {
		box-sizing: border-box;
	}
	body {
		margin: 0;
		font-family: ${fonts.body};
		font-size: 16px;
		line-height: 1.5;
		color: ${colors.ink};
		background: ${colors.paper};
		-webkit-font-smoothing: antialiased;
	}
	h1, h2, h3, p {
		margin: 0;
	}
	h1, h2 {
		font-family: ${fonts.display};
		font-weight: 400;
		line-height: 1;
		text-wrap: balance;
	}
	/* Page titles */
	h1 {
		font-size: clamp(44px, 5vw, 72px);
	}
	/* Section headings */
	h2 {
		font-size: clamp(28px, 2.6vw, 36px);
	}
	/* Item names, in the body font */
	h3 {
		font-size: 17px;
		font-weight: 600;
	}
	a {
		text-decoration: none;
		color: inherit;
	}
	button {
		font: inherit;
		color: inherit;
	}
	img {
		display: block;
		max-width: 100%;
	}
	:focus-visible {
		outline: 2px solid ${colors.ink};
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		*, *::before, *::after {
			transition-duration: 0.01ms !important;
		}
	}
`;
