import type { ModelOption } from "../../shared/interfaces/ModelOption";

export function listModels(): ModelOption[] {
  return [
    {
      id: "claude-opus-5-6",
      label: "Claude Opus 5.6",
      description: "Best balance of depth and speed",
      supportsFallback: true,
    },
    {
      id: "claude-sonnet-5-6",
      label: "Claude Sonnet 5.6",
      description: "Faster and cheaper",
      supportsFallback: true,
    },
    {
      id: "claude-haiku-5-5",
      label: "Claude Haiku 5.5",
      description: "Fastest, for easy problems",
      supportsFallback: false,
    },
    {
      id: "claude-fable-5-2",
      label: "Claude Fable 5.2",
      description: "Most capable, slowest and priciest",
      supportsFallback: true,
    },
  ];
}

export function readDefaultModelId(): string {
  return listModels()[0].id;
}

export function findModel(modelId: string): ModelOption {
  const models = listModels();
  for (const model of models) {
    if (model.id === modelId) {
      return model;
    }
  }
  return models[0];
}
