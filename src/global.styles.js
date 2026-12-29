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
		outline: 2px solid ${colors.accent};
		outline-offset: 3px;
	}
	@media (prefers-reduced-motion: reduce) {
		*, *::before, *::after {
			transition-duration: 0.01ms !important;
		}
	}
`;
