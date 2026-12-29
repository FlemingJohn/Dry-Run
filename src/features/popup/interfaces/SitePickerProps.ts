import type { SiteName } from "../../../shared/types/settings";

export interface SitePickerProps {
  site: SiteName;
  onChange: (site: SiteName) => void;
}
