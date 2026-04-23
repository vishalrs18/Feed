import type { LabelProps } from "../../types/sharedTypes";

const Label = ({
  htmlFor,
  labelClassName,
  label = "",
  ...props
}: LabelProps) => {
  const baseClasses = "block text-sm text-left font-medium text-gray-400 mb-1";
  return (
    <label
      htmlFor={htmlFor}
      className={`${baseClasses} ${labelClassName}`}
      {...props}
    >
      {label}
    </label>
  );
};

export default Label;
