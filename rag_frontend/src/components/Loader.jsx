function Loader({ label = "Loading..." }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex gap-1">
        <span className="h-4 w-4 animate-bounce rounded-none border-4 border-black bg-[var(--loader-red)] [animation-delay:-0.2s]" />
        <span className="h-4 w-4 animate-bounce rounded-none border-4 border-black bg-[var(--loader-cyan)] [animation-delay:-0.1s]" />
        <span className="h-4 w-4 animate-bounce rounded-none border-4 border-black bg-[var(--loader-yellow)]" />
      </div>
      <span className="text-sm uppercase">{label}</span>
    </div>
  );
}

export default Loader;
