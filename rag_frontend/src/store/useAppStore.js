import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const makeToast = (message, type = "info") => ({
  id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
  message,
  type,
  duration: 3200,
});

export const useAppStore = create(
  persist(
    (set) => ({
      docId: "",
      documentName: "",
      messages: [],
      toasts: [],
      theme: "light",
      setDocId: (docId) => set({ docId }),
      setDocumentName: (documentName) => set({ documentName }),
      clearDocId: () => set({ docId: "", documentName: "" }),
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),
      replaceMessage: (messageId, nextMessage) =>
        set((state) => ({
          messages: state.messages.map((message) =>
            message.id === messageId ? { ...message, ...nextMessage } : message,
          ),
        })),
      setMessages: (messages) => set({ messages }),
      clearMessages: () => set({ messages: [] }),
      addToast: (toast) =>
        set((state) => ({
          toasts: [...state.toasts, makeToast(toast.message, toast.type)],
        })),
      removeToast: (toastId) =>
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== toastId),
        })),
      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === "light" ? "dark" : "light",
        })),
    }),
    {
      name: "rag-riot-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
      }),
    },
  ),
);
