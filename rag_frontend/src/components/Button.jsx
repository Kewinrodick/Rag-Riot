const variantClasses = {
  yellow: "bg-[var(--button-yellow)] text-[var(--panel-ink)]",
  cyan: "bg-[var(--button-cyan)] text-[var(--panel-ink)]",
  red: "bg-[var(--button-red)] text-[var(--panel-ink)]",
  pink: "bg-[var(--button-pink)] text-[var(--panel-ink)]",
  white: "bg-[var(--surface-primary)] text-[var(--text-main)]",
  black: "bg-[var(--button-black)] text-[var(--button-black-ink)]",
};

const sizeClasses = {
  sm: "px-3 py-2 text-xs sm:px-4 sm:text-sm",
  md: "px-4 py-3 text-sm sm:px-5 sm:text-base",
  lg: "px-5 py-4 text-base sm:px-6 sm:text-lg",
};

function Button({
  children,
  className = "",
  variant = "yellow",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  ...props
}) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={[
        "min-h-11 rounded-none border-4 border-black font-black uppercase leading-tight tracking-wide transition-all duration-150",
        "shadow-brutal-sm hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-brutal",
        "focus:outline-none focus:ring-0 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-brutal-sm",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? "Working..." : children}
    </button>
  );
}

export default Button;
