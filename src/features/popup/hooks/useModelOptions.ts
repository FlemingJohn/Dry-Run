import { useMemo } from "react";
import type { ModelOption } from "../../../shared/interfaces/ModelOption";
import { listModels } from "../../../services/ai/modelList";

export function useModelOptions(): ModelOption[] {
  return useMemo(listModels, []);
}
