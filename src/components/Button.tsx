import { Button as LibraryButton, cn } from "./helix";
import { Pencil } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

type LibraryButtonProps = Omit<ComponentProps<typeof LibraryButton>, "size" | "variant">;

/**
 * The library's variants, plus `cp-outline-danger`: an outline button in the danger red, for an
 * action that undoes work, such as unlocking a plan to edit. It is the library's
 * `outline-destructive` given `cp-outline`'s 2px border, so it sits level with the outline buttons
 * beside it. And `cp-edit`, the grey Edit button.
 */
type ButtonVariant =
  | ComponentProps<typeof LibraryButton>["variant"]
  | "cp-outline-danger"
  | "cp-edit";

const OUTLINE_DANGER = "border-2";

/**
 * The app's own buttons, drawn on the library's plain outline variant. The library's
 * `cp-secondary` is a purple fill, its `cp-danger` a solid red and its `cp-ghost` dark text,
 * none of which the app uses, so those names are taken over here.
 *
 * - secondary (Cancel, Back, Add tier): white, a strong grey edge, dark text.
 * - danger (Unconfirm, Deactivate): white, a red edge, red text, a red tint on hover.
 * - edit (the neutral button): grey ground, strong grey edge, dark text, a pencil.
 * - ghost: no edge, ground or shadow (the outline variant it rides on has one), primary text, 8px padding, the canvas tint on hover.
 *
 * Disabled, a button keeps its own colours at half opacity, where the library would grey
 * it out; each variant here, and the primary, repeats its colours under `disabled:` for that.
 */
const VARIANT_CLASSES: Partial<Record<NonNullable<ButtonVariant>, string>> = {
  "cp-secondary":
    "border border-(--coolgray-300) bg-card text-content-primary hover:bg-(--coolgray-50) hover:text-content-primary disabled:border-(--coolgray-300) disabled:bg-card disabled:text-content-primary",
  "cp-danger":
    "border border-(--status-danger-fg) bg-card text-(--status-danger-fg) hover:bg-(--status-danger-bg) hover:text-(--status-danger-fg) disabled:border-(--status-danger-fg) disabled:bg-card disabled:text-(--status-danger-fg)",
  "cp-ghost":
    "border-0 bg-transparent px-2 text-(--primary) shadow-none hover:bg-(--coolgray-50) hover:text-(--primary) hover:shadow-none disabled:bg-transparent disabled:text-(--primary)",
  "cp-edit":
    "border border-(--coolgray-300) bg-muted text-content-primary hover:border-input hover:bg-muted hover:text-content-primary disabled:border-(--coolgray-300) disabled:bg-muted disabled:text-content-primary",
};

/**
 * The library's own primary, kept, but disabled with half opacity rather than greyed. Its hover is
 * `cj-blue-600`, which the theme sets to the same blue as the resting fill, so a hover
 * showed no change; the hover is the theme's `--primary-strong` here, as pressed.
 */
const PRIMARY =
  "hover:bg-(--primary-strong) disabled:bg-(--primary) disabled:text-(--primary-foreground)";

/** Every button goes to half opacity when disabled. */
const MOCKUP_DISABLED = "disabled:opacity-50";

export type ButtonSize = "lg" | "default" | "sm";

const SIZE_CLASSES: Record<ButtonSize, string> = {
  /** A form's own actions — Cancel and Save under or above the form. */
  lg: "type-button h-(--control-h-lg) rounded-md px-5",
  /** A field-sized button, level with the inputs beside it. */
  default: "type-button h-(--control-h) rounded-md px-3",
  /** Everything outside a form — page actions, toolbars, anything beside a heading. */
  sm: "type-button-sm h-(--control-h-sm) rounded-md px-2.5",
};

/**
 * The library greys a disabled button's fill and text but says nothing about its border, so a
 * disabled outline button keeps a 2px brand-blue edge around grey. This greys the edge with it.
 * Written as the variable rather than `border-border`: the library's stylesheet carries no
 * disabled border class, and our build only emits a named one for a colour it knows itself.
 */
const DISABLED_BORDER = "disabled:border-[var(--color-border)]";

/** An icon sits before the label at one size, whoever passes it: `icon={<Plus />}`. */
const ICON_CLASSES = "gap-1.5 [&>svg]:size-4 [&>svg]:shrink-0";

/**
 * The library's Button has no height of its own — it comes out of the padding, so it lands
 * wherever the text does and never matches the field beside it. This fixes the three heights the
 * app uses (the `--control-h-lg`, `--control-h` and `--control-h-sm` theme tokens) and the
 * semibold label (`type-button`). Import Button from here, not from ./helix.
 */
export function Button({
  size = "default",
  variant,
  icon,
  className,
  children,
  ...props
}: LibraryButtonProps & { size?: ButtonSize; variant?: ButtonVariant; icon?: ReactNode }) {
  const outlineDanger = variant === "cp-outline-danger";
  const own = variant ? VARIANT_CLASSES[variant] : undefined;
  const mockup = own !== undefined || variant === "cp-primary";
  const leading = icon ?? (variant === "cp-edit" ? <Pencil aria-hidden /> : undefined);
  return (
    <LibraryButton
      variant={
        outlineDanger ? "outline-destructive" : own || variant === "cp-edit" ? "outline" : variant
      }
      className={cn(
        SIZE_CLASSES[size],
        outlineDanger && OUTLINE_DANGER,
        own,
        variant === "cp-primary" && PRIMARY,
        mockup ? MOCKUP_DISABLED : DISABLED_BORDER,
        leading && ICON_CLASSES,
        className,
      )}
      {...props}
    >
      {leading}
      {children}
    </LibraryButton>
  );
}
