export const Button = ({
  children = null,
  text = "",
  className = "",
  type = "button",
  onClick,
  disabled = false,
  isLoading = false,
}: {
  text?: string;
  children?: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}) => {
  const buttonClassName = className
    ? className
    : "bg-blue-500 text-white py-2 rounded-lg px-4 disabled:bg-gray-300 disabled:text-gray-500";
  return (
    <button
      type={type}
      {...(onClick ? { onClick } : {})}
      disabled={disabled || isLoading}
      className={buttonClassName}
    >
      {isLoading ? (
        <span className="loader">Loading...</span>
      ) : children ? (
        children
      ) : (
        text
      )}
    </button>
  );
};
