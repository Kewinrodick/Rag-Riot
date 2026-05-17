function Card({
  children,
  className = "",
  color = "bg-[var(--surface-primary)] text-[var(--text-main)]",
}) {
  return (
    <div
      className={[
        "rounded-none border-4 border-black p-4 shadow-brutal sm:p-5",
        color,
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}

export default Card;
