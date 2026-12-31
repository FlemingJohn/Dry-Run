import Anthropic from "@anthropic-ai/sdk";
import type { BetaContentBlock, MessageCreateParamsNonStreaming } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import { findModel } from "./modelList";

export interface ClaudeRequest {
  apiKey: string;
  modelId: string;
  systemPrompt: string;
  userMessage: string;
  outputSchema: Record<string, unknown>;
}

function buildParameters(request: ClaudeRequest): MessageCreateParamsNonStreaming {
  const model = findModel(request.modelId);
  const parameters: MessageCreateParamsNonStreaming = {
    model: model.id,
    max_tokens: 16000,
    system: request.systemPrompt,
    messages: [{ role: "user", content: request.userMessage }],
    output_config: {
      effort: "medium",
      format: { type: "json_schema", schema: request.outputSchema },
    },
  };
  if (model.supportsFallback) {
    parameters.betas = ["server-side-fallback-2026-07-01"];
    parameters.fallbacks = "default";
  }
  return parameters;
}

function readText(content: BetaContentBlock[]): string {
  let text = "";
  for (const block of content) {
    if (block.type === "text") {
      text = text + block.text;
    }
  }
  return text;
}

export async function askClaude(request: ClaudeRequest): Promise<string> {
  const client = new Anthropic({ apiKey: request.apiKey, dangerouslyAllowBrowser: true });
  const responseStream = client.beta.messages.stream(buildParameters(request));
  const response = await responseStream.finalMessage();
  if (response.stop_reason === "refusal") {
    throw new Error("Claude declined to explain this code.");
  }
  if (response.stop_reason !== "end_turn") {
    throw new Error("Claude stopped before finishing (" + response.stop_reason + "). Try again.");
  }
  return readText(response.content);
}
