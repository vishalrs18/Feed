import type { InputProps } from "../../types/sharedTypes";

const Input = ({
  placeholder,
  type = "text",
  value,
  inputClassName,
  id = "",
  onChange,
  required = true,
}: InputProps) => {
  const baseClasses =
    "border border-gray-300 rounded-md p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500";
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      className={`${baseClasses} ${inputClassName}`}
      id={id}
      onChange={onChange}
      required={required}
    />
  );
};

export default Input;
