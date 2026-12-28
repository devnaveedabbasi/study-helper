import "server-only";
import { GoogleGenAI } from "@google/genai";
import { env } from "../../env";
import type { AiInput, AiModel } from "./index";

let client: GoogleGenAI | undefined;
const interactions = () => (client ??= new GoogleGenAI({ apiKey: env().GEMINI_API_KEY })).interactions;

const toPart = (input: AiInput) =>
  input.type === "text"
    ? ({ type: "text", text: input.text } as const)
    : ({
        type: "video", uri: input.url, resolution: "low",
        // One frame every 5 seconds keeps long videos cheap. The sound is always included.
        processing: { type: "static", start_offset: `${input.start}s`, end_offset: `${input.end}s`, fps: 0.2 },
      } as const);

const SHARED = {
  // Google does not keep the conversation.
  store: false,
  generation_config: { thinking_level: "minimal" },
} as const;

export const geminiModel: AiModel = {
  async json(model, request, schema, timeout) {
    const answer = await interactions().create(
      {
        ...SHARED, model, system_instruction: request.system, input: request.input.map(toPart),
        response_format: { type: "text", mime_type: "application/json", schema },
      },
      { signal: AbortSignal.timeout(timeout), retries: { strategy: "none" } },
    );
    return {
      text: answer.output_text ?? "",
      inputTokens: answer.usage?.total_input_tokens ?? 0,
      outputTokens: (answer.usage?.total_output_tokens ?? 0) + (answer.usage?.total_thought_tokens ?? 0),
    };
  },

  async *stream(model, request, onUsage) {
    const events = await interactions().create(
      { ...SHARED, model, stream: true, system_instruction: request.system, input: request.input.map(toPart) },
      { signal: AbortSignal.timeout(60_000), retries: { strategy: "none" } },
    );
    for await (const event of events) {
      if (event.event_type === "step.delta" && event.delta.type === "text") yield event.delta.text;
      if (event.event_type === "interaction.completed") {
        const usage = event.interaction.usage;
        onUsage({ inputTokens: usage?.total_input_tokens ?? 0, outputTokens: usage?.total_output_tokens ?? 0 });
      }
    }
  },
};
