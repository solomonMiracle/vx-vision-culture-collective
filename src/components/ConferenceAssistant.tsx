import { useEffect, useRef, useState } from "react";
import type { UIMessage, ChatStatus } from "ai";
import { MessageCircle, X, Trash2, Copy } from "lucide-react";
import logo from "@/assets/vx-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import {
  Message,
  MessageContent,
  MessageResponse,
  MessageAction,
  MessageActions,
} from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";

export function ConferenceAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UIMessage[]>([]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<ChatStatus>("ready");
  const [error, setError] = useState("");
  const textarea = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const busy = status === "submitted" || status === "streaming";
  useEffect(() => {
    if (open) textarea.current?.focus();
  }, [open]);
  useEffect(() => () => abort.current?.abort(), []);
  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };

  async function send(text: string) {
    if (!text.trim() || busy) return;
    const user: UIMessage = {
      id: crypto.randomUUID(),
      role: "user",
      parts: [{ type: "text", text: text.trim() }],
    };
    const history = [...messages, user];
    const assistantId = crypto.randomUUID();
    setMessages(history);
    setInput("");
    setError("");
    setStatus("submitted");
    textarea.current?.focus();
    const controller = new AbortController();
    abort.current = controller;
    let output = "";
    let finished = false;
    try {
      const response = await fetch("/api/conference-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: history
            .map((m) => ({
              role: m.role,
              content: m.parts
                .filter((p) => p.type === "text")
                .map((p) => p.text)
                .join(""),
            }))
            .filter((m) => m.content),
        }),
      });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error ?? "The assistant is unavailable. Please try again later.");
      }
      if (!response.body) throw new Error("No answer was received.");
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event: { type: string; delta?: string; message?: string } = JSON.parse(line);
          if (event.type === "error") throw new Error(event.message);
          if (event.type === "done") finished = true;
          if (event.type === "text" && event.delta) {
            output += event.delta;
            setStatus("streaming");
            const answer: UIMessage = {
              id: assistantId,
              role: "assistant",
              parts: [{ type: "text", text: output }],
            };
            setMessages([...history, answer]);
          }
        }
        if (done) break;
      }
      if (!finished) throw new Error("The answer was interrupted. Please try again when ready.");
      setStatus("ready");
    } catch (failure) {
      if (controller.signal.aborted) {
        setStatus("ready");
      } else {
        setError(failure instanceof Error ? failure.message : "The answer could not be completed.");
        setInput(text);
        setStatus("error");
      }
    } finally {
      abort.current = null;
      if (open) textarea.current?.focus();
    }
  }

  return (
    <>
      {!open && (
        <Button
          ref={launcher}
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-50 h-12 rounded-md"
          aria-expanded={open}
          aria-controls="conference-assistant"
        >
          <MessageCircle /> Ask VX
        </Button>
      )}
      {open && (
        <section
          id="conference-assistant"
          role="dialog"
          aria-label="VX Conference Assistant"
          onKeyDown={(event) => {
            if (event.key === "Escape") close();
          }}
          className="fixed bottom-3 right-3 z-50 flex h-[min(640px,calc(100dvh-24px))] w-[calc(100%-24px)] max-w-[420px] flex-col overflow-hidden rounded-lg border border-border bg-background shadow-xl sm:bottom-5 sm:right-5"
        >
          <header className="flex shrink-0 items-center gap-3 border-b border-border p-4">
            <img src={logo.url} alt="VX" className="h-7 w-auto" />
            <div className="min-w-0 flex-1">
              <h2 className="font-display-x text-sm">Conference Assistant</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                VX International Tech Conference UK
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              title="Clear conversation"
              aria-label="Clear conversation"
              disabled={busy || messages.length === 0}
              onClick={() => {
                setMessages([]);
                setError("");
                setStatus("ready");
                textarea.current?.focus();
              }}
            >
              <Trash2 />
            </Button>
            <Button
              variant="ghost"
              size="icon-sm"
              title="Close assistant"
              aria-label="Close assistant"
              onClick={close}
            >
              <X />
            </Button>
          </header>
          <Conversation className="min-h-0" aria-label="Conference conversation">
            <ConversationContent className="gap-5">
              {messages.length === 0 && (
                <div className="py-4">
                  <p className="font-display-x text-xl">Welcome to VX.</p>
                  <p className="mt-3 text-sm text-muted-foreground">What would you like to know?</p>
                  <div className="mt-5 flex flex-col items-start gap-2">
                    {[
                      "When and where is the conference?",
                      "What is on the programme?",
                      "Where can I download the brochure?",
                    ].map((question) => (
                      <Button
                        key={question}
                        variant="outline"
                        className="h-auto whitespace-normal text-left"
                        onClick={() => void send(question)}
                      >
                        {question}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((message) => (
                <Message key={message.id} from={message.role}>
                  <MessageContent
                    className={
                      message.role === "user"
                        ? "group-[.is-user]:bg-primary group-[.is-user]:text-primary-foreground"
                        : ""
                    }
                  >
                    {message.parts.map((part, index) =>
                      part.type === "text" ? (
                        message.role === "assistant" ? (
                          <MessageResponse
                            key={index}
                            linkSafety={{
                              enabled: true,
                              onLinkCheck: (url) =>
                                url.startsWith("/__l5e/assets-v1/") ||
                                url.startsWith("https://vxsummit.com/"),
                            }}
                            className="break-words text-sm leading-relaxed [&_a]:text-accent [&_a]:underline"
                          >
                            {part.text}
                          </MessageResponse>
                        ) : (
                          <p key={index} className="whitespace-pre-wrap break-words">
                            {part.text}
                          </p>
                        )
                      ) : null,
                    )}
                  </MessageContent>
                  {message.role === "assistant" && !busy && (
                    <MessageActions>
                      <MessageAction
                        tooltip="Copy answer"
                        onClick={() =>
                          void navigator.clipboard.writeText(
                            message.parts
                              .filter((p) => p.type === "text")
                              .map((p) => p.text)
                              .join(""),
                          )
                        }
                      >
                        <Copy />
                      </MessageAction>
                    </MessageActions>
                  )}
                </Message>
              ))}
              {status === "submitted" && (
                <Shimmer className="text-sm">Checking conference information…</Shimmer>
              )}
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton aria-label="Scroll to latest answer" />
          </Conversation>
          <div className="shrink-0 border-t border-border p-3">
            <PromptInput
              onSubmit={({ text }) => {
                void send(text);
              }}
            >
              <PromptInputTextarea
                ref={textarea}
                aria-label="Your conference question"
                placeholder="Ask about the conference…"
                value={input}
                maxLength={6000}
                onChange={(event) => setInput(event.target.value)}
                className="min-h-20 text-base"
              />
              <PromptInputFooter className="justify-between">
                <span className="text-[0.65rem] text-muted-foreground">
                  AI answers · Check linked sources
                </span>
                <PromptInputSubmit
                  status={status}
                  disabled={!busy && !input.trim()}
                  onStop={() => abort.current?.abort()}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </section>
      )}
    </>
  );
}
