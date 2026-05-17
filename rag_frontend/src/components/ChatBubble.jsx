import Button from "./Button";

function ChatBubble({
  message,
  onCopy,
  onRetry,
  isLoading = false,
}) {
  const isUser = message.role === "user";
  const isError = message.status === "error";
  const createdAtLabel = message.createdAt
    ? new Date(message.createdAt).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  return (
    <div
      className={[
        "flex w-full animate-float-in",
        isUser ? "justify-end" : "justify-start",
      ].join(" ")}
    >
      <div
        className={[
          "w-fit min-w-0 max-w-[96%] rounded-none border-4 border-black p-3 shadow-brutal-sm sm:min-w-[14rem] sm:max-w-[78%] sm:p-4",
          isUser
            ? "ml-auto bg-[var(--bubble-user)] text-[var(--panel-ink)]"
            : isError
              ? "mr-auto bg-[var(--bubble-error)] text-[var(--panel-ink)]"
              : "mr-auto bg-[var(--bubble-assistant)] text-[var(--text-main)]",
        ].join(" ")}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
          <div className="min-w-0 flex-1">
            <div
              className={[
                "flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase",
                isUser
                  ? "justify-end text-[var(--panel-ink-soft)]"
                  : "text-[var(--text-muted)]",
              ].join(" ")}
            >
              <span>{isUser ? "You" : isError ? "Notice" : "Answer"}</span>
              {createdAtLabel ? <span>{createdAtLabel}</span> : null}
            </div>
            <div
              className={[
                "mt-2 whitespace-pre-wrap break-words text-sm leading-6 sm:text-base",
                isUser ? "text-right" : "text-left",
              ].join(" ")}
            >
              {isLoading ? "Thinking..." : message.content}
            </div>
          </div>
          {!isUser && !isLoading ? (
            <div className="flex w-full shrink-0 flex-wrap gap-2 self-start sm:w-auto sm:justify-end">
              <Button
                variant="cyan"
                size="sm"
                className="px-3 py-2 text-xs"
                onClick={() => onCopy(message.content)}
              >
                Copy
              </Button>
              {isError ? (
                <Button
                  variant="yellow"
                  size="sm"
                  className="px-3 py-2 text-xs"
                  onClick={() => onRetry(message.failedQuestion)}
                >
                  Retry
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ChatBubble;
