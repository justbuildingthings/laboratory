import type { ExternalToast } from "sonner";

import { CUSTOM_TOAST_VARIANTS } from "./toast-constants";

export type ToastVariant = "successLight" | "errorLight" | "warningLight";

export function isCustomVariant(variant: string | undefined): variant is ToastVariant {
  return variant !== undefined && (CUSTOM_TOAST_VARIANTS as readonly string[]).includes(variant);
}

export type StandardVariant =
  | "default"
  | "primary"
  | "destructive"
  | "success"
  | "caution"
  | "decide"
  | "muted";

export type DescriptionColor = "success" | "error" | "warning" | "default";

export interface ToastOptions extends Omit<ExternalToast, "description"> {
  variant?: ToastVariant | StandardVariant;
  description?: string;
  descriptionColor?: DescriptionColor;
  secondaryDescription?: string;
  secondaryDescriptionColor?: DescriptionColor;
  icon?: React.ReactNode;
}
