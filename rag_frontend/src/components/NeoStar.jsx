function NeoStar({
  className = "",
  fill = "var(--surface-primary)",
  stroke = "#000000",
  variant = "burst",
}) {
  const starPaths = {
    burst:
      "M50 2 60 28 88 12 72 40 98 50 72 60 88 88 60 72 50 98 40 72 12 88 28 60 2 50 28 40 12 12 40 28Z",
    spark:
      "M50 6 58 32 84 24 68 50 94 58 68 66 76 92 50 76 24 92 32 66 6 58 32 50 16 24 42 32Z",
    diamond:
      "M50 4 66 34 96 50 66 66 50 96 34 66 4 50 34 34Z",
  };

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      fill={fill}
      stroke={stroke}
      strokeWidth="6"
      strokeLinejoin="round"
    >
      <path d={starPaths[variant] || starPaths.burst} />
    </svg>
  );
}

export default NeoStar;
