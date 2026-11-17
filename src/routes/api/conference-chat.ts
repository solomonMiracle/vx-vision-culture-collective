import { createFileRoute } from "@tanstack/react-router";
import { GatewayError, streamResponse } from "@lovable.dev/ai-gateway";
import { conferenceChatSchema, conferenceInstructions } from "@/lib/conference-content";

function safeFailure(error: unknown) {
  if (error instanceof GatewayError) {
    console.error("Conference assistant gateway failure", {
      code: error.code,
      ids: error.ids,
      outcome: error.outcome,
      recovery: error.recovery,
      remote: error.remote,
    });
    if (error.code === "payment_required")
      return "The assistant is unavailable until the website owner restores AI credits. Please use our downloads or contact info@vxsummit.com.";
    if (error.code === "rate_limited")
      return "The assistant is busy. Please wait before trying again.";
  } else console.error("Conference assistant application failure", error);
  return "The assistant could not finish this answer. Your question is still here. Please try again when ready or contact info@vxsummit.com.";
}

export const Route = createFileRoute("/api/conference-chat")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (!origin || origin !== new URL(request.url).origin)
          return new Response("Forbidden", { status: 403 });
        const body = await request.text();
        if (body.length > 100000)
          return Response.json(
            { error: "Please start a fresh conversation before sending more questions." },
            { status: 413 },
          );
        let parsed;
        try {
          parsed = conferenceChatSchema.safeParse(JSON.parse(body));
        } catch {
          return Response.json({ error: "Please enter a valid question." }, { status: 400 });
        }
        if (!parsed.success)
          return Response.json(
            { error: "Please shorten your question or clear this conversation." },
            { status: 400 },
          );
        try {
          const gateway = await streamResponse(
            {
              model: "openai/gpt-6.1-sol",
              instructions: conferenceInstructions(),
              input: parsed.data.messages.map((m) => ({ role: m.role, content: m.content })),
              max_output_tokens: 1800,
            },
            { signal: request.signal },
          );
          const encoder = new TextEncoder();
          const stream = new ReadableStream({
            async start(controller) {
              const emit = (value: object) =>
                controller.enqueue(encoder.encode(JSON.stringify(value) + "\n"));
              let completed = false;
              try {
                for await (const event of gateway) {
                  if (event.type === "response.output_text.delta")
                    emit({ type: "text", delta: event.delta });
                  if (event.type === "response.refusal.delta")
                    emit({ type: "text", delta: event.delta });
                  if (event.type === "response.completed") completed = true;
                  if (event.type === "response.incomplete")
                    emit({
                      type: "error",
                      message: "This answer was interrupted. Please ask a shorter question.",
                    });
                }
                if (completed) emit({ type: "done" });
                else
                  emit({
                    type: "error",
                    message: "This answer did not finish. Please try again when ready.",
                  });
              } catch (error) {
                if (!request.signal.aborted) emit({ type: "error", message: safeFailure(error) });
              } finally {
                controller.close();
              }
            },
          });
          return new Response(stream, {
            headers: { "Content-Type": "application/x-ndjson", "Cache-Control": "no-store" },
          });
        } catch (error) {
          return Response.json({ error: safeFailure(error) }, { status: 503 });
        }
      },
    },
  },
});
