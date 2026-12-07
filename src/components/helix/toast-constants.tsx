import { AlertTriangle, CircleCheck, CircleAlert } from "lucide-react";

// Single source of truth for variant colors
export const VARIANT_COLORS = {
  success: {
    text: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-600",
  },
  error: {
    text: "text-red-600",
    bg: "bg-red-50",
    border: "border-red-600",
  },
  warning: {
    text: "text-yellow-600",
    bg: "bg-yellow-50",
    border: "border-yellow-600",
  },
} as const;

// Derived - icons use the text colors from VARIANT_COLORS
export const TOAST_ICONS = {
  success: <CircleCheck className={`h-5 w-5 ${VARIANT_COLORS.success.text}`} />,
  error: <CircleAlert className={`h-5 w-5 ${VARIANT_COLORS.error.text}`} />,
  warning: <AlertTriangle className={`h-5 w-5 ${VARIANT_COLORS.warning.text}`} />,
} as const;

// Derived - color map uses text colors from VARIANT_COLORS
export const COLOR_MAP = {
  success: VARIANT_COLORS.success.text,
  error: VARIANT_COLORS.error.text,
  warning: VARIANT_COLORS.warning.text,
  default: "text-gray-900",
} as const;

export const variantConfig = {
  successLight: {
    atomVariant: "successLight" as const,
    defaultDescriptionColor: "success" as const,
    defaultSecondaryColor: "success" as const,
    defaultIcon: TOAST_ICONS.success,
  },
  errorLight: {
    atomVariant: "errorLight" as const,
    defaultDescriptionColor: "error" as const,
    defaultSecondaryColor: "error" as const,
    defaultIcon: TOAST_ICONS.error,
  },
  warningLight: {
    atomVariant: "warningLight" as const,
    defaultDescriptionColor: "warning" as const,
    defaultSecondaryColor: "warning" as const,
    defaultIcon: TOAST_ICONS.warning,
  },
} as const;

export const CUSTOM_TOAST_VARIANTS = Object.keys(variantConfig) as Array<
  keyof typeof variantConfig
>;
