import type { ModelOption } from "../../../shared/interfaces/ModelOption";

export interface ModelPickerProps {
  models: ModelOption[];
  selectedModelId: string;
  onChange: (modelId: string) => void;
}
