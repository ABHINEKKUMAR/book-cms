export function Button({ children, variant = "primary", ...props }: any) {
  const base =
    "px-4 py-2 rounded-lg text-sm font-medium transition";

  const variants: any = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white",
    ghost: "bg-white/10 hover:bg-white/20",
    danger: "bg-red-500 hover:bg-red-600 text-white",
  };

  return (
    <button className={`${base} ${variants[variant]}`} {...props}>
      {children}
    </button>
  );
}