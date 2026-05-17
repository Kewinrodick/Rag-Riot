import Button from "./Button";

const toneClasses = {
  success: "bg-[#00d9ff] text-black",
  error: "bg-[#ff7c7c] text-black",
  info: "bg-[#ffe15a] text-black",
};

const toneLabels = {
  success: "Success",
  error: "Error",
  info: "Notice",
};

function Toast({ toast, onDismiss }) {
  return (
    <div
      className={[
        "w-full animate-float-in rounded-none border-4 border-black p-4 shadow-brutal",
        toneClasses[toast.type] || toneClasses.info,
      ].join(" ")}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border-4 border-black bg-white text-lg leading-none text-black">
          {toast.type === "success" ? "!" : toast.type === "error" ? "x" : "i"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-wide">
            {toneLabels[toast.type] || toneLabels.info}
          </p>
          <p className="mt-1 text-sm leading-6">{toast.message}</p>
        </div>
        <Button
          variant="white"
          size="sm"
          className="shrink-0 px-3 py-2 text-xs"
          onClick={() => onDismiss(toast.id)}
        >
          x
        </Button>
      </div>
    </div>
  );
}

export default Toast;
