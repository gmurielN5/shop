import { SpinnerOverlay, SpinnerContainer } from './spinner.styles';

type SpinnerProps = {
  // Height of the area the spinner centres in; defaults to most of the page
  height?: string;
};

const Spinner = ({ height = '60vh' }: SpinnerProps) => (
  <SpinnerOverlay data-testid="spinner" $height={height}>
    <SpinnerContainer />
  </SpinnerOverlay>
);

export default Spinner;
