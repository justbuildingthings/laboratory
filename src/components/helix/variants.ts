/**
 * Variant names the wrappers use, from the design system.
 */

export const CP_VARIANTS = {
  BUTTON: {
    PRIMARY: "cp-primary",
    SECONDARY: "cp-secondary",
    DANGER: "cp-danger",
    SUCCESS: "cp-success",
    WARNING: "cp-warning",
    OUTLINE: "cp-outline",
    GHOST: "cp-ghost",
  },

  CARD: {
    DEFAULT: "cp-default",
    ELEVATED: "cp-elevated",
    BORDERED: "cp-bordered",
    FLAT: "cp-flat",
  },

  CARD_ACCENT_SIDE: {
    NONE: "none",
    LEFT: "left",
    RIGHT: "right",
    TOP: "top",
    BOTTOM: "bottom",
  },

  CARD_ACCENT_COLOR: {
    PRIMARY: "primary",
    INFO: "info",
    SUCCESS: "success",
    WARNING: "warning",
    DANGER: "danger",
    NEUTRAL: "neutral",
  },
} as const;
