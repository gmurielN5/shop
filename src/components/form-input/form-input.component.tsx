import { InputHTMLAttributes, FC, useId } from 'react';
import { FormInputLabel, Input, Group } from './form-input.styles';

type FormInputProps = {
  label: string;
} & InputHTMLAttributes<HTMLInputElement>;

const FormInput: FC<FormInputProps> = ({ label, ...otherProps }) => {
  const generatedId = useId();
  const id = otherProps.id ?? generatedId;

  return (
    <Group>
      {label && <FormInputLabel htmlFor={id}>{label}</FormInputLabel>}
      <Input {...otherProps} id={id} />
    </Group>
  );
};

export default FormInput;
