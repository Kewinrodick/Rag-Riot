import { useState } from "react";
import { Navigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import ChatBubble from "../components/ChatBubble";
import Input from "../components/Input";
import Loader from "../components/Loader";
import Star9 from "../components/stars/s9";
import Star40 from "../components/stars/s40";
import { useAutoScroll } from "../hooks/useAutoScroll";
import { useChat } from "../hooks/useChat";
import { useAppStore } from "../store/useAppStore";

function ChatPage() {
  const [question, setQuestion] = useState("");
  const [isSending, setIsSending] = useState(false);

  const messages = useAppStore((state) => state.messages);
  const addToast = useAppStore((state) => state.addToast);
  const clearMessages = useAppStore((state) => state.clearMessages);
  const docId = useAppStore((state) => state.docId);
  const documentName = useAppStore((state) => state.documentName);
  const bottomRef = useAutoScroll(messages);
  const { sendQuestion } = useChat();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (isSending) {
      return;
    }

    setIsSending(true);
    const didSend = await sendQuestion(question);

    if (didSend) {
      setQuestion("");
    }

    setIsSending(false);
  };

  const handleQuestionKeyDown = (event) => {
    if (event.key !== "Enter") {
      return;
    }

    if (event.ctrlKey) {
      const textarea = event.currentTarget;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const nextQuestion = `${question.slice(0, start)}\n${question.slice(end)}`;

      event.preventDefault();
      setQuestion(nextQuestion);

      window.requestAnimationFrame(() => {
        textarea.selectionStart = start + 1;
        textarea.selectionEnd = start + 1;
      });
      return;
    }

    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  const handleCopy = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      addToast({ type: "success", message: "Response copied to clipboard." });
    } catch (error) {
      addToast({
        type: "error",
        message: "Copy failed. Your browser blocked clipboard access.",
      });
    }
  };

  const handleRetry = async (failedQuestion) => {
    if (!failedQuestion || isSending) {
      return;
    }

    setIsSending(true);
    await sendQuestion(failedQuestion);
    setIsSending(false);
  };

  const hasMessages = messages.length > 0;
  const hasDocId = Boolean(docId);

  if (!hasDocId) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="grid min-w-0 gap-4 sm:gap-6 xl:grid-cols-[minmax(260px,320px)_minmax(0,1fr)]">
      <div className="grid min-w-0 gap-4 sm:gap-6 xl:sticky xl:top-4 xl:self-start">
        <Card color="bg-[var(--panel-secondary)] text-[var(--panel-ink)]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs uppercase">Your file</p>
            <Star40
              size={40}
              color="var(--button-yellow)"
              stroke="#000000"
              strokeWidth={8}
              className="shrink-0 rotate-[8deg]"
            />
          </div>
          <h2 className="mt-2 text-2xl uppercase leading-none sm:text-3xl">File Chat</h2>
          <p className="mt-4 break-words text-sm uppercase leading-6">
            {hasDocId
              ? `Chatting with ${documentName || "your uploaded file"}.`
              : "Upload a document to start chatting."}
          </p>
          <div className="mt-5 grid gap-3">
            <Button
              variant="yellow"
              onClick={clearMessages}
              disabled={!hasMessages || isSending}
            >
              Clear Chat
            </Button>
          </div>
        </Card>

        <Card color="bg-[var(--surface-primary)]">
          <p className="text-xs uppercase text-[var(--text-muted)]">
            Chat tips
          </p>
          <ul className="mt-3 space-y-3 text-sm uppercase leading-6">
            <li>Your questions appear on the right.</li>
            <li>Answers appear on the left.</li>
            <li>Ask about names, dates, summaries, or specific sections.</li>
          </ul>
        </Card>
      </div>

      <Card
        color="bg-[var(--panel-accent)]"
        className="flex flex-col text-[var(--panel-ink)] xl:self-start"
      >
        <div className="mb-4 flex flex-col gap-4 border-b-4 border-black pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <p className="text-xs uppercase">Chat</p>
              <Star9
                size={30}
                color="var(--surface-primary)"
                stroke="#000000"
                strokeWidth={10}
                className="rotate-[12deg]"
              />
            </div>
            <h3 className="text-2xl uppercase leading-none sm:text-3xl">Ask your file</h3>
            <p className="max-w-2xl text-sm uppercase leading-6 text-[var(--panel-ink-soft)]">
              Ask questions in plain language and get answers from your file.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {isSending ? <Loader label="Getting your answer..." /> : null}
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="border-4 border-black bg-[var(--chat-canvas)] shadow-brutal-sm">
            <div className="flex flex-col gap-2 border-b-4 border-black px-4 py-3 text-xs uppercase sm:flex-row sm:items-center sm:justify-between">
              <span>{hasDocId ? "Conversation" : "Waiting for a document"}</span>
              <span className="text-[var(--panel-ink-soft)] sm:text-right">
                {hasDocId ? "Ask anything about your file" : "Upload to start"}
              </span>
            </div>
            <div className="scrollbar-brutal flex h-[clamp(320px,44vh,560px)] min-h-[0] flex-col gap-4 overflow-y-auto p-3 sm:p-5">
              {!hasMessages ? (
                <div className="mx-auto my-auto max-w-xl border-4 border-black bg-[var(--surface-primary)] p-4 text-center shadow-brutal-sm sm:p-6">
                  <p className="text-sm uppercase leading-6 text-[var(--text-main)]">
                    {hasDocId
                      ? "No messages yet. Ask your first question to begin."
                      : "Upload a document first to begin."}
                  </p>
                </div>
              ) : (
                messages.map((message) => (
                  <ChatBubble
                    key={message.id}
                    message={message}
                    isLoading={message.status === "loading"}
                    onCopy={handleCopy}
                    onRetry={handleRetry}
                  />
                ))
              )}
              <div ref={bottomRef} />
            </div>
          </div>

          <form
            className="border-4 border-black bg-[var(--surface-primary)] p-3 shadow-brutal-sm sm:p-4"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <Input
                as="textarea"
                rows={3}
                label="Your next question"
                placeholder={
                  hasDocId
                    ? "Ask for a summary, a detail, or anything you want to understand..."
                    : "Upload a document first to start chatting."
                }
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={handleQuestionKeyDown}
                disabled={!hasDocId || isSending}
                className="resize-none"
              />

              <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:min-w-[180px] lg:flex-col lg:items-stretch">
                <Button
                  type="submit"
                  variant="black"
                  loading={isSending}
                  disabled={!hasDocId}
                  className="w-full"
                >
                  Send
                </Button>
                <Button
                  type="button"
                  variant="white"
                  disabled={!question.trim() || isSending}
                  onClick={() => setQuestion("")}
                  className="w-full"
                >
                  Clear Input
                </Button>
              </div>
            </div>
          </form>
        </div>
      </Card>
    </section>
  );
}

export default ChatPage;
