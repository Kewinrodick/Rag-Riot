function Input({
  label,
  error,
  className = "",
  as = "input",
  ...props
}) {
  const sharedClasses = [
    "w-full rounded-none border-4 border-black bg-[var(--input-bg)] px-3 py-3 text-sm font-bold leading-6 text-[var(--text-main)] outline-none transition-transform duration-150 sm:px-4 sm:text-base",
    "placeholder:text-[var(--text-muted)] focus:-translate-x-[2px] focus:-translate-y-[2px] focus:shadow-brutal-sm disabled:cursor-not-allowed disabled:bg-zinc-400",
    className,
  ].join(" ");

  const Component = as;

  return (
    <label className="block min-w-0">
      {label ? (
        <span className="mb-2 block text-sm uppercase tracking-wide">
          {label}
        </span>
      ) : null}
      <Component className={sharedClasses} {...props} />
      {error ? (
        <span className="mt-2 block text-sm uppercase text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export default Input;
