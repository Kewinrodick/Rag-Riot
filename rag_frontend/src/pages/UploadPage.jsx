import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";
import Loader from "../components/Loader";
import Star9 from "../components/stars/s9";
import Star40 from "../components/stars/s40";
import { uploadDocument } from "../services/api";
import { useAppStore } from "../store/useAppStore";

const ACCEPTED_DOCUMENTS =
  ".pdf,.doc,.docx,.txt,.md,.rtf,.csv,.xls,.xlsx,.ppt,.pptx";

const SUPPORTED_EXTENSIONS = ACCEPTED_DOCUMENTS.split(",");

function UploadPage() {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const setDocId = useAppStore((state) => state.setDocId);
  const setDocumentName = useAppStore((state) => state.setDocumentName);
  const clearMessages = useAppStore((state) => state.clearMessages);
  const addToast = useAppStore((state) => state.addToast);

  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [fileName, setFileName] = useState("");

  const progressLabel = useMemo(
    () => `${displayProgress}% uploaded`,
    [displayProgress],
  );

  useEffect(() => {
    if (displayProgress === progress) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setDisplayProgress((current) => {
        if (current === progress) {
          return current;
        }

        const difference = progress - current;
        const step = Math.max(1, Math.ceil(Math.abs(difference) / 6));
        const nextValue =
          difference > 0
            ? Math.min(progress, current + step)
            : Math.max(progress, current - step);

        return nextValue;
      });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [displayProgress, progress]);

  const validateFile = (file) => {
    if (!file) {
      addToast({ type: "error", message: "Choose a document before uploading." });
      return false;
    }

    const fileName = file.name.toLowerCase();
    const isSupported = SUPPORTED_EXTENSIONS.some((extension) =>
      fileName.endsWith(extension),
    );

    if (!isSupported) {
      addToast({
        type: "error",
        message: "Upload a PDF, Word, text, spreadsheet, or presentation file.",
      });
      return false;
    }

    return true;
  };

  const handleUpload = async (file) => {
    if (!validateFile(file)) {
      return;
    }

    setFileName(file.name);
    setProgress(0);
    setDisplayProgress(0);
    setIsUploading(true);

    try {
      const data = await uploadDocument(file, (event) => {
        if (!event.total) {
          return;
        }

        setProgress(Math.round((event.loaded * 100) / event.total));
      });

      const nextDocId = data.docId || data.id || data.documentId;

      if (!nextDocId) {
        throw new Error("Your file uploaded, but chat could not start. Please try again.");
      }

      setDocId(nextDocId);
      setDocumentName(file.name);
      clearMessages();
      addToast({
        type: "success",
        message: "Document uploaded. You can start asking questions.",
      });
      setProgress(100);
      window.setTimeout(() => navigate("/chat"), 450);
    } catch (error) {
      addToast({
        type: "error",
        message: error.message || "Your file could not be uploaded. Please try again.",
      });
    } finally {
      setIsUploading(false);
    }
  };

  const onFileChange = async (event) => {
    const file = event.target.files?.[0];
    await handleUpload(file);
    event.target.value = "";
  };

  const onDrop = async (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    await handleUpload(file);
  };

  return (
    <section className="grid items-stretch gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
      <Card
        color="bg-[var(--panel-accent)] text-[var(--panel-ink)]"
        className="relative flex h-full flex-col overflow-visible"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs uppercase">Start here</p>
            <h2 className="mt-2 text-[clamp(1.8rem,10vw,3rem)] uppercase leading-none tracking-normal sm:text-4xl lg:text-5xl">
              Upload a document and ask it anything.
            </h2>
            <p className="mt-4 max-w-xl text-sm sm:text-base">
              Add one file, then jump into a simple chat where every answer is
              based on what you uploaded.
            </p>
          </div>
          <div className="pointer-events-none hidden shrink-0 sm:block">
            <Star40
              size={52}
              color="var(--button-cyan)"
              stroke="#000000"
              strokeWidth={8}
              className="rotate-[8deg]"
            />
          </div>
        </div>

        <div
          onDragEnter={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={(event) => {
            event.preventDefault();
            setIsDragging(false);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDrop={onDrop}
          className={[
            "mt-6 min-h-[260px] border-4 border-dashed border-black p-4 transition-all duration-150 sm:mt-auto sm:min-h-[340px] sm:p-8 lg:min-h-[410px] lg:p-10",
            isDragging
              ? "animate-pulse-border bg-[var(--surface-muted)] shadow-brutal-sm -translate-x-[2px] -translate-y-[2px]"
              : "bg-[var(--surface-primary)]",
          ].join(" ")}
        >
          <div className="flex h-full flex-col justify-center gap-5">
            <div>
              <p className="text-xl uppercase leading-tight sm:text-2xl">Drag your document here</p>
              <p className="mt-2 text-sm uppercase leading-6">
                or choose one from your computer.
              </p>
            </div>

            <input
              ref={inputRef}
              type="file"
              accept={ACCEPTED_DOCUMENTS}
              className="hidden"
              onChange={onFileChange}
            />

            <div className="grid gap-3 sm:flex sm:flex-wrap">
              <Button
                variant="cyan"
                onClick={() => inputRef.current?.click()}
                disabled={isUploading}
                className="w-full sm:w-auto"
              >
                Choose File
              </Button>
            </div>

            {fileName ? (
              <p className="text-sm uppercase leading-6">Selected file: {fileName}</p>
            ) : (
              <p className="text-sm uppercase leading-6">No file selected yet.</p>
            )}

            {isUploading ? (
              <div className="space-y-3">
                <Loader label="Uploading document..." />
                <div className="border-4 border-black bg-[var(--surface-primary)] p-1">
                  <div
                    className="h-5 border-r-4 border-black bg-cyan-300 transition-all duration-150 sm:h-6"
                    style={{ width: `${displayProgress}%` }}
                  />
                </div>
                <p className="text-sm uppercase">{progressLabel}</p>
              </div>
            ) : null}
          </div>
        </div>
      </Card>

      <div className="grid h-full gap-6">
        <Card color="bg-[var(--panel-secondary)] text-[var(--panel-ink)]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs uppercase">Good to know</p>
            <Star40
              size={42}
              color="var(--surface-primary)"
              stroke="#000000"
              strokeWidth={8}
              className="shrink-0 rotate-[10deg]"
            />
          </div>
          <h3 className="mt-3 text-xl uppercase leading-none sm:text-2xl">Before You Start</h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 sm:space-y-4 sm:text-base lg:text-lg">
            <li className="border-l-4 border-black pl-4">
              You can upload PDF, Word, text, spreadsheet, or presentation files.
            </li>
            <li className="border-l-4 border-black pl-4">
              You will see the upload progress while your file is added.
            </li>
            <li className="border-l-4 border-black pl-4">
              The file name stays visible so you know what you are chatting with.
            </li>
            <li className="border-l-4 border-black pl-4">
              If something goes wrong, you will see a quick message.
            </li>
          </ul>
        </Card>

        <Card color="bg-[var(--panel-primary)] text-[var(--panel-ink)]">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs uppercase">Question ideas</p>
            <Star9
              size={42}
              color="var(--button-pink)"
              stroke="#000000"
              strokeWidth={8}
              className="shrink-0 rotate-[-10deg]"
            />
          </div>
          <h3 className="mt-3 text-xl uppercase leading-none sm:text-2xl">Try Asking</h3>
          <ul className="mt-5 space-y-3 text-sm leading-7 sm:space-y-4 sm:text-base lg:text-lg">
            <li className="border-l-4 border-black pl-4">
              Give me a short summary of this file.
            </li>
            <li className="border-l-4 border-black pl-4">
              What are the most important points?
            </li>
            <li className="border-l-4 border-black pl-4">
              Turn this into bullet points or action items.
            </li>
            <li className="border-l-4 border-black pl-4">
              Explain one section in simpler words.
            </li>
          </ul>
        </Card>
      </div>
    </section>
  );
}

export default UploadPage;
