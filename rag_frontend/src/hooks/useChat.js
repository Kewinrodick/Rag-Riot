import { askQuestion } from "../services/api";
import { useAppStore } from "../store/useAppStore";

const buildMessage = (overrides) => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  role: "assistant",
  content: "",
  status: "success",
  createdAt: new Date().toISOString(),
  ...overrides,
});

export function useChat() {
  const docId = useAppStore((state) => state.docId);
  const addMessage = useAppStore((state) => state.addMessage);
  const replaceMessage = useAppStore((state) => state.replaceMessage);
  const addToast = useAppStore((state) => state.addToast);

  const sendQuestion = async (question) => {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion) {
      addToast({ type: "error", message: "Type a question before sending." });
      return false;
    }

    if (!docId) {
      addToast({
        type: "error",
        message: "Upload a document first so there is a file to answer from.",
      });
      return false;
    }

    addMessage(
      buildMessage({
        role: "user",
        content: trimmedQuestion,
      }),
    );

    const pendingId = `${Date.now()}-pending`;
    addMessage(
      buildMessage({
        id: pendingId,
        role: "assistant",
        content: "Thinking...",
        status: "loading",
      }),
    );

    try {
      const response = await askQuestion({
        question: trimmedQuestion,
        docId,
      });

      const answer =
        response.answer || response.response || response.message || "No answer returned.";

      replaceMessage(pendingId, {
        content: answer,
        status: "success",
      });

      return true;
    } catch (error) {
      replaceMessage(pendingId, {
        content: error.message || "The assistant request failed.",
        status: "error",
        failedQuestion: trimmedQuestion,
      });
      addToast({
        type: "error",
        message: error.message || "The assistant request failed.",
      });
      return false;
    }
  };

  return {
    docId,
    sendQuestion,
  };
}
