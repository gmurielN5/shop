import { ButtonHTMLAttributes } from 'react';

import {
  BaseButton,
  InvertedButton,
  LoadingSpinner,
} from './button.styles';
import { BUTTON_TYPE_CLASSES } from './button.types';

const BUTTONS: Record<BUTTON_TYPE_CLASSES, typeof BaseButton> = {
  [BUTTON_TYPE_CLASSES.base]: BaseButton,
  [BUTTON_TYPE_CLASSES.inverted]: InvertedButton,
};

export type ButtonProps = {
  buttonType?: BUTTON_TYPE_CLASSES;
  isLoading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({
  children,
  buttonType = BUTTON_TYPE_CLASSES.base,
  isLoading = false,
  ...otherProps
}: ButtonProps) => {
  const CustomButton = BUTTONS[buttonType];
  return (
    <CustomButton disabled={isLoading} {...otherProps}>
      {isLoading ? <LoadingSpinner /> : children}
    </CustomButton>
  );
};

export default Button;
