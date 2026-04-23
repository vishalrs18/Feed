import Input from "../atoms/Input";
import Label from "../atoms/Label";
import type { InputProps, LabelProps } from "../../types/sharedTypes";

type FormInputProps = InputProps &
  LabelProps & {
    formClassName?: string;
  };

const FormInput = ({
  label,
  placeholder,
  value,
  type = "text",
  formClassName = "",
  htmlFor = "",
  id = "",
  onChange,
}: FormInputProps) => {
  const baseClasses = "mb-4 flex flex-col gap-2";
  return (
    <div className={`${baseClasses} ${formClassName}`}>
      {label && <Label label={label} htmlFor={htmlFor} />}
      <Input
        id={id}
        placeholder={placeholder}
        value={value}
        type={type}
        onChange={onChange}
      />
    </div>
  );
};

export default FormInput;
